import * as T from './three.module.js';
const section=document.querySelector('.approach-film'),stage=section.querySelector('.stage'),host=stage.querySelector('[data-stage-model]');
const labels=[['01 / The approach','Decide what you would like to ask the team.'],['02 / Assessment','Find out which questions can start virtually and which visits need to be in London.'],['03 / Next steps','Keep a private list of questions about timing and follow-up.']];
const phrase=stage.querySelector('[data-stage-copy]'),back=stage.querySelector('.stage-back'),steps=[...stage.querySelectorAll('[data-scene-step]')],pause=stage.querySelector('[data-scene-pause]');
const reduction=matchMedia('(prefers-reduced-motion:reduce)'), desktop=matchMedia('(min-width:921px)');
let target=0, progress=0, paused=reduction.matches, index=-1, frame=0, kick=()=>{}, minMove=false;
function show(i){if(i===index)return;index=i;back.dataset.selected=i;steps.forEach((x,j)=>x.setAttribute('aria-pressed',String(j===i)));const b=document.createElement('b');b.textContent=labels[i][0];phrase.replaceChildren(b,document.createTextNode(' — '+labels[i][1]));}
function sync(){pause.textContent=paused?'Enable motion':'Pause motion';pause.setAttribute('aria-pressed',String(paused));}
steps.forEach((x,i)=>x.addEventListener('click',()=>{paused=true;minMove=true;target=i/2;show(i);sync();kick();}));
pause.addEventListener('click',()=>{paused=!paused;sync();kick();});
reduction.addEventListener('change',e=>{paused=e.matches;sync();kick()});
addEventListener('scroll',()=>{if(paused||!desktop.matches)return;const b=section.getBoundingClientRect();const span=Math.max(1,section.offsetHeight-stage.offsetHeight);target=Math.max(0,Math.min(1,-b.top/span));show(Math.round(target*2));kick()},{passive:true});
show(0);sync();
try{
 const renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'});renderer.setPixelRatio(Math.min(devicePixelRatio,1.45));renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;host.dataset.webgl='ready';host.append(renderer.domElement);
 renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();host.dataset.webgl='fallback';renderer.domElement.hidden=true;});
 const scene=new T.Scene();const cam=new T.PerspectiveCamera(37,1,.1,24);cam.position.set(.15,1.65,7.9);cam.lookAt(0,1.05,0);
 const key=new T.DirectionalLight(0xf6e2be,3.3);key.position.set(-2,5,4);key.castShadow=true;key.shadow.mapSize.set(512,512);key.shadow.bias=-.001;scene.add(key,new T.HemisphereLight(0xe8f8ff,0x344b5b,2.35));
 const object=new T.Group();scene.add(object);
 // Original geometry: a folded four-lobed enamel sail, with a separate brass orbit.
 const points=[];for(let i=0;i<=96;i++){const a=i/96*2*Math.PI;const r=.8+.18*Math.cos(a*4);points.push(new T.Vector3(Math.cos(a)*r,Math.sin(a)*r,Math.sin(a*2)*.48));}
 const ribbon=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points,true),96,.145,10,true),new T.MeshStandardMaterial({color:0xc2ebf1,roughness:.31,metalness:.67}));ribbon.castShadow=true;object.add(ribbon);
 const ring=new T.Mesh(new T.TorusGeometry(1.1,.036,10,96),new T.MeshStandardMaterial({color:0xd2ad65,roughness:.22,metalness:.78}));ring.rotation.set(.68,.35,.12);ring.castShadow=true;object.add(ring);
 const floor=new T.Mesh(new T.PlaneGeometry(24,15),new T.ShadowMaterial({opacity:.31}));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;scene.add(floor);
 function size(){const box=host.getBoundingClientRect();renderer.setSize(Math.max(1,box.width),Math.max(1,box.height),false);cam.aspect=box.width/Math.max(1,box.height);cam.updateProjectionMatrix();kick();}
 function draw(){frame=0;if(host.dataset.webgl!=='ready'||document.hidden)return;progress=paused&&minMove||reduction.matches?target:progress+(target-progress)*.13;minMove=false;const t=progress;object.position.set((t-.45)*2.2,1.54+Math.sin(t*Math.PI)*.43,-.15+t*.45);object.rotation.set(.06+t*.9,-.4+t*1.9,t*.33);renderer.render(scene,cam);host.dataset.progress=t.toFixed(3);if(Math.abs(target-t)>.0008&&!paused)kick();}
 kick=()=>{if(!frame)frame=requestAnimationFrame(draw)};new ResizeObserver(size).observe(host);document.addEventListener('visibilitychange',()=>{if(!document.hidden)kick()});size();
}catch{host.dataset.webgl='fallback';}

