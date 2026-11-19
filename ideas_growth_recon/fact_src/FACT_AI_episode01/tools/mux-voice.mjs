import fs from 'node:fs/promises';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
const cfg=JSON.parse(await fs.readFile('episode.json','utf8'));
const plan=JSON.parse(await fs.readFile('voice-plan.json','utf8'));
const visual=process.env.VISUAL_PATH||cfg.output;
const dest=process.env.OUTPUT||'output/FACT_AI_episode01_narrated.mp4';
const single=process.env.VO_PATH,dir=process.env.VO_DIR;
if(Boolean(single)===Boolean(dir))throw Error('Set exactly one of VO_PATH (one complete narration) or VO_DIR (01.wav through 15.wav).');
const duration=f=>Number(execFileSync('ffprobe',['-v','error','-show_entries','format=duration','-of','default=nw=1:nk=1',f],{encoding:'utf8'}).trim());
const args=['-hide_banner','-loglevel','error','-y','-i',visual];
const filters=['[0:a]volume=0.5[bed]'];
const labels=[];
if(single){
 const length=duration(single);if(!Number.isFinite(length)||length>cfg.duration-.1)throw Error(`Narration is ${length}s; it must fit in ${cfg.duration-.1}s. Nothing was clipped. Use VO_DIR to align sections.`);
 args.push('-i',single);filters.push('[1:a]loudnorm=I=-16:TP=-1.5:LRA=9,adelay=100:all=1,apad[vo]');labels.push('[vo]');
}else{
 for(const [i,cue]of plan.entries()){
  const file=path.join(dir,cue.file);await fs.access(file);const length=duration(file),slot=cue.end-cue.start;
  if(!Number.isFinite(length)||length<=0||length>slot+.01)throw Error(`${cue.file} is ${length.toFixed(2)}s; slot is ${slot.toFixed(2)}s. Regenerate or edit the cue timing. Nothing was clipped or sped up.`);
  args.push('-i',file);filters.push(`[${i+1}:a]aresample=48000,aformat=channel_layouts=stereo,loudnorm=I=-16:TP=-1.5:LRA=9,adelay=${Math.round(cue.start*1000)}:all=1[v${i}]`);labels.push(`[v${i}]`);
 }
}
filters.push(`[bed]${labels.join('')}amix=inputs=${labels.length+1}:duration=first:normalize=0,alimiter=limit=0.95:level=false[a]`);
await fs.mkdir(path.dirname(dest),{recursive:true});args.push('-filter_complex',filters.join(';'),'-map','0:v','-map','[a]','-c:v','copy','-c:a','aac','-b:a','192k','-t',String(cfg.duration),'-movflags','+faststart',dest);execFileSync('ffmpeg',args,{stdio:'inherit'});
await fs.writeFile(process.env.REPORT_PATH||'output/voice-mix-report.json',JSON.stringify({output:dest,provider:'user-supplied Google AI TTS',mode:single?'single narration; timeline alignment must be reviewed':'cue-aligned',duration:duration(dest),videoReencoded:false},null,2));console.log(dest);
