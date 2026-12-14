function drawShip(s){
  const L=38*s.sc,R=11*s.sc,by=s.y+Math.sin(t*1.5+s.x)*.9;
  poly([[s.x-R,by+R,s.z-L],[s.x+R,by+R,s.z-L],[s.x+R*1.2,by+R,s.z],[s.x+R,by+R,s.z+L],[s.x-R,by+R,s.z+L],[s.x-R*1.2,by+R,s.z]],'#9aa198','#5c635a');
  poly([[s.x-R*.9,by+R*1.6,s.z-L*.8],[s.x+R*.9,by+R*1.6,s.z-L*.8],[s.x+R*.9,by+R*1.6,s.z+L*.8],[s.x-R*.9,by+R*1.6,s.z+L*.8]],'#b8bfb6','#7a8278');
  poly([[s.x-R*.5,by+R*.3,s.z+L],[s.x+R*.5,by+R*.3,s.z+L],[s.x,by+R,s.z+L*1.22]],'#d4af37','#6e5514');
  const gw=R*.55,gl=L*.72,gy=by-R*.45;
  poly([[s.x-gw,gy-R*.4,s.z-gl],[s.x+gw,gy-R*.4,s.z-gl],[s.x+gw*1.2,gy+R*.25,s.z-gl],[s.x-gw*1.2,gy+R*.25,s.z-gl]],'#4a2e1b','#d4af37');
  poly([[s.x+gw,gy-R*.4,s.z-gl],[s.x+gw,gy-R*.4,s.z+gl],[s.x+gw*1.2,gy+R*.25,s.z+gl],[s.x+gw*1.2,gy+R*.25,s.z-gl]],'#5c3a21','#d4af37');
  poly([[s.x-gw,gy-R*.4,s.z-gl],[s.x-gw,gy-R*.4,s.z+gl],[s.x-gw*1.2,gy+R*.25,s.z+gl],[s.x-gw*1.2,gy+R*.25,s.z-gl]],'#3d2514','#d4af37');
  poly([[s.x-gw*1.2,gy+R*.25,s.z+gl],[s.x+gw*1.2,gy+R*.25,s.z+gl],[s.x,gy+R*.45,s.z+gl*1.25]],'#d4af37','#4a2e1b');
}

function loop(){
  t+=.03;
  const sp=keys.ShiftLeft?3.2:1.0,fx=-Math.sin(cam.yaw),fz=Math.cos(cam.yaw),rx=Math.cos(cam.yaw),rz=Math.sin(cam.yaw);
  if(keys.KeyW||keys.ArrowUp){cam.x+=fx*sp;cam.z+=fz*sp}
  if(keys.KeyS||keys.ArrowDown){cam.x-=fx*sp;cam.z-=fz*sp}
  if(keys.KeyA||keys.ArrowLeft){cam.x-=rx*sp;cam.z-=rz*sp}
  if(keys.KeyD||keys.ArrowRight){cam.x+=rx*sp;cam.z+=rz*sp}
  if(keys.Space)cam.y+=sp*.9;
  if(keys.KeyC)cam.y=Math.max(6.2,cam.y-sp*.9);

  const sky=ctx.createLinearGradient(0,0,0,H);
  sky.addColorStop(0,'#d4d0c1');sky.addColorStop(.55,'#e6e0cc');sky.addColorStop(1,'#969984');
  ctx.fillStyle=sky;ctx.fillRect(0,0,W,H);

  const cx=Math.floor(cam.x/BS),cz=Math.floor(cam.z/BS),bl=[];
  for(let ix=cx-VR;ix<=cx+VR;ix++)for(let iz=cz-VR;iz<=cz+VR;iz++){
    const bx=ix*BS+BS/2,bz=iz*BS+BS/2,d=Math.hypot(bx-cam.x,bz-cam.z);
    if(d<VR*BS)bl.push({ix,iz,bx,bz,d});
  }
  bl.sort((a,b)=>b.d-a.d);

  bl.forEach(b=>{
    const h1=hash(b.ix,b.iz),h2=hash(b.ix+19,b.iz-23),fg=Math.max(.12,1-b.d/(VR*BS)),rh=BS/2,sw=62,sh=1.2;
    poly([[b.bx-rh,0,b.bz-rh],[b.bx+rh,0,b.bz-rh],[b.bx+rh,0,b.bz+rh],[b.bx-rh,0,b.bz+rh]],'#787463','rgba(90,85,70,.25)');
    poly([[b.bx-sw,sh,b.bz-sw],[b.bx+sw,sh,b.bz-sw],[b.bx+sw,sh,b.bz+sw],[b.bx-sw,sh,b.bz+sw]],'#a39882','#5c5343');
    drawTower(b,h1,h2,fg);
    if(h2>.48&&fg>.3){
      const by=44,bx2=b.bx+BS-45;
      poly([[b.bx+35,by,b.bz-7],[bx2,by,b.bz-7],[bx2,by+6,b.bz-7],[b.bx+35,by+6,b.bz-7]],'#857a65','#474033');
      poly([[b.bx+35,by,b.bz+7],[bx2,by,b.bz+7],[bx2,by+6,b.bz+7],[b.bx+35,by+6,b.bz+7]],'#857a65','#474033');
      poly([[b.bx+35,by+6,b.bz-7],[bx2,by+6,b.bz-7],[bx2,by+6,b.bz+7],[b.bx+35,by+6,b.bz+7]],'#a39780','#5c5343');
    }
    if(fg>.4)poly([[b.bx-sw+3,sh,b.bz-25],[b.bx-sw+9,sh,b.bz-25],[b.bx-sw+9,sh+3,b.bz+25],[b.bx-sw+3,sh+3,b.bz+25]],'#4e6338','#324022');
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
