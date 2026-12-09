const m=matchMedia('(prefers-reduced-motion: reduce)');
const story=document.querySelector('.story');
if(story){
 const plate=story.querySelector('.sticky'),cv=story.querySelector('canvas'),ctx=cv.getContext('2d');const files=[];let selected=-1, desire=0,trigger; const status=story.querySelector('.scene-status'); const scenes=['01 / Entrance','02 / Reception','03 / Treatment room'];;
 const root=new URL('./frames/',import.meta.url);
 function draw(){const i=m.matches?0:desire,v=files[i];if(!ctx||i===selected||!v?.complete||!v.naturalWidth)return;ctx.drawImage(v,0,0,800,450);plate.dataset.frame=i;plate.dataset.ready='true';if(status)status.textContent=scenes[i<6?0:i<13?1:2];selected=i;}
 if(ctx)for(let i=0;i<19;i++){const v=new Image();files.push(v);v.onload=draw;v.src=new URL(String(i).padStart(2,'0')+'.svg',root);}
 function set(){if(trigger){trigger.kill();trigger=null}desire=0;draw();if(!m.matches&&window.gsap&&window.ScrollTrigger){gsap.registerPlugin(ScrollTrigger);trigger=ScrollTrigger.create({trigger:story,start:'top top',end:'bottom bottom',onUpdate:t=>{desire=Math.round(t.progress*18);draw();}});plate.dataset.driver='GSAP ScrollTrigger';}}
 set();m.addEventListener('change',set);
}
const scene=document.querySelector('.plane-scene');
if(scene){
 const data=[['Consultation','Discuss your goals and check with the dentist whether clear aligners could be suitable.'],['Digital scan','The practice describes a digital scan that informs its proposed plan. This illustrated viewer does not simulate a scan.'],['ClinCheck','ClinCheck illustrates proposed tooth movement. The practice can explain the plan and its limits.']];
 const host=document.querySelector('.visit [role=status]');let cameraTarget=-.24,resume;
 for(const b of document.querySelectorAll('[data-stage]'))b.addEventListener('click',()=>{const i=+b.dataset.stage;for(const x of document.querySelectorAll('[data-stage]'))x.setAttribute('aria-pressed',String(x===b));host.querySelector('h3').textContent=data[i][0];host.querySelector('p').textContent=data[i][1];cameraTarget=[-.24,.52,.05][i];resume?.();});
 for(const b of document.querySelectorAll('[data-turn]'))b.addEventListener('click',()=>{const d=+b.dataset.turn;cameraTarget=d?Math.max(-1.2,Math.min(1.2,cameraTarget+.37*d)):-.24;resume?.();});
 try{
  const T=await import('./three.module.min.js');
  const r=new T.WebGLRenderer({canvas:scene.querySelector('canvas'),alpha:true,antialias:true});r.setPixelRatio(Math.min(devicePixelRatio,1.5));r.outputColorSpace=T.SRGBColorSpace;
  const world=new T.Scene(),g=new T.Group(),camera=new T.PerspectiveCamera(39,1,.1,30);camera.position.set(0,.35,8.6);camera.lookAt(0,0,0);world.add(g);
  const feeds=[['about-photo.svg',-1.68,-.05,-.6, .24,1.75,2.5],['general-photo.svg',0,0,.1,0,2.12,2.7],['cosmetic-photo.svg',1.68,-.05,-.6,-.24,1.75,2.5]];
  for(const [asset,x,y,z,angle,w,h] of feeds){const tx=await new T.TextureLoader().loadAsync(new URL(asset,import.meta.url).href);tx.colorSpace=T.SRGBColorSpace;const panel=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tx,side:T.DoubleSide}));panel.position.set(x,y,z);panel.rotation.y=angle;g.add(panel);}
  let angle=cameraTarget, queued=false;
  function render(){queued=false;angle+=(cameraTarget-angle)*(m.matches?1:.18);g.rotation.y=angle;r.render(world,camera);scene.dataset.yaw=angle.toFixed(3);if(Math.abs(angle-cameraTarget)>.002)request();}
  function request(){if(!queued){queued=true;requestAnimationFrame(render);}}
  function size(){const box=scene.getBoundingClientRect();camera.aspect=box.width/box.height;camera.updateProjectionMatrix();r.setSize(box.width,box.height,false);request();}
  scene.dataset.ready='true';scene.dataset.planes='3';scene.dataset.library='Three.js '+T.REVISION;resume=request;m.addEventListener('change',request);new ResizeObserver(size).observe(scene);size();
 }catch{scene.dataset.ready='false';const turns=scene.parentElement.querySelectorAll('[data-turn]');for(const b of turns)b.disabled=true;}
}


const offer=document.querySelector('.veloce-offer');if(offer&&'IntersectionObserver' in window){const watcher=new IntersectionObserver(([entry])=>{if(entry.isIntersecting){offer.dataset.in='true';watcher.disconnect();}},{threshold:.35});watcher.observe(offer);}
