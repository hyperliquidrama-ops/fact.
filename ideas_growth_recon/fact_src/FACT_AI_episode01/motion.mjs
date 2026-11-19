const cfg=window.factEpisode,D=cfg.duration,$=s=>document.querySelector(s),id=s=>document.getElementById(s);
await Promise.all([document.fonts.load('800 200px Jakarta'),document.fonts.load('700 64px Jakarta'),document.fonts.load('600 30px Jakarta'),document.fonts.load('400 30px Jakarta'),document.fonts.load('400 82px Book'),document.fonts.load('400 50px BookItalic')]);await document.fonts.ready;
const clamp=x=>Math.max(0,Math.min(1,x)),mix=(a,b,u)=>a+(b-a)*u;
const ease=gsap.parseEase('power3.inOut'),out=gsap.parseEase('power3.out'),soft=gsap.parseEase('sine.inOut');
const p=(t,a,b,e=ease)=>e(clamp((t-a)/(b-a)));
const css=(node,props)=>Object.assign(typeof node==='string'?id(node).style:node.style,props);
const fade=(node,v)=>css(node,{opacity:String(clamp(v))});
const transform=(node,x=0,y=0,r=0,s=1,extra='')=>css(node,{transform:`translate3d(${x}px,${y}px,0) rotate(${r}deg) scale(${s}) ${extra}`});
const heads=[
 {a:14.7,b:16.7,label:'01 / JUDUL',title:'Dokumennya\n<em>sama?</em>'},
 {a:16.7,b:18.65,label:'02 / PENULIS & PENERBIT',title:'Siapa\n<em>sumbernya?</em>'},
 {a:18.65,b:20.1,label:'03 / TANGGAL',title:'Masih sesuai\n<em>konteks?</em>'},
 {a:20.1,b:23.3,label:'04 / ISI & KLAIM',title:'Isinya mendukung\n<em>klaim?</em>'}
];
heads.forEach((h,i)=>id('focus-headings').insertAdjacentHTML('beforeend',`<div class="focus-heading" id="focus${i}"><small>${h.label}</small><h2>${h.title}</h2></div>`));
const cameraKeys=[
 {at:11.65,s:.76,x:115,y:130,r:-4},
 {at:12.35,s:.76,x:115,y:0,r:-4},
 {at:14.65,s:.76,x:115,y:0,r:-4},
 {at:15.10,s:1.13,x:-70,y:29,r:-.7},
 {at:16.65,s:1.13,x:-70,y:29,r:-.7},
 {at:17.15,s:1.20,x:-108,y:-270,r:0},
 {at:18.60,s:1.20,x:-108,y:-270,r:0},
 {at:19.05,s:1.20,x:-108,y:-410,r:0},
 {at:20.05,s:1.20,x:-108,y:-410,r:0},
 {at:20.75,s:1.02,x:-10,y:-440,r:-.5},
 {at:23.65,s:1.02,x:-10,y:-440,r:-.5}
];
function sourceCamera(t){
 let c=cameraKeys[0];if(t>=cameraKeys.at(-1).at)c=cameraKeys.at(-1);
 else for(let i=0;i<cameraKeys.length-1;i++){const a=cameraKeys[i],b=cameraKeys[i+1];if(t>=a.at&&t<=b.at){const u=ease(clamp((t-a.at)/(b.at-a.at)));c={};for(const k of ['s','x','y','r'])c[k]=mix(a[k],b[k],u);break;}}
 css('source-camera',{transform:`translate3d(${c.x}px,${c.y}px,0) scale(${c.s}) rotate(${c.r}deg)`});return c;
}
function scene(node,t,a,b,fadeIn=.3,fadeOut=.3){
 const active=t>=a&&t<=b,u=a===0?1:p(t,a,a+fadeIn,out),v=p(t,b-fadeOut,b);
 css(node,{display:active?'block':'none',visibility:'visible',opacity:String(u*(1-v))});return{u,v};
}
const clock={time:0},tl=gsap.timeline({paused:true});tl.to(clock,{time:D,duration:D,ease:'none'},0);window.__timelines={fact:tl};
const pubStroke=id('publisher-stroke'),pubLen=pubStroke.getTotalLength();pubStroke.style.strokeDasharray=String(pubLen);
function draw(time){
 const t=Math.max(0,Math.min(D,time));
 css('composition',{width:innerWidth+'px',height:innerHeight+'px'});css('frame',{transform:`translate(-50%,-50%) scale(${Math.min(innerWidth/1080,innerHeight/1920)})`});
 const heat=p(t,23.2,26.5);css('ambient-purple',{opacity:String(.8+.1*Math.sin(t*.17)),transform:`translate(${20*Math.sin(t*.12)}px,${-30*heat}px)`});css('ambient-orange',{opacity:String(.65+.3*heat),transform:`translate(${-25*Math.sin(t*.12)}px,${-60*heat}px)`});
 const a=scene('assembly',t,0,5.25,.1,.48),c=scene('contrast',t,4.67,9.0,.32,.38),r=scene('citation',t,8.65,12.2,.3,.5),read=scene('reading',t,11.65,23.7,.35,.5),hold=scene('hold',t,23.2,27.7,.3,.5),principle=scene('principle',t,27.25,31.12,.3,.45);scene('outro',t,30.72,34.4,.35,.2);
 // One answer is physically assembled from three ingredients, then pulled apart.
 const sheet=p(t,.18,.88,out),breakup=p(t,4.72,5.22),explain=p(t,1.18,1.75,out),numbers=p(t,2.40,2.94,out),refs=p(t,3.42,4.02,out),question=p(t,.35,.85,out);
 const bridge=p(t,4.68,5.25),heroExit=p(t,8.43,8.67);
 css('rapi',{display:t<8.68?'block':'none'});transform('rapi',-40*(1-p(t,0,.45,out))-380*heroExit,100*bridge,0,1-.09*bridge);fade('rapi',1-heroExit);fade(id('rapi').querySelector('span'),1-bridge);fade($('.opening-kicker'),1-p(t,4.5,4.76));
 transform('opening-question',20*(1-question),15*(1-question),-7,1);fade('opening-question',question*(1-breakup));
 transform('answer-stack',-1100*breakup,80*(1-sheet)-145*breakup,-4-4*breakup,.94+.06*sheet+.05*breakup);
 fade('answer-stack',sheet);
 transform('explain-strip',-520*(1-explain)-250*breakup,40*(1-explain)-100*breakup,-6-11*breakup,1);fade('explain-strip',explain);
 transform('number-slip',350*(1-numbers)+220*breakup,40*(1-numbers)+40*breakup,11+14*breakup,1);fade('number-slip',numbers);
 transform('citation-slip',-270*(1-refs)-220*breakup,55*(1-refs)+120*breakup,4-13*breakup,1);fade('citation-slip',refs);
 fade('assembly-note',p(t,3.65,4.05)*(1-breakup));
 // A simple graphic equation becomes the hinge between neatness and truth.
 const contrastIn=p(t,4.7,5.25,out),eq=p(t,5.03,5.55,out),wrong=p(t,6.6,7.12,out);
 const contrastExit=p(t,8.43,8.68);fade($('.contrast-eye'),1-contrastExit);transform('contrast-benar',160*(1-contrastIn)-150*contrastExit,35*(1-contrastIn),2*(1-contrastIn),1);fade('contrast-benar',p(t,5.08,5.45,out)*(1-contrastExit));
 css('not-equal',{transform:`translateY(${(1-eq)*35}px) rotate(-9deg) scaleX(${.45+.55*eq})`,opacity:String(eq*(1-contrastExit))});
 transform('wrong-note',200*(1-wrong)+1000*contrastExit,45*(1-wrong),-5-8*(1-wrong),1);fade('wrong-note',wrong*(1-contrastExit));
 // Pull the citation out of the answer. Its presence alone does not verify it.
 const pull=p(t,8.72,9.55,out),questioned=p(t,9.95,10.55,out),tag=p(t,10.65,11.05,out),refExit=p(t,11.35,11.8);
 transform('footnote-big',70*(1-pull),-35*(1-pull),5*(1-pull),1);fade('footnote-big',1-p(t,11.4,11.7));
 transform('citation-heading',-70*(1-pull),-40*p(t,11.43,11.66),0,1);fade('citation-heading',1-p(t,11.43,11.66));transform('pulled-reference',-270*(1-pull)-1150*refExit,170*(1-pull)-80*refExit,-7+4*pull-5*refExit,1+.025*questioned);fade('pulled-reference',pull*(1-refExit));
 fade('reference-question',questioned);fade(id('pulled-reference').querySelector('h3'),1-.36*questioned);fade(id('pulled-reference').querySelector('p'),1-.36*questioned);
 css('citation-thread',{strokeDashoffset:String(120*(1-pull)),opacity:String((1-.7*questioned)*(1-refExit))});
 transform('unverified-tag',0,35*(1-tag),4,1);fade('unverified-tag',tag*(1-refExit));
 // The original source is one continuous sheet; the camera visits its fields.
 const intro=p(t,11.7,12.3,out),introExit=p(t,14.45,14.75);
 transform('read-intro',0,35*(1-intro)-30*introExit,0,1);fade('read-intro',intro*(1-introExit));
 const cam=sourceCamera(t),sourceExit=p(t,23.1,23.52);transform('source-page',0,0,0,1);css('paper-window',{transform:`translateX(${1150*sourceExit}px) rotate(${4*sourceExit}deg)`});
 heads.forEach((h,i)=>{const e=p(t,h.a,h.a+.23,out),x=p(t,h.b-.13,h.b);css('focus'+i,{display:t>=h.a&&t<h.b?'block':'none',visibility:'visible',opacity:String(e*(1-x)),transform:`translateY(${(1-e)*20-x*17}px)`});});
 const titleMark=p(t,15.14,15.62,out),titlePast=p(t,16.65,17.1);css('title-mark',{transform:`scaleX(${titleMark})`,opacity:String(1-.6*titlePast)});
 const publisherMark=p(t,17.13,17.70,out);css(pubStroke,{strokeDashoffset:String(pubLen*(1-publisherMark)),opacity:String(1-.4*p(t,18.65,19.05))});
 const dateMark=p(t,19.05,19.48,out);css('date-mark',{transform:`scaleX(${dateMark})`,opacity:String(1-.4*p(t,20.1,20.6))});
 const contentMark=p(t,20.85,21.5,out);css('content-mark',{transform:`scaleX(${contentMark})`,opacity:String(contentMark)});
 fade('source-tab',intro*(1-p(t,14.35,14.7)));transform('source-tab',-80*(1-intro),0,-5,1);
 const claim=p(t,21.25,21.85,out);transform('claim-strip',-440*(1-claim)+1100*sourceExit,60*(1-claim),-3-6*(1-claim),1);fade('claim-strip',claim);
 // Two unmatched scraps stop short of a conclusion. They turn into a pause.
 const fragments=p(t,23.3,23.9,out),second=p(t,23.5,24.05,out),pause=p(t,25.18,25.7,out),stamp=p(t,24.32,24.55,out),shrink=p(t,24.55,24.78,soft);
 transform('source-fragment',-330*(1-fragments)-760*pause,45*(1-fragments)-150*pause,-9-16*pause,1);fade('source-fragment',fragments*(1-pause));
 transform('claim-fragment',350*(1-second)+750*pause,35*(1-second)+70*pause,7+19*pause,1);fade('claim-fragment',second*(1-pause));
 css('hold-stamp',{transform:`translateY(${-170*(1-stamp)-70*pause}px) rotate(-13deg) scale(${1.18-.18*shrink})`,opacity:String(stamp*(1-pause))});
 fade('broken-link',second*(1-pause));transform('hold-intro',0,-40*pause,0,1);fade('hold-intro',p(t,23.32,23.65,out)*(1-pause));
 const pauseExit=p(t,27.08,27.38);transform('pause-motif',-180*(1-pause),50*(1-pause),-6,1);fade('pause-motif',pause*(1-pauseExit));transform('hold-word',200*(1-pause),0,0,1);fade('hold-word',pause*(1-pauseExit));
 fade('hold-footnote',p(t,25.65,26.03,out)*(1-pauseExit));
 // A magnifier is an actual composited object; it settles over the check mark.
 const draft=p(t,27.5,28.08,out),lens=p(t,28.05,29.5,ease),verify=p(t,29.08,29.36,out),reveal=p(t,29.35,29.7,out);
 transform('draft-page',-180*(1-draft),95*(1-draft),-8-10*(1-draft),1);fade('draft-page',draft);
 const lx=mix(760,373,lens),ly=mix(660,922,lens),lr=mix(-23,4,lens),ls=mix(.8,.95,lens);
 css('magnifier',{transformOrigin:'0 0',transform:`translate3d(${lx-527}px,${ly-762}px,0) rotate(${lr}deg) scale(${ls})`,opacity:String(p(t,27.85,28.3,out))});
 fade('draft-verified',reveal);transform('draft-verified',0,0,8,.95+.05*reveal);
 transform('help-think',0,-35*verify,0,1);fade('help-think',1-verify);transform('verify-important',0,35*(1-verify),0,1);fade('verify-important',verify*(1-p(t,30.46,30.77)));
 transform('your-part',40*(1-verify),20*(1-verify),0,1);fade('your-part',verify);
 // Land the final question and hold it long enough to read.
 const closing=p(t,30.8,31.5,out),answer=p(t,31.08,31.7,out),cta=p(t,31.75,32.35,out),brand=p(t,32,32.5,out);
 transform('outro-yakin',-160*(1-closing),0,0,1);fade('outro-yakin',closing);transform('outro-salah',190*(1-answer),0,0,1);fade('outro-salah',answer);
 css('outro-rule',{transform:`rotate(-5deg) scaleX(${p(t,31.45,31.95,out)})`});fade('outro-prompt',p(t,31.5,31.95,out));transform('outro-prompt',0,20*(1-closing),-4,1);
 transform('outro-cta',0,25*(1-cta),0,1);fade('outro-cta',cta);fade('outro-brand',brand);
 const caption=cfg.captions.find(c=>t>=c.start&&t<c.end);$('#caption>span').textContent=caption?.text||'';css('caption',{display:caption?'block':'none',opacity:caption?String(clamp((t-caption.start)/.07)):0});
 const chapter=t<4.9?'01 / KELIHATAN RAPI':t<8.8?'02 / TETAP BISA SALAH':t<11.8?'03 / SUMBERNYA ADA?':t<14.7?'04 / BUKA SUMBER':t<23.3?'05 / PERIKSA ISINYA':t<27.4?'06 / TAHAN KESIMPULAN':t<30.8?'07 / BANTU BERPIKIR':'08 / GILIRAN LU';id('chapter').textContent=chapter;css('progress',{transform:`scaleX(${clamp(t/D)})`});
 $('#scrub').value=t;$('#control-time').textContent=t.toFixed(2)+'s';window.__lastFactTime=t;window.factMetrics={time:t,sourceCamera:cam,activeChapter:chapter};
}
window.addEventListener('hf-seek',e=>draw(Number(e.detail?.time??e.detail?.timeSeconds??e.detail??0)));
window.drawFact=draw;window.factBackend='HTML / SVG / CSS — code-built editorial collage';window.factDiagnostics={title:cfg.title,duration:D,revision:cfg.revision,scenes:8,artDirection:'editorial collage; violet, orange, ivory paper',source:'OpenAI Help Center, reformatted illustration with editorial summary',randomAccess:true,narration:'pending; visuals and original sound only',cameraKeys};
if(new URLSearchParams(location.search).has('render'))document.body.classList.add('render');draw(0);window.__renderReady=true;window.factReady=true;
let playing=false,origin=0,sound=false;const audio=new Audio('./assets/pilot-sound.wav');audio.preload='none';
$('#play').onclick=()=>{if(window.__lastFactTime>=D)draw(0);playing=!playing;$('#play').textContent=playing?'Jeda':'Putar';origin=performance.now()-window.__lastFactTime*1000;if(playing&&sound){audio.currentTime=window.__lastFactTime;audio.play().catch(()=>{});}else audio.pause();};
$('#sound').onclick=()=>{sound=!sound;$('#sound').textContent='Suara: '+(sound?'nyala':'mati');if(!sound)audio.pause();else if(playing){audio.currentTime=window.__lastFactTime;audio.play().catch(()=>{});}};
$('#scrub').oninput=e=>{playing=false;audio.pause();$('#play').textContent='Putar';draw(Number(e.target.value));};
function tick(){requestAnimationFrame(tick);if(playing){const t=(performance.now()-origin)/1000;draw(Math.min(t,D));if(t>=D){playing=false;audio.pause();$('#play').textContent='Putar';}}}tick();addEventListener('resize',()=>draw(window.__lastFactTime));
