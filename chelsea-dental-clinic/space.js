import * as T from './assets/three.module.js';
const canvas=document.querySelector('#world'),frame=canvas?.closest('.stage'),rail=document.querySelector('#space'),title=document.querySelector('#scene-name'),tag=document.querySelector('#scene-index'),controls=[...document.querySelectorAll('[data-scene]')],motion=matchMedia('(prefers-reduced-motion: reduce)');
const labels=['Arrival','Reception','Consultation'];let v=0,goal=0,last=0,manual=-1,visible=false,raf=0,sceneDraw;
function ui(n){const i=Math.min(2,Math.max(0,Math.round(n*2)));title.textContent=labels[i];tag.textContent='0'+(i+1);rail.dataset.active=String(i);controls.forEach((c,j)=>c.setAttribute('aria-pressed',String(i===j)))}
function clamp(x){return Math.max(0,Math.min(1,x))}
function scrollSelect(){if(!visible||motion.matches||Math.abs(window.scrollY-manual)<2)return;goal=clamp(-rail.getBoundingClientRect().top/Math.max(1,rail.offsetHeight-innerHeight));start()}
function start(){if(raf||!visible)return;raf=requestAnimationFrame(tick)}
function tick(){raf=0;v=motion.matches?goal:v+(goal-v)*.145;if(Math.abs(goal-v)<.001)v=goal;ui(v);rail.dataset.progress=v.toFixed(3);sceneDraw?.(v);if(Math.abs(goal-v)>.001)start()}
controls.forEach((c,i)=>c.addEventListener('click',()=>{manual=window.scrollY;goal=i/2;start()}));
const observer=new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible){scrollSelect();start()}});
observer.observe(rail);addEventListener('scroll',scrollSelect,{passive:true});motion.addEventListener('change',()=>{if(motion.matches){goal=0;start()}else scrollSelect()});
let renderer;
try{
 renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'low-power'});
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));
 renderer.outputColorSpace=T.SRGBColorSpace;
 renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.25;
 const scene=new T.Scene();scene.background=new T.Color('#DED0B7');scene.fog=new T.FogExp2('#DED0B7',.045);
 const camera=new T.PerspectiveCamera(44,1,.1,75);
 const root=new T.Group();scene.add(root);
 const m=(color,rough=.72,metal=0)=>new T.MeshStandardMaterial({color,roughness:rough,metalness:metal});
 const stone=m('#DBCFB4'),dark=m('#595F37',.58),wall=m('#EAE3D1'),slat=m('#C4AA86'),brass=m('#977E47',.34,.38),shadow=m('#A69C85'),velvet=m('#737953',.86), rim=m('#F4ECDC');
 function mesh(geo,material,x=0,y=0,z=0,group=root){const a=new T.Mesh(geo,material);a.position.set(x,y,z);group.add(a);return a}
 function block(w,h,d,mat,x,y,z,group=root){return mesh(new T.BoxGeometry(w,h,d),mat,x,y,z,group)}
 function round(w,h,depth,rad,mat,x,y,z,group=root){
  const s=new T.Shape();const l=-w/2,b=-h/2,r=w/2,t=h/2;
  s.moveTo(l+rad,b);s.lineTo(r-rad,b);s.quadraticCurveTo(r,b,r,b+rad);s.lineTo(r,t-rad);s.quadraticCurveTo(r,t,r-rad,t);
  s.lineTo(l+rad,t);s.quadraticCurveTo(l,t,l,t-rad);s.lineTo(l,b+rad);s.quadraticCurveTo(l,b,l+rad,b);
  return mesh(new T.ExtrudeGeometry(s,{depth,curveSegments:14,bevelEnabled:true,bevelThickness:.065,bevelSize:.075,bevelSegments:3}),mat,x,y,z,group)
 }
 function arch(x,z,h,span,thickness,mat){
  const s=new T.Shape();const a=span/2;const c=h-a;
  s.moveTo(-a,0);s.lineTo(-a,c);s.absarc(0,c,a,Math.PI,0,true);s.lineTo(a,0);s.lineTo(a-thickness,0);s.lineTo(a-thickness,c);s.absarc(0,c,a-thickness,0,Math.PI,false);s.lineTo(-a+thickness,0);s.closePath();
  return mesh(new T.ExtrudeGeometry(s,{depth:.3,curveSegments:24,bevelEnabled:false}),mat,x,0,z)
 }
 block(24,.2,24,stone,0,-.15,-2);
 block(22,6,.2,wall,0,3,-8);
 block(.25,6,16,stone,-7,3,-1);
 block(.25,6,16,stone,7,3,-1);
 for(let z=-8;z<7;z+=1.1)block(15,.005,.025,shadow,0,.003,z);
 for(let x=-6;x<=6;x+=1.45)block(.021,.005,16,shadow,x,.004,-.5);
 arch(-.5,-1.9,5.15,6.7,.22,stone);
 arch(-.5,-2.83,5.08,6.22,.16,rim);
 arch(-.5,-3.75,5.01,5.74,.13,stone);
 arch(-.5,-4.7,4.9,5.28,.13,rim);
 for(let i=0;i<35;i++) block(.05,4.5,.14,slat,2.1+i*.129,2.2,-6.7);
 const counter=new T.Group();root.add(counter);counter.position.set(1.32,0,-4.02);
 round(3.15,1.38,.7,.21,dark,0,.79,-.12,counter);
 round(3.36,.13,.89,.07,stone,0,1.53,-.2,counter);
 for(let i=0;i<26;i++)block(.018,1.1,.014,brass,-1.36+i*.107,.76,.587,counter);
 const small=new T.Group();counter.add(small);small.position.set(.52,1.64,.06);
 mesh(new T.CylinderGeometry(.31,.25,.045,32),brass,.03,.03,0,small);
 const globe=mesh(new T.SphereGeometry(.155,24,16),rim,.03,.2,0,small);
 const table=new T.Group();root.add(table);table.position.set(-2.1,0,-5.52);
 mesh(new T.CylinderGeometry(.86,.86,.075,48),stone,0,.91,0,table);
 mesh(new T.CylinderGeometry(.1,.34,.89,32),brass,0,.45,0,table);
 for(const x of [-1.14,1.14]){
  round(.67,.2,.58,.1,velvet,x,.5,-.22,table);
  round(.67,.7,.12,.15,velvet,x,.85,-.35,table);
  for(const v of [-.24,.24])for(const z of [-.23,.26])block(.044,.5,.044,brass,x+v,.25,z,table)
 }
 const pillar=new T.Group();root.add(pillar);pillar.position.set(-4.4,0,-4.75);
 mesh(new T.CylinderGeometry(.34,.25,.76,25),dark,0,.38,0,pillar);
 for(let n=0;n<12;n++){
  const branch=mesh(new T.SphereGeometry(1,12,10),velvet,Math.sin(n*2.24)*.38,1.12+n*.081,Math.cos(n*1.88)*.26,pillar);
  branch.scale.set(.12,.28,.08);branch.rotation.z=Math.sin(n)*.52;
 }
 const sunlight=new T.DirectionalLight('#FFF2D9',3.1);sunlight.position.set(-3,7,7);scene.add(sunlight);
 const hemi=new T.HemisphereLight('#FFF7E5','#A79C77',2.15);scene.add(hemi);
 const lamp=new T.PointLight('#FFDAB3',50,20,2);lamp.position.set(2,4,-4);scene.add(lamp);
 const coords=[[0.15,2.3,8.9],[2.45,2.0,3.6],[-4.7,1.64,-.5]];
 const look=[[-.28,1.7,-2.05],[.5,1.38,-4.23],[-2.45,1.0,-5.47]];
 function pose(points,p){const i=p<=.5?0:1;const linear=p*2-i,smooth=linear*linear*(3-2*linear);return points[i].map((x,j)=>T.MathUtils.lerp(x,points[i+1][j],smooth))}
 sceneDraw=p=>{
  const a=pose(coords,p),b=pose(look,p);
  if(frame.clientWidth<590){a[2]+=.8;a[1]+=.23}
  camera.position.set(...a);camera.lookAt(...b);
  small.rotation.y=-.34+Math.PI*1.3*p;globe.position.y=.2+.16*Math.sin(p*Math.PI);lamp.intensity=48+11*p;
  renderer.render(scene,camera);
  rail.dataset.draws=String(Number(rail.dataset.draws||0)+1);
  rail.dataset.renderer='WebGL';
 };
 const resize=()=>{if(!frame.clientWidth||!frame.clientHeight)return;renderer.setSize(frame.clientWidth,frame.clientHeight,false);camera.aspect=frame.clientWidth/frame.clientHeight;camera.fov=frame.clientWidth<590?55:44;camera.updateProjectionMatrix();if(visible||!rail.dataset.draws)sceneDraw(v)};
 new ResizeObserver(resize).observe(frame); resize();frame.classList.add('rendered');
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();frame.classList.remove('rendered');rail.dataset.renderer='fallback';sceneDraw=undefined});
}catch(e){rail.dataset.renderer='fallback'}
ui(0);
