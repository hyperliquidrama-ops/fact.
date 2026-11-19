import {chromium} from 'playwright';
import shell from '@sparticuz/chromium';
import sharp from 'sharp';
import {startServer} from './serve.mjs';
import fs from 'node:fs/promises';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';

const cfg=JSON.parse(await fs.readFile('episode.json','utf8'));
const width=Number(process.env.WIDTH||cfg.width),height=Math.round(width*16/9),fps=Number(process.env.FPS||cfg.fps);
const frames=Math.round(cfg.duration*fps),out=process.env.OUTPUT||cfg.output;
const preview=process.env.PREVIEW==='1';
await fs.mkdir('output',{recursive:true});await fs.mkdir('output/frames',{recursive:true});await fs.mkdir('output/selected',{recursive:true});
const server=await startServer(8124);
const executablePath=process.env.CHROME_PATH||await shell.executablePath();
const started=performance.now();
const browser=await chromium.launch({executablePath,headless:true,args:['--no-sandbox','--no-zygote','--single-process','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage','--force-color-profile=srgb']});
try{
 const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:1});const errors=[];
 page.on('pageerror',e=>errors.push(String(e)));page.on('console',m=>{if(m.type()==='error'&&!m.text().includes('favicon'))errors.push(m.text());});
 await page.goto('http://127.0.0.1:8124/?render=1');await page.waitForFunction(()=>window.factReady&&window.__player,{timeout:60000});
 await page.evaluate(()=>window.__player.enableRenderMode?.());
 const seek=async t=>{await page.evaluate(t=>window.__player.renderSeek(t),t);const actual=await page.evaluate(()=>window.__lastFactTime);if(Math.abs(actual-t)>1e-6)throw Error('Seek mismatch '+actual+' / '+t);};
 await seek(cfg.qaSeek[0]);const shot1=await page.screenshot({type:'png'});await seek(cfg.qaSeek[1]);await seek(cfg.qaSeek[0]);const shot2=await page.screenshot({type:'png'});
 const byteExact=shot1.equals(shot2);let changedPixels=0,maxChannelDifference=0;
 if(!byteExact){const a=await sharp(shot1).removeAlpha().raw().toBuffer(),b=await sharp(shot2).removeAlpha().raw().toBuffer();if(a.length!==b.length)throw Error('Seek image dimensions changed');for(let i=0;i<a.length;i+=3){let changed=false;for(let j=0;j<3;j++){const d=Math.abs(a[i+j]-b[i+j]);maxChannelDifference=Math.max(maxChannelDifference,d);changed ||= d>0;}if(changed)changedPixels++;}}
 const seekConsistency={byteExact,changedPixels,maxChannelDifference,roundingTolerance:'max 1/255 on at most 0.05% of pixels; CSS compositing rounding'};
 const deterministic=byteExact||(maxChannelDifference<=1&&changedPixels<=width*height*.0005);if(!deterministic){await fs.writeFile('output/seek-a.png',shot1);await fs.writeFile('output/seek-b.png',shot2);throw Error('Non-deterministic seek: '+JSON.stringify(seekConsistency));}
 const checkpoints=cfg.qaTimes;
 for(const t of checkpoints){await seek(t);await page.screenshot({path:`output/selected/${String(t).replace('.','_')}s.png`});}
 const diagnostics=await page.evaluate(()=>({backend:window.factBackend,story:window.factDiagnostics}));
 if(preview){console.log(JSON.stringify({event:'preview-ready',width,height,deterministic,seekConsistency,...diagnostics,errors}));if(errors.length)throw Error(errors.join('\n'));process.exitCode=0;}
 else{
  const cdp=await page.context().newCDPSession(page);const samples=[];const captureStart=performance.now();let lastPrint=-Infinity;
  for(let i=0;i<frames;i++){
   const st=performance.now();await seek(i/fps);const shot=await cdp.send('Page.captureScreenshot',{format:'png',captureBeyondViewport:false,fromSurface:true,optimizeForSpeed:true});
   await fs.writeFile(`output/frames/${String(i).padStart(5,'0')}.png`,Buffer.from(shot.data,'base64'));
   samples.push(performance.now()-st);
   if(performance.now()-lastPrint>12000){console.log(JSON.stringify({event:'capture',frame:i+1,frames,elapsedSeconds:(performance.now()-captureStart)/1000}));lastPrint=performance.now();}
  }
  const captureSeconds=(performance.now()-captureStart)/1000;await browser.close();server.close();
  const encStart=performance.now();
  execFileSync('python3',['tools/make-sound.py']);
  await fs.mkdir(path.dirname(out),{recursive:true});
  const vo=process.env.VO_PATH;
  if(vo){const voDuration=Number(execFileSync('ffprobe',['-v','error','-show_entries','format=duration','-of','default=nw=1:nk=1',vo],{encoding:'utf8'}).trim());if(!Number.isFinite(voDuration)||voDuration>cfg.duration)throw Error('VO exceeds timeline; use npm run mux after aligning narration. Nothing was clipped.');}
  const args=['-hide_banner','-loglevel','error','-y','-framerate',String(fps),'-i','output/frames/%05d.png','-i','assets/pilot-sound.wav'];
  if(vo)args.push('-i',vo,'-filter_complex',`[1:a]volume=0.45[bed];[2:a]apad,atrim=0:${cfg.duration}[vo];[bed][vo]amix=inputs=2:duration=first:normalize=0[a]`,'-map','0:v','-map','[a]');
  args.push('-frames:v',String(frames),'-t',String(cfg.duration),'-c:v','libx264','-crf','18','-preset','medium','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709','-movflags','+faststart',out);
  execFileSync('ffmpeg',args,{stdio:'inherit'});
  const probe=JSON.parse(execFileSync('ffprobe',['-v','error','-show_format','-show_streams','-of','json',out],{encoding:'utf8'}));
  const video=probe.streams.find(x=>x.codec_type==='video');if(video.width!==width||video.height!==height||Number(video.nb_frames)!==frames)throw Error('Final video mismatch');
  if(errors.length)throw Error(errors.join('\n'));
  const report={created:new Date().toISOString(),width,height,fps,duration:cfg.duration,frames,captureSeconds,encodeSeconds:(performance.now()-encStart)/1000,totalSeconds:(performance.now()-started)/1000,averageFrameMs:samples.reduce((a,b)=>a+b,0)/frames,deterministicSeek:deterministic,seekConsistency,seekHash:createHash('sha256').update(shot1).digest('hex'),browser:browser.version(),...diagnostics,errors,voiceover:vo?'provided input':'none; complete editorial visual episode with original ambient sound, paper swishes and accents',output:out};
  await fs.writeFile('output/benchmark.json',JSON.stringify(report,null,2));console.log(JSON.stringify({event:'done',...report}));
 }
}finally{await browser.close().catch(()=>{});server.close();}
