function loop(){
  t+=.03;
  const moving=keys.KeyW||keys.ArrowUp||keys.KeyS||keys.ArrowDown||keys.KeyA||keys.ArrowLeft||keys.KeyD||keys.ArrowRight;
  const sp=keys.ShiftLeft?1.8:0.85;
  const fx=-Math.sin(cam.yaw),fz=Math.cos(cam.yaw),rx=Math.cos(cam.yaw),rz=Math.sin(cam.yaw);

  if(keys.KeyW||keys.ArrowUp){cam.x+=fx*sp;cam.z+=fz*sp}
  if(keys.KeyS||keys.ArrowDown){cam.x-=fx*sp;cam.z-=fz*sp}
  if(keys.KeyA||keys.ArrowLeft){cam.x-=rx*sp;cam.z-=rz*sp}
  if(keys.KeyD||keys.ArrowRight){cam.x+=rx*sp;cam.z+=rz*sp}

  if(keys.Space&&cam.grounded){cam.vy=0.85;cam.grounded=false}
  cam.y+=cam.vy;
  if(cam.y>6.5){cam.vy-=0.045}
  else{cam.y=6.5;cam.vy=0;cam.grounded=true}

  if(moving&&cam.grounded){
    cam.bob+=keys.ShiftLeft?0.24:0.15;
    cam.y=6.5+Math.sin(cam.bob)*(keys.ShiftLeft?0.28:0.15);
  }

  const sky=ctx.createLinearGradient(0,0,0,H);
  sky.addColorStop(0,'#cfc9b6');sky.addColorStop(.55,'#e8e1cc');sky.addColorStop(1,'#8c917a');
  ctx.fillStyle=sky;ctx.fillRect(0,0,W,H);

  clouds.forEach(cl=>{
    cl.x+=cl.sp;if(cl.x-cam.x>750)cl.x=cam.x-750;
    const cp=proj(cl.x,cl.y,cl.z);
    if(cp&&cp.z>40){
      const r=cl.r*(500/cp.z);
      ctx.fillStyle='rgba(250,247,238,.22)';ctx.beginPath();ctx.ellipse(cp.x,cp.y,r*1.8,r*.55,0,0,6.28);ctx.fill();
    }
  });

  const cx=Math.floor(cam.x/BS),cz=Math.floor(cam.z/BS),bl=[];
  for(let ix=cx-VR;ix<=cx+VR;ix++)for(let iz=cz-VR;iz<=cz+VR;iz++){
    const bx=ix*BS+BS/2,bz=iz*BS+BS/2,d=Math.hypot(bx-cam.x,bz-cam.z);if(d<VR*BS)bl.push({ix,iz,bx,bz,d});
  }
  bl.sort((a,b)=>b.d-a.d);

  bl.forEach(b=>{
    const h1=hash(b.ix,b.iz),h2=hash(b.ix+19,b.iz-23),fg=Math.max(.12,1-b.d/(VR*BS)),rh=BS/2,sw=64,sh=1.2;
    poly([[b.bx-rh,0,b.bz-rh],[b.bx+rh,0,b.bz-rh],[b.bx+rh,0,b.bz+rh],[b.bx-rh,0,b.bz+rh]],'#787463','rgba(90,85,70,.25)');
    poly([[b.bx-sw,sh,b.bz-sw],[b.bx+sw,sh,b.bz-sw],[b.bx+sw,sh,b.bz+sw],[b.bx-sw,sh,b.bz+sw]],'#a39882','#5c5343');
    drawTower(b,h1,h2,fg);
    if(fg>.38)drawStreetProps(b.bx,b.bz,sw,sh,h1);
    if(h2>.46&&fg>.28){
      const by=46,xA=b.bx+36,xB=b.bx+BS-36,mid=(xA+xB)/2;
      poly([[xA,by-12,b.bz-7],[mid,by,b.bz-7],[mid,by+7,b.bz-7],[xA,by+7,b.bz-7]],'#857a65','#474033');
      poly([[mid,by,b.bz-7],[xB,by-12,b.bz-7],[xB,by+7,b.bz-7],[mid,by+7,b.bz-7]],'#857a65','#474033');
      poly([[xA,by+7,b.bz-7],[xB,by+7,b.bz-7],[xB,by+7,b.bz+7],[xA,by+7,b.bz+7]],'#a39780','#d4af37');
    }
  });

  npcs.forEach(n=>{
    if(n.ax===0)n.z+=n.sp*n.dir;else n.x+=n.sp*n.dir;
    if(Math.abs(n.x-cam.x)>360)n.x=cam.x-Math.sign(n.x-cam.x)*330;
    if(Math.abs(n.z-cam.z)>360)n.z=cam.z-Math.sign(n.z-cam.z)*330;
  });
  [...npcs].sort((a,b)=>Math.hypot(b.x-cam.x,b.z-cam.z)-Math.hypot(a.x-cam.x,a.z-cam.z)).forEach(drawHuman);

  ships.forEach(s=>{s.z+=s.sp*s.dir;if(Math.abs(s.z-cam.z)>780)s.z=cam.z-Math.sign(s.z-cam.z)*730});
  [...ships].sort((a,b)=>Math.hypot(b.x-cam.x,b.z-cam.z)-Math.hypot(a.x-cam.x,a.z-cam.z)).forEach(drawShip);

  birds.forEach(b=>{
    b.x+=Math.cos(t+b.ph)*b.sp;b.z+=Math.sin(t+b.ph)*b.sp;
    const w=Math.sin(t*10+b.ph)*1.2,p1=proj(b.x-1.5,b.y+w,b.z),p2=proj(b.x,b.y,b.z),p3=proj(b.x+1.5,b.y+w,b.z);
    if(p1&&p2&&p3){ctx.strokeStyle='#f5f2eb';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(p1.x,p1.y);ctx.lineTo(p2.x,p2.y);ctx.lineTo(p3.x,p3.y);ctx.stroke()}
  });
  requestAnimationFrame(loop);
}
loop();
