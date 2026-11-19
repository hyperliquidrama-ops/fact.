import * as T from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {create2DFX} from './halftone.mjs';
const $=s=>document.querySelector(s);
await Promise.all(['800 80px Inter','600 50px Inter','48px Book'].map(s=>document.fonts.load(s)));
const stage=$('main'), renderer=new T.WebGLRenderer({canvas:$('#model'),alpha:true,antialias:true});
renderer.setSize(stage.clientWidth,stage.clientHeight,false);
renderer.setClearColor(0,0);
const scene=new T.Scene(),camera=new T.PerspectiveCamera(32,9/16,.1,100);
camera.position.z=13;
const pmrem=new T.PMREMGenerator(renderer);
scene.environment=pmrem.fromScene(new RoomEnvironment(),0.04).texture;
scene.add(new T.HemisphereLight(0xfff5dc,0xc1a9d7,1.65));
const key=new T.DirectionalLight(0xffebd2,2.0);key.position.set(-4,5,6);scene.add(key);
const tag=new T.Group();scene.add(tag);
function mesh(g,m,parent){
  const o=new T.Mesh(g,m);parent.add(o);return o;
}
function surf(color,metalness=0,roughness=.6){return new T.MeshStandardMaterial({color,metalness,roughness});}
const outline=new T.Shape();
outline.moveTo(-1.36,-.91);outline.lineTo(1.36,-.91);outline.quadraticCurveTo(1.42,-.91,1.42,-.85);
outline.lineTo(1.42,.85);outline.quadraticCurveTo(1.42,.91,1.36,.91);outline.lineTo(-1.08,.91);
outline.lineTo(-1.43,.53);outline.lineTo(-1.43,-.85);outline.quadraticCurveTo(-1.43,-.91,-1.36,-.91);
const hole=new T.Path();hole.absarc(-1.10,.52,.085,0,Math.PI*2,true);outline.holes.push(hole);
mesh(new T.ExtrudeGeometry(outline,{depth:.075,bevelEnabled:true,bevelSegments:3,steps:1,bevelSize:.018,bevelThickness:.016}),surf(0xff742e),tag);
const ring=mesh(new T.TorusGeometry(.095,.025,12,40),surf(0xffc47e,.8,.25),tag);ring.position.set(-1.10,.52,.115);
const loop=new T.CatmullRomCurve3([[-1.10,.52,.14],[-1.36,.76,.21],[-1.68,1.25,.24],[-1.53,1.39,.13],[-1.27,1.09,.035],[-1.10,.52,.014]].map(v=>new T.Vector3(...v)));
mesh(new T.TubeGeometry(loop,80,.017,8,false),surf(0x362f38,.22),tag);
function texture(w,h,draw){
 const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;return tex;
}
function lettering(amount){
 return texture(1024,600,(c,w,h)=>{
 c.fillStyle='#241a19';c.font='600 36px Inter';c.fillText('KAOS',55,92);
 c.textAlign='right';c.fillText('FACT',w-52,92);c.textAlign='left';
 c.fillRect(54,121,w-108,3);
 c.font='800 148px Inter';c.fillText(amount,44,359,w-80);
 c.fillRect(54,407,w-108,3);c.font='italic 52px Book';c.fillText('Diskon bertingkat',55,507);
 let x=770; for(let i=0;i<36;i++){const bw=[3,7,2,4,9][i%5];c.fillRect(x,455,bw,58);x+=bw+3;}
 });
}
const faces=[lettering('Rp100.000'),lettering('Rp50.000')];
const print=mesh(new T.PlaneGeometry(2.55,1.46),new T.MeshBasicMaterial({map:faces[0],transparent:true,depthWrite:false}),tag);
print.position.set(.065,-.09,.102);
const sticker=new T.Group();scene.add(sticker);
const seal=new T.Shape();
for(let i=0;i<=240;i++){
 const a=i*Math.PI/120,r=.50+.030*Math.cos(20*a);
 const x=r*Math.cos(a),y=r*Math.sin(a);if(i===0)seal.moveTo(x,y);else seal.lineTo(x,y);
}
mesh(new T.ExtrudeGeometry(seal,{depth:.031,bevelEnabled:true,bevelSegments:2,bevelSize:.008,bevelThickness:.01}),surf(0xaf8af2,.13,.37),sticker);
const ink=texture(512,512,(c)=>{
 c.strokeStyle='#342445';c.lineWidth=4;c.beginPath();c.arc(256,256,232,0,7);c.stroke();
 c.fillStyle='#23192f';c.textAlign='center';c.font='800 143px Inter';c.fillText('−20%',256,309,430);
});
const label=mesh(new T.PlaneGeometry(.90,.90),new T.MeshBasicMaterial({map:ink,transparent:true,depthWrite:false}),sticker);label.position.z=.049;
const fx=create2DFX($('#grid'),$('#grain'));
const clamp=v=>Math.min(1,Math.max(0,v));
const ease=(t,a,b)=>{let v=clamp((t-a)/(b-a));return v*v*(3-2*v)};
const cues={tag:2.51,firstPromo:4.50,secondPromo:5.82,question:7.56,explain:8.66,flip:10.18,second:11.89,land:13.40,result:16.10,receipt:17.71,total:19.60,short:20.84};
const beats=[
 [0,'Lu bawa','Rp30.000.'],
 [cues.tag,'Harga kaos','Rp100.000.'],
 [cues.firstPromo,'Diskon bertingkat','50%'],
 [cues.secondPromo,'Diskon bertingkat','50% + 20%'],
 [cues.question,'Dengan Rp30.000','Cukup gak?'],
 [cues.explain,'Diskon pertama','Separuh harga.'],
 [cues.second,'Diskon kedua','Dari Rp50.000.'],
 [cues.result,'Potongan kedua','Hemat lagi.'],
 [cues.receipt,'Di kasir','Totalnya…'],
 [cues.total,'Total belanja','Rp40.000.'],
 [cues.short,'Uang lu Rp30.000','Kurang berapa?']
];
function renderSeek(t){
 const night=t<cues.tag || (t>=cues.question && t<cues.explain) || t>=cues.result;
 const f=ease(t,cues.flip,cues.flip+.49), stamps=ease(t,cues.land-.72,cues.land);
 const introduce=ease(t,cues.second-.25,cues.second+.22);
 const swing=Math.exp(-Math.max(0,t-cues.land)*7)*Math.sin(Math.max(0,t-cues.land)*19);
 tag.position.set(-.02+.045*Math.sin(t*1.3),-.12+.055*Math.cos(t*1.55),0);
 tag.rotation.set(.13*Math.sin(.65*t),-.13+.08*Math.sin(.9*t)+(f<.5?f:f-1)*Math.PI,-.095+.038*Math.sin(t*1.45)-.035*swing);
 print.material.map=faces[f<.5?0:1];
 tag.visible=t>=cues.tag && t<cues.receipt;
 sticker.visible=tag.visible && introduce>0;
 const p=new T.Vector3(.95,.62,.18);tag.updateMatrixWorld();tag.localToWorld(p);
 sticker.position.set(1.23+(p.x-1.23)*stamps,-1.59+(p.y+1.59)*stamps+.31*Math.sin(stamps*Math.PI),p.z+.3*(1-stamps));
 sticker.rotation.set(.12*(1-stamps),-.32*(1-stamps),-.22+.33*stamps+.10*swing);
 sticker.scale.setScalar(introduce*(1+.11*Math.sin(stamps*Math.PI)));
 camera.position.z=12.5-.62*ease(t,0,.65)+.18*Math.sin(.9*t);
 stage.style.background=night?'#100e16':'#f6f1e7';stage.style.color=night?'#f6f1e7':'#251d1d';
 const [start,kicker,line]=beats.findLast(([time])=>time<=t);
 $('#eyebrow').textContent=kicker;
 $('h1').textContent=line;
 $('h1').style.color=t<cues.tag || (t>=cues.total && t<cues.short)?'#ff8551':'inherit';
 const reveal=ease(t,start-.03,start+.20);
 $('#type').style.transform='translateY('+((1-reveal)*12)+'px)';
 const cash=$('#cash');
 cash.hidden=t>=cues.tag;
 const lift=ease(t,0,.55),fan=ease(t,.35,1.20),away=ease(t,2.05,cues.tag);
 $('.note-back').style.transform='translate(3%,'+(-18-4*fan+60*away)+'%) rotate('+(-5+14*fan)+'deg)';
 $('.note-front').style.transform='translate(-4%,'+(36-18*lift+65*away)+'%) rotate('+(-3-6*fan)+'deg)';
 cash.style.opacity=1-away;
 const slip=$('#receipt');
 slip.hidden=t<cues.receipt;
 const feed=ease(t,cues.receipt,cues.receipt+.6);
 slip.style.transform='translateY('+(-16*(1-feed))+'%) rotate('+(-2.4+(1-feed)*5)+'deg)';
 slip.style.opacity=feed;
 $('#sum').style.opacity=ease(t,cues.total,cues.total+.16);
 const shortage=t>=cues.short;
 $('#saving').textContent=shortage?'Kurang Rp10.000.':'−Rp10.000';
 $('#saving').style.opacity=shortage?ease(t,21.15,21.48):t<cues.receipt?ease(t,cues.result,cues.result+.2):0;
 $('#model').style.visibility=tag.visible?'visible':'hidden';
 fx.renderAt(t,!night);
 if(tag.visible) renderer.render(scene,camera);
 window.__lastFactTime=t;
}
window.__player={renderSeek};renderSeek(0);window.factReady=true;
if(!location.search.includes('render=1')){const start=performance.now();function play(){renderSeek(((performance.now()-start)/1000)%23);requestAnimationFrame(play)}play();}

