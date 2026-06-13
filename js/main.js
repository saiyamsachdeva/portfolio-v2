/* ============================================================
   LOADER
============================================================ */
(function(){
  const logo = document.getElementById('loader-logo');
  const fill = document.getElementById('loader-fill');
  const pct  = document.getElementById('loader-pct');
  const loader = document.getElementById('loader');

  // Animate logo in
  setTimeout(()=>{ logo.style.cssText='opacity:1;transition:opacity 0.6s'; },100);

  let p=0;
  const t=setInterval(()=>{
    p=Math.min(p+Math.random()*4+1,100);
    fill.style.width=p+'%';
    pct.textContent=Math.floor(p)+'%';
    if(p>=100){
      clearInterval(t);
      setTimeout(()=>{
        loader.style.cssText='opacity:0;transition:opacity 0.7s ease;pointer-events:none;';
        setTimeout(()=>loader.remove(),700);
      },400);
    }
  },40);
})();

/* ============================================================
   CUSTOM CURSOR
============================================================ */
(function(){
  const c=document.getElementById('cursor');
  const f=document.getElementById('cursor-follower');
  let mx=0,my=0,fx=0,fy=0;
  document.addEventListener('mousemove',e=>{
    mx=e.clientX;my=e.clientY;
    c.style.left=mx+'px';c.style.top=my+'px';
  });
  function animF(){
    fx+=(mx-fx)*0.12;
    fy+=(my-fy)*0.12;
    f.style.left=fx+'px';f.style.top=fy+'px';
    requestAnimationFrame(animF);
  }
  animF();
  document.querySelectorAll('a,button,.exp-item,.ach-tile,.bento-card').forEach(el=>{
    el.addEventListener('mouseenter',()=>{
      c.style.transform='translate(-50%,-50%) scale(2)';
      f.style.transform='translate(-50%,-50%) scale(0.5)';
    });
    el.addEventListener('mouseleave',()=>{
      c.style.transform='translate(-50%,-50%) scale(1)';
      f.style.transform='translate(-50%,-50%) scale(1)';
    });
  });
})();

/* ============================================================
   NAV SHOW + ACTIVE
============================================================ */
(function(){
  const nav=document.getElementById('navbar');
  let shown=false;
  window.addEventListener('scroll',()=>{
    if(!shown&&window.scrollY>80){
      nav.style.cssText='transform:translateY(0);transition:transform 0.5s ease;';
      shown=true;
    }
    if(shown&&window.scrollY<20){
      nav.style.cssText='transform:translateY(-100%);transition:transform 0.5s ease;';
      shown=false;
    }
  });
})();

/* ============================================================
   SCROLL REVEAL
============================================================ */
(function(){
  const obs=new IntersectionObserver(entries=>{
    entries.forEach(e=>{
      if(e.isIntersecting){e.target.classList.add('visible');obs.unobserve(e.target);}
    });
  },{threshold:0.1});
  document.querySelectorAll('.reveal').forEach(el=>obs.observe(el));
})();

/* ============================================================
   HERO ENTRANCE
============================================================ */
window.addEventListener('load',()=>{
  setTimeout(()=>{
    const eyebrow=document.getElementById('hero-eyebrow');
    eyebrow.style.cssText='opacity:1;transform:none;transition:all 0.8s ease;';
    document.querySelectorAll('.word').forEach((w,i)=>{
      setTimeout(()=>{
        w.style.cssText='opacity:1;transform:none;transition:all 0.9s cubic-bezier(0.22,1,0.36,1);';
      },200+i*150);
    });
    setTimeout(()=>{
      document.getElementById('hero-sub').style.cssText='opacity:1;transition:opacity 1s ease;';
      document.getElementById('hero-scroll').style.cssText='opacity:1;transition:opacity 1s ease;';
    },700);
  },2000);
});

/* ============================================================
   COUNTER ANIMATION
============================================================ */
function animateCounter(el,end,suffix,duration){
  let start=0,startTime=null;
  const num=typeof end==='string'?parseInt(end):end;
  function step(ts){
    if(!startTime)startTime=ts;
    const p=Math.min((ts-startTime)/duration,1);
    const val=Math.floor(p*p*(3-2*p)*num);
    el.textContent=val+(suffix||'');
    if(p<1)requestAnimationFrame(step);
    else el.textContent=end+(suffix&&!String(end).includes(suffix)?suffix:'');
  }
  requestAnimationFrame(step);
}
const counterObs=new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      animateCounter(document.getElementById('stat-qps'),'40–60','',1200);
      setTimeout(()=>animateCounter(document.getElementById('stat-s3'),'10M+','',1400),100);
      setTimeout(()=>animateCounter(document.getElementById('stat-deploy'),75,'%',1300),200);
      counterObs.disconnect();
    }
  });
},{threshold:0.5});
const holoEl=document.getElementById('holo-wrap');
if(holoEl)counterObs.observe(holoEl);

/* ============================================================
   THREE.JS BACKGROUND — Particle nebula + torus
============================================================ */
(function(){
  const canvas=document.getElementById('bg-canvas');
  const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true});
  renderer.setPixelRatio(Math.min(devicePixelRatio,2));
  renderer.setSize(innerWidth,innerHeight);

  const scene=new THREE.Scene();
  const cam=new THREE.PerspectiveCamera(65,innerWidth/innerHeight,0.1,1000);
  cam.position.z=28;

  // Particle galaxy
  const N=3500;
  const pos=new Float32Array(N*3);
  const col=new Float32Array(N*3);
  const ca=new THREE.Color('#2997ff');
  const cb=new THREE.Color('#bf5af2');
  const cc=new THREE.Color('#32d2ff');

  for(let i=0;i<N;i++){
    const r=Math.random()*80+5;
    const theta=Math.random()*Math.PI*2;
    const phi=Math.acos(2*Math.random()-1);
    pos[i*3]  =r*Math.sin(phi)*Math.cos(theta);
    pos[i*3+1]=r*Math.sin(phi)*Math.sin(theta)*0.4;
    pos[i*3+2]=r*Math.cos(phi);
    const t=Math.random();
    const c=t<0.5?ca.clone().lerp(cb,t*2):cb.clone().lerp(cc,(t-0.5)*2);
    col[i*3]=c.r;col[i*3+1]=c.g;col[i*3+2]=c.b;
  }
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.BufferAttribute(pos,3));
  geo.setAttribute('color',new THREE.BufferAttribute(col,3));
  const mat=new THREE.PointsMaterial({size:0.18,vertexColors:true,transparent:true,opacity:0.6,sizeAttenuation:true,depthWrite:false});
  scene.add(new THREE.Points(geo,mat));

  // Wireframe torus knot
  const tkGeo=new THREE.TorusKnotGeometry(8,2.5,180,20,2,3);
  const tkMat=new THREE.MeshBasicMaterial({color:0x2997ff,wireframe:true,transparent:true,opacity:0.06});
  const tk=new THREE.Mesh(tkGeo,tkMat);
  tk.position.set(20,-5,-10);
  scene.add(tk);

  const tk2Geo=new THREE.TorusKnotGeometry(5,1.5,120,16,3,5);
  const tk2Mat=new THREE.MeshBasicMaterial({color:0xbf5af2,wireframe:true,transparent:true,opacity:0.05});
  const tk2=new THREE.Mesh(tk2Geo,tk2Mat);
  tk2.position.set(-22,8,-15);
  scene.add(tk2);

  // Mouse
  const mouse={x:0,y:0};
  const tgt={x:0,y:0};
  window.addEventListener('mousemove',e=>{
    mouse.x=(e.clientX/innerWidth-0.5)*2;
    mouse.y=(e.clientY/innerHeight-0.5)*2;
  });
  window.addEventListener('resize',()=>{
    cam.aspect=innerWidth/innerHeight;
    cam.updateProjectionMatrix();
    renderer.setSize(innerWidth,innerHeight);
  });

  let scrollY=0;
  window.addEventListener('scroll',()=>{scrollY=window.scrollY;});

  let t=0;
  function animate(){
    requestAnimationFrame(animate);
    t+=0.005;
    tgt.x+=(mouse.x-tgt.x)*0.03;
    tgt.y+=(mouse.y-tgt.y)*0.03;
    cam.position.x=tgt.x*5;
    cam.position.y=-tgt.y*3-scrollY*0.003;
    cam.lookAt(0,-scrollY*0.001,0);
    scene.children[0].rotation.y=t*0.05;
    scene.children[0].rotation.x=t*0.02;
    tk.rotation.x+=0.003;tk.rotation.y+=0.005;
    tk2.rotation.x-=0.004;tk2.rotation.z+=0.003;
    renderer.render(scene,cam);
  }
  animate();
})();

/* ============================================================
   HOLOGRAM SPHERE — Three.js on #holo-canvas
============================================================ */
(function(){
  const canvas=document.getElementById('holo-canvas');
  if(!canvas)return;
  const w=canvas.parentElement.clientWidth||400;
  const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true});
  renderer.setPixelRatio(Math.min(devicePixelRatio,2));
  renderer.setSize(w,w);

  const scene=new THREE.Scene();
  const cam=new THREE.PerspectiveCamera(50,1,0.1,100);
  cam.position.z=4.5;

  // Core sphere
  const sGeo=new THREE.SphereGeometry(1.4,64,64);
  const sMat=new THREE.MeshBasicMaterial({
    color:0x2997ff,wireframe:true,transparent:true,opacity:0.18
  });
  const sphere=new THREE.Mesh(sGeo,sMat);
  scene.add(sphere);

  // Inner solid sphere (glow feel)
  const innerGeo=new THREE.SphereGeometry(1.35,32,32);
  const innerMat=new THREE.MeshBasicMaterial({
    color:0x0a1628,transparent:true,opacity:0.7
  });
  scene.add(new THREE.Mesh(innerGeo,innerMat));

  // Orbit rings
  function addRing(r,col,tilt){
    const g=new THREE.TorusGeometry(r,0.006,4,120);
    const m=new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:0.6});
    const mesh=new THREE.Mesh(g,m);
    mesh.rotation.x=tilt;
    scene.add(mesh);
    return mesh;
  }
  const r1=addRing(1.9,0x2997ff,0.3);
  const r2=addRing(2.1,0xbf5af2,1.1);
  const r3=addRing(2.3,0x32d2ff,-0.5);

  // Particles on sphere surface
  const pCount=600;
  const pPos=new Float32Array(pCount*3);
  for(let i=0;i<pCount;i++){
    const theta=Math.random()*Math.PI*2;
    const phi=Math.acos(2*Math.random()-1);
    const rr=1.42+Math.random()*0.02;
    pPos[i*3]  =rr*Math.sin(phi)*Math.cos(theta);
    pPos[i*3+1]=rr*Math.sin(phi)*Math.sin(theta);
    pPos[i*3+2]=rr*Math.cos(phi);
  }
  const pGeo=new THREE.BufferGeometry();
  pGeo.setAttribute('position',new THREE.BufferAttribute(pPos,3));
  const pMat=new THREE.PointsMaterial({color:0x32d2ff,size:0.025,transparent:true,opacity:0.8});
  scene.add(new THREE.Points(pGeo,pMat));

  // Connecting arcs (random great-circle segments)
  for(let i=0;i<8;i++){
    const pts=[];
    const t0=Math.random()*Math.PI*2;
    const p0=Math.acos(2*Math.random()-1);
    const t1=t0+Math.random()*1.5-0.75;
    const p1=p0+Math.random()*1.5-0.75;
    for(let s=0;s<=20;s++){
      const f=s/20;
      const theta=t0+(t1-t0)*f;
      const phi=p0+(p1-p0)*f;
      pts.push(new THREE.Vector3(
        1.44*Math.sin(phi)*Math.cos(theta),
        1.44*Math.sin(phi)*Math.sin(theta),
        1.44*Math.cos(phi)
      ));
    }
    const arcGeo=new THREE.BufferGeometry().setFromPoints(pts);
    const arcMat=new THREE.LineBasicMaterial({
      color:i%2===0?0x2997ff:0xbf5af2,
      transparent:true,opacity:0.35
    });
    scene.add(new THREE.Line(arcGeo,arcMat));
  }

  let t=0,mx=0,my=0;
  canvas.closest('section').addEventListener('mousemove',e=>{
    const rect=canvas.getBoundingClientRect();
    mx=(e.clientX-rect.left-rect.width/2)/(rect.width/2);
    my=(e.clientY-rect.top-rect.height/2)/(rect.height/2);
  });

  function animate(){
    requestAnimationFrame(animate);
    t+=0.008;
    sphere.rotation.y=t*0.4+mx*0.5;
    sphere.rotation.x=t*0.15+my*0.3;
    r1.rotation.z=t*0.5;
    r2.rotation.y=t*0.35;
    r3.rotation.x=t*0.25;
    renderer.render(scene,cam);
  }
  animate();

  window.addEventListener('resize',()=>{
    const nw=canvas.parentElement.clientWidth||400;
    renderer.setSize(nw,nw);
  });
})();

/* ============================================================
   PROJECT CANVAS — blockchain network visualization
============================================================ */
(function(){
  const canvas=document.getElementById('project-canvas');
  if(!canvas)return;
  const ctx=canvas.getContext('2d');
  function resize(){
    canvas.width=canvas.parentElement.clientWidth;
    canvas.height=280;
  }
  resize();
  window.addEventListener('resize',resize);

  const nodes=[];
  const W=()=>canvas.width,H=()=>canvas.height;
  for(let i=0;i<14;i++){
    nodes.push({
      x:Math.random()*W(),y:Math.random()*H(),
      vx:(Math.random()-0.5)*0.4,vy:(Math.random()-0.5)*0.4,
      r:Math.random()*3+2,
      col:Math.random()>0.5?'#2997ff':'#bf5af2',
      pulse:Math.random()*Math.PI*2,
    });
  }

  function draw(){
    requestAnimationFrame(draw);
    ctx.clearRect(0,0,W(),H());
    const t=Date.now()/1000;

    // lines
    for(let i=0;i<nodes.length;i++){
      for(let j=i+1;j<nodes.length;j++){
        const d=Math.hypot(nodes[i].x-nodes[j].x,nodes[i].y-nodes[j].y);
        if(d<180){
          ctx.beginPath();
          ctx.moveTo(nodes[i].x,nodes[i].y);
          ctx.lineTo(nodes[j].x,nodes[j].y);
          const alpha=(1-d/180)*0.3;
          ctx.strokeStyle=`rgba(41,151,255,${alpha})`;
          ctx.lineWidth=0.5;
          ctx.stroke();
        }
      }
    }
    // nodes
    nodes.forEach(n=>{
      n.x+=n.vx;n.y+=n.vy;
      if(n.x<0||n.x>W())n.vx*=-1;
      if(n.y<0||n.y>H())n.vy*=-1;
      n.pulse+=0.04;
      const glow=ctx.createRadialGradient(n.x,n.y,0,n.x,n.y,n.r*4);
      glow.addColorStop(0,n.col.replace(')',',0.4)').replace('rgb','rgba'));
      glow.addColorStop(1,'transparent');
      ctx.beginPath();
      ctx.arc(n.x,n.y,n.r*4,0,Math.PI*2);
      ctx.fillStyle=glow;
      ctx.fill();
      ctx.beginPath();
      ctx.arc(n.x,n.y,n.r*(1+Math.sin(n.pulse)*0.3),0,Math.PI*2);
      ctx.fillStyle=n.col;
      ctx.fill();
    });
  }
  draw();
})();

/* ============================================================
   SCROLL PARALLAX — subtle element movement
============================================================ */
(function(){
  window.addEventListener('scroll',()=>{
    const y=window.scrollY;
    const hero=document.getElementById('hero');
    if(hero){
      const inner=hero.querySelector('div');
      if(inner)inner.style.transform=`translateY(${y*0.15}px)`;
    }
  });
})();