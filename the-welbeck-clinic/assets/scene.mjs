
import * as T from './three.module.js';
const section=document.querySelector('.film'),host=section.querySelector('[data-three]'),pref=matchMedia('(prefers-reduced-motion:reduce)');
const labels=[['The Welbeck Clinic','Meet the clinic at 20 Welbeck Street, in London W1.'],['Digital Photographic Technology','An original Veloce porcelain sculpture accompanies links to the clinic’s published treatments.'],['Meet the Team','See the practice’s published team information. The artwork is illustrative and does not depict staff or facilities.']];
let p=0,target=0,paused=pref.matches,last=0,kick=()=>{},current=-1;
const m=section.querySelector('[data-motion]'),photos=[...section.querySelectorAll('[data-scene-photo]')],steps=[...section.querySelectorAll('[data-step]')];
const caption=i=>{if(i===current)return;current=i;section.querySelector('[data-count]').textContent='0'+(i+1);section.querySelector('[data-caption]').textContent=labels[i][0];section.querySelector('[data-desc]').textContent=labels[i][1];photos.forEach((a,j)=>a.classList.toggle('current',i===j));steps.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));};
const sync=()=>{m.textContent=paused?'Resume motion':'Pause motion';m.setAttribute('aria-pressed',String(paused));};
steps.forEach((s,i)=>s.onclick=()=>{target=i/2;caption(i);kick()});m.onclick=()=>{paused=!paused;sync();kick()};pref.addEventListener('change',e=>{paused=e.matches;sync();kick()});sync();caption(0);
addEventListener('scroll',()=>{if(paused)return;const b=section.getBoundingClientRect();if(b.bottom<0||b.top>innerHeight)return;
const d=Math.max(1,section.offsetHeight-section.querySelector('.sticky-set').offsetHeight);target=Math.max(0,Math.min(1,-b.top/d));caption(Math.round(target*2));kick()},{passive:true});
try{
const renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'});
renderer.setPixelRatio(Math.min(1.50,devicePixelRatio));renderer.outputColorSpace=T.SRGBColorSpace;renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
host.appendChild(renderer.domElement);host.dataset.webgl='ready';
const scene=new T.Scene(),cam=new T.PerspectiveCamera(36,1,.1,25);cam.position.set(.2,1.25,7.8);cam.lookAt(0,1.07,0);
scene.add(new T.HemisphereLight(0xffeccd,0x494335,2));const lamp=new T.DirectionalLight(0xffd99b,2.35);lamp.position.set(-2,5,4);lamp.castShadow=true;lamp.shadow.mapSize.set(512,512);lamp.shadow.normalBias=.01;scene.add(lamp);
const pivot=new T.Group();scene.add(pivot);
const gold=new T.MeshStandardMaterial({color:0xc09958,metalness:.55,roughness:.4});
const obj=new T.Mesh(new T.BoxGeometry(1.69,2.04,.16),gold);obj.position.y=1.2;obj.castShadow=true;pivot.add(obj);
const photo=new T.TextureLoader().load('assets/porcelain.svg',()=>kick());photo.colorSpace=T.SRGBColorSpace;
const photoMat=new T.MeshBasicMaterial({map:photo});const front=new T.Mesh(new T.PlaneGeometry(1.55,1.89),photoMat);front.position.set(0,1.2,.084);pivot.add(front);
const ground=new T.Mesh(new T.PlaneGeometry(14,7),new T.ShadowMaterial({opacity:.4}));ground.rotation.x=-Math.PI/2;ground.position.y=.15;ground.receiveShadow=true;scene.add(ground);
let raf=0;let visible=true;
function render(time){raf=0;const diff=target-p;p=paused||pref.matches?target:(Math.abs(diff)<.0004?target:p+diff*.112);const mobile=host.clientWidth<701;
pivot.position.x=(p-.5)*(mobile?1.42:3.2)+(mobile?.44:.38);pivot.position.z=-.54+Math.sin(p*Math.PI)*.89;pivot.position.y=Math.sin(p*Math.PI)*.094;pivot.rotation.y=(p-.5)*.97;pivot.rotation.z=(p-.5)*-.09;
renderer.render(scene,cam);host.dataset.progress=p.toFixed(3);last=time;if(visible&&!paused&&Math.abs(target-p)>.0004&&!document.hidden)kick();}
kick=()=>{if(!raf)raf=requestAnimationFrame(render)};
new ResizeObserver(()=>{const x=host.clientWidth,y=host.clientHeight;if(x&&y){renderer.setSize(x,y,false);cam.aspect=x/y;cam.updateProjectionMatrix();kick()}}).observe(host);
new IntersectionObserver(e=>{visible=e[0].isIntersecting;if(visible)kick()}).observe(host);
kick();
}catch(e){host.dataset.webgl='fallback';}
