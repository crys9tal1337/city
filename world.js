function drawTower(b,h1,h2,fg){
  const sh=1.2,tp=Math.floor(h1*4),cw=['#857a66','#786e5c','#8f8470','#6e6554'][tp];
  const bw=54+h2*32,bd=54+hash(b.iz,b.ix)*32,H1=58+h1*95,x1=b.bx-bw/2,x2=b.bx+bw/2,z1=b.bz-bd/2,z2=b.bz+bd/2;

  if(cam.z<z1)poly([[x1,sh,z1],[x2,sh,z1],[x2,H1,z1],[x1,H1,z1]],cw,'#4a4235');
  if(cam.z>z2)poly([[x1,sh,z2],[x2,sh,z2],[x2,H1,z2],[x1,H1,z2]],cw,'#4a4235');
  if(cam.x<x1)poly([[x1,sh,z1],[x1,sh,z2],[x1,H1,z2],[x1,H1,z1]],'#948974','#4a4235');
  if(cam.x>x2)poly([[x2,sh,z1],[x2,sh,z2],[x2,H1,z2],[x2,H1,z1]],'#6b6150','#4a4235');
  // Золотой карниз по верхнему краю основного яруса
  poly([[x1-1,H1-2,z1-1],[x2+1,H1-2,z1-1],[x2+1,H1+1,z2+1],[x1-1,H1+1,z2+1]],'#a39782','#d4af37',1.4);

  if(tp===0){
    const r=Math.min(bw,bd)*.32,H2=H1+48,pts=[];
    for(let i=0;i<8;i++){let a=i*Math.PI/4;pts.push([b.bx+Math.cos(a)*r,b.bz+Math.sin(a)*r])}
    for(let i=0;i<8;i++){let p1=pts[i],p2=pts[(i+1)%8];poly([[p1[0],H1,p1[1]],[p2[0],H1,p2[1]],[p2[0],H2,p2[1]],[p1[0],H2,p1[1]]],cw,'#4a4235');poly([[p1[0],H2,p1[1]],[p2[0],H2,p2[1]],[b.bx,H2+28,b.bz]],'#c9a236','#6e5514')}
  }else if(tp===1){
    const w2=bw*.45,d2=bd*.45,H2=H1+65,bx1=b.bx-w2/2,bx2=b.bx+w2/2,bz1=b.bz-d2/2,bz2=b.bz+d2/2;
    poly([[bx1,H1,bz1],[bx2,H1,bz1],[bx2,H2,bz1],[bx1,H2,bz1]],cw,'#4a4235');poly([[bx1,H1,bz2],[bx2,H1,bz2],[bx2,H2,bz2],[bx1,H2,bz2]],cw,'#4a4235');
    poly([[bx1,H1,bz1],[bx1,H1,bz2],[bx1,H2,bz2],[bx1,H2,bz1]],'#948974','#4a4235');poly([[bx2,H1,bz1],[bx2,H1,bz2],[bx2,H2,bz2],[bx2,H2,bz1]],'#6b6150','#4a4235');
    [[bx1,bz1],[bx2,bz1],[bx2,bz2],[bx1,bz2]].forEach((p,i,a)=>{let np=a[(i+1)%4];poly([[p[0],H2,p[1]],[np[0],H2,np[1]],[b.bx,H2+48,b.bz]],'#495247','#d4af37')});
  }else if(tp===2){
    const rh=28;
    poly([[x1,H1,z1],[x2,H1,z1],[b.bx,H1+rh,b.bz]],'#556658','#38453a');poly([[x1,H1,z2],[x2,H1,z2],[b.bx,H1+rh,b.bz]],'#48574b','#38453a');
    poly([[x1,H1,z1],[x1,H1,z2],[b.bx,H1+rh,b.bz]],'#627565','#38453a');poly([[x2,H1,z1],[x2,H1,z2],[b.bx,H1+rh,b.bz]],'#3d4a40','#38453a');
  }else{
    const tw=bw*.34,H2=H1+55;
    [-1,1].forEach(s=>{
      let tx=b.bx+s*(bw*.28),tx1=tx-tw/2,tx2=tx+tw/2;
      poly([[tx1,H1,z1+8],[tx2,H1,z1+8],[tx2,H2,z1+8],[tx1,H2,z1+8]],cw,'#4a4235');poly([[tx1,H1,z2-8],[tx2,H1,z2-8],[tx2,H2,z2-8],[tx1,H2,z2-8]],cw,'#4a4235');
      poly([[tx1,H1,z1+8],[tx1,H1,z2-8],[tx1,H2,z2-8],[tx1,H2,z1+8]],'#948974','#4a4235');poly([[tx2,H1,z1+8],[tx2,H1,z2-8],[tx2,H2,z2-8],[tx2,H2,z1+8]],'#6b6150','#4a4235');
      poly([[tx1,H2,z1+8],[tx2,H2,z1+8],[tx,H2+22,b.bz]],'#d4af37','#6e5514');
    });
  }
  // Теплый свет в высоких стрельчатых окнах
  if(fg>.35)for(let wy=15;wy<H1-15;wy+=22){
    const winCol=hash(wy,b.ix)>.3?'#d9a54c':'#2e271f';
    if(cam.x<x1)poly([[x1-.2,wy,z1+12],[x1-.2,wy,z2-12],[x1-.2,wy+10,z2-12],[x1-.2,wy+10,z1+12]],winCol,'#5c4928');
    if(cam.x>x2)poly([[x2+.2,wy,z1+12],[x2+.2,wy,z2-12],[x2+.2,wy+10,z2-12],[x2+.2,wy+10,z1+12]],winCol,'#5c4928');
    if(cam.z<z1)poly([[x1+12,wy,z1-.2],[x2-12,wy,z1-.2],[x2-12,wy+10,z1-.2],[x1+12,wy+10,z1-.2]],winCol,'#5c4928');
    if(cam.z>z2)poly([[x1+12,wy,z2+.2],[x2-12,wy,z2+.2],[x2-12,wy+10,z2+.2],[x1+12,wy+10,z2+.2]],winCol,'#5c4928');
  }
}

function loop(){
  t+=.03;
  const moving=keys.KeyW||keys.ArrowUp||keys.KeyS||keys.ArrowDown||keys.KeyA||keys.ArrowLeft||keys.KeyD||keys.ArrowRight;
  const sp=keys.ShiftLeft?1.8:0.85;
  const fx=-Math.sin(cam.yaw),fz=Math.cos(cam.yaw),rx=Math.cos(cam.yaw),rz=Math.sin(cam.yaw);

  if(keys.KeyW||keys.ArrowUp){cam.x+=fx*sp;cam.z+=fz*sp}
  if(keys.KeyS||keys.ArrowDown){cam.x-=fx*sp;cam.z-=fz*sp}
  if(keys.KeyA||keys.ArrowLeft){cam.x-=rx*sp;cam.z-=rz*sp}
  if(keys.KeyD||keys.ArrowRight){cam.x+=rx*sp;cam.z+=rz*sp}

  // Прыжок и гравитация
  if(keys.Space&&cam.grounded){cam.vy=0.85;cam.grounded=false}
  cam.y+=cam.vy;
  if(cam.y>6.5){cam.vy-=0.045}
  else{cam.y=6.5;cam.vy=0;cam.grounded=true}

  // Плавное покачивание головы при ходьбе и беге
  if(moving&&cam.grounded){
    cam.bob+=keys.ShiftLeft?0.24:0.15;
    cam.y=6.5+Math.sin(cam.bob)*(keys.ShiftLeft?0.28:0.15);
  }


  // Объемные дрейфующие облака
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
    // Дуговые арочные мосты между зданиями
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
