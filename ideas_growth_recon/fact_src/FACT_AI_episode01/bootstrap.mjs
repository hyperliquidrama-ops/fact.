const cfg=await fetch('./episode.json').then(r=>r.json());window.factEpisode=cfg;
const root=document.querySelector('#composition');root.dataset.width=innerWidth;root.dataset.height=innerHeight;root.dataset.duration=cfg.duration;document.querySelector('#scrub').max=cfg.duration;
await new Promise((resolve,reject)=>{const s=document.createElement('script');s.src='./node_modules/@hyperframes/core/dist/hyperframe.runtime.iife.js';s.onload=resolve;s.onerror=reject;document.head.append(s);});
await import('./motion.mjs');
