const c=document.getElementById('c'),ctx=c.getContext('2d');let W,H;
const rs=()=>{W=c.width=innerWidth;H=c.height=innerHeight};addEventListener('resize',rs);rs();
const cam={x:28,y:7.5,z:-15,yaw:.25,pitch:.04},keys={};let drag=false,t=0;
addEventListener('keydown',e=>keys[e.code]=1);addEventListener('keyup',e=>keys[e.code]=0);
addEventListener('mousedown',()=>drag=1);addEventListener('mouseup',()=>drag=0);
addEventListener('mousemove',e=>{if(drag){cam.yaw-=e.movementX*.003;cam.pitch=Math.max(-1.2,Math.min(1.2,cam.pitch+e.movementY*.003))}});
const hash=(x,z)=>{let n=Math.sin(x*127.1+z*311.7)*43758.54;return n-Math.floor(n)},BS=185,VR=5;
function proj(x,y,z){
  let dx=x-cam.x,dy=y-cam.y,dz=z-cam.z,cy=Math.cos(cam.yaw),sy=Math.sin(cam.yaw);
  let x1=dx*cy-dz*sy,z1=dz*cy+dx*sy,cp=Math.cos(cam.pitch),sp=Math.sin(cam.pitch);
  let y2=dy*cp-z1*sp,z2=z1*cp+dy*sp;if(z2<=1.5)return null;
  let f=H*.85;return{x:W/2+(x1*f)/z2,y:H/2-(y2*f)/z2};
}
function poly(pts,fl,st){
  const p=pts.map(pt=>proj(pt[0],pt[1],pt[2]));if(p.some(pt=>!pt))return;
  ctx.beginPath();ctx.moveTo(p[0].x,p[0].y);for(let i=1;i<p.length;i++)ctx.lineTo(p[i].x,p[i].y);ctx.closePath();
  if(fl){ctx.fillStyle=fl;ctx.fill()}if(st){ctx.strokeStyle=st;ctx.lineWidth=1;ctx.stroke()}
}
function limb(a,b,col,w){
  const p1=proj(a[0],a[1],a[2]),p2=proj(b[0],b[1],b[2]);
  if(p1&&p2){ctx.strokeStyle=col;ctx.lineWidth=w;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(p1.x,p1.y);ctx.lineTo(p2.x,p2.y);ctx.stroke()}
}
const npcs=Array.from({length:60},(_,i)=>{
  const ax=i%2,sd=i%4<2?1:-1,ln=sd*(28+Math.random()*9);
  return{x:ax===0?ln:(Math.random()-.5)*600,z:ax===1?ln:(Math.random()-.5)*600,ax,dir:Math.random()>.5?1:-1,sp:.22+Math.random()*.15,tp:i%4,ph:Math.random()*6.28};
});
const ships=Array.from({length:7},(_,i)=>({x:-110+i*160,y:75+(i%3)*32,z:90+i*130,sp:.3+Math.random()*.2,dir:i%2===0?1:-1,sc:i===0?1.35:.9}));
const birds=Array.from({length:35},()=>({x:(Math.random()-.5)*380,y:28+Math.random()*80,z:(Math.random()-.5)*380,sp:.6+Math.random()*.4,ph:Math.random()*6.28}));
function drawHuman(n){
  const d=Math.hypot(n.x-cam.x,n.z-cam.z);if(d>200)return;
  const sc=Math.max(1.5,380/Math.max(10,d)),wk=Math.sin(t*5.5+n.ph),sw=wk*.8,arm=-wk*.7;
  const dx=n.ax===1?n.dir:0,dz=n.ax===0?n.dir:0,px=-dz,pz=dx,y0=1.2,rb=['#b83b2b','#2b3a4a','#5c4632','#3d2b47'][n.tp],sk='#e0b896';
  [-.24,.24].forEach((s,i)=>{
    const sg=i===0?sw:-sw,hx=n.x+px*s,hz=n.z+pz*s;
    limb([hx,y0+2.5,hz],[hx+dx*sg*.4,y0+1.3,hz+dz*sg*.4],'#241e19',sc*.85);
    limb([hx+dx*sg*.4,y0+1.3,hz+dz*sg*.4],[hx+dx*sg*.9,y0+.1,hz+dz*sg*.9],'#241e19',sc*.75);
  });
  poly([[n.x-px*.55-dx*.2,y0+2.3,n.z-pz*.55-dz*.2],[n.x+px*.55-dx*.2,y0+2.3,n.z+pz*.55-dz*.2],[n.x+px*.45+dx*.15,y0+4.5,n.z+pz*.45+dz*.15],[n.x-px*.45+dx*.15,y0+4.5,n.z-pz*.45+dz*.15]],rb,'#261b12');
  if(n.tp===0||n.tp===3)poly([[n.x-px*.45,y0+4.4,n.z-pz*.45],[n.x+px*.45,y0+4.4,n.z+pz*.45],[n.x+px*.65-dx*(.6+Math.abs(wk)*.3),y0+.8,n.z+pz*.65-dz*(.6+Math.abs(wk)*.3)],[n.x-px*.65-dx*(.6+Math.abs(wk)*.3),y0+.8,n.z-pz*.65-dz*(.6+Math.abs(wk)*.3)]],rb,'#1f140d');
  [-.55,.55].forEach((s,i)=>{
    const sg=i===0?arm:-arm,sx=n.x+px*s,sz=n.z+pz*s;
    limb([sx,y0+4.3,sz],[sx+dx*sg*.35,y0+3.3,sz+dz*sg*.35],rb,sc*.65);
    limb([sx+dx*sg*.35,y0+3.3,sz+dz*sg*.35],[sx+dx*sg*.75,y0+2.4,sz+dz*sg*.75],sk,sc*.5);
  });
  limb([n.x,y0+4.5,n.z],[n.x,y0+4.85,n.z],sk,sc*.6);
  const hp=proj(n.x,y0+5.25,n.z);
  if(hp){
    ctx.fillStyle=sk;ctx.beginPath();ctx.arc(hp.x,hp.y,sc*.85,0,6.28);ctx.fill();
    if(n.tp===0){ctx.fillStyle='#8a271b';ctx.beginPath();ctx.arc(hp.x,hp.y-sc*.1,sc*.95,3.14,6.28);ctx.fill()}
    else if(n.tp===1){ctx.fillStyle='#1f1b18';ctx.fillRect(hp.x-sc*.9,hp.y-sc*1.5,sc*1.8,sc*.8);ctx.fillRect(hp.x-sc*1.3,hp.y-sc*.75,sc*2.6,sc*.2)}
    else{ctx.fillStyle='#3b2718';ctx.beginPath();ctx.arc(hp.x,hp.y-sc*.15,sc*.9,3.14,6.28);ctx.fill()}
  }
}
function drawTower(b,h1,h2,fg){
  const sh=1.2,tp=Math.floor(h1*4),cw=['#857a66','#786e5c','#8f8470','#6e6554'][tp];
  const bw=52+h2*34,bd=52+hash(b.iz,b.ix)*34,H1=55+h1*95,x1=b.bx-bw/2,x2=b.bx+bw/2,z1=b.bz-bd/2,z2=b.bz+bd/2;
  if(cam.z<z1)poly([[x1,sh,z1],[x2,sh,z1],[x2,H1,z1],[x1,H1,z1]],cw,'#4a4235');
  if(cam.z>z2)poly([[x1,sh,z2],[x2,sh,z2],[x2,H1,z2],[x1,H1,z2]],cw,'#4a4235');
  if(cam.x<x1)poly([[x1,sh,z1],[x1,sh,z2],[x1,H1,z2],[x1,H1,z1]],'#948974','#4a4235');
  if(cam.x>x2)poly([[x2,sh,z1],[x2,sh,z2],[x2,H1,z2],[x2,H1,z1]],'#6b6150','#4a4235');
  poly([[x1,H1,z1],[x2,H1,z1],[x2,H1,z2],[x1,H1,z2]],'#a39782','#5c5242');
  if(tp===0){
    const r=Math.min(bw,bd)*.32,H2=H1+48,pts=new Array();
    for(let i=0;i<8;i++){let a=i*Math.PI/4;pts.push([b.bx+Math.cos(a)*r,b.bz+Math.sin(a)*r])}
    for(let i=0;i<8;i++){let p1=pts[i],p2=pts[(i+1)%8];poly([[p1[0],H1,p1[1]],[p2[0],H1,p2[1]],[p2[0],H2,p2[1]],[p1[0],H2,p1[1]]],cw,'#4a4235');poly([[p1[0],H2,p1[1]],[p2[0],H2,p2[1]],[b.bx,H2+26,b.bz]],'#c9a236','#6e5514')}
  }else if(tp===1){
    const w2=bw*.45,d2=bd*.45,H2=H1+65,bx1=b.bx-w2/2,bx2=b.bx+w2/2,bz1=b.bz-d2/2,bz2=b.bz+d2/2;
    poly([[bx1,H1,bz1],[bx2,H1,bz1],[bx2,H2,bz1],[bx1,H2,bz1]],cw,'#4a4235');poly([[bx1,H1,bz2],[bx2,H1,bz2],[bx2,H2,bz2],[bx1,H2,bz2]],cw,'#4a4235');
    poly([[bx1,H1,bz1],[bx1,H1,bz2],[bx1,H2,bz2],[bx1,H2,bz1]],'#948974','#4a4235');poly([[bx2,H1,bz1],[bx2,H1,bz2],[bx2,H2,bz2],[bx2,H2,bz1]],'#6b6150','#4a4235');
    [[bx1,bz1],[bx2,bz1],[bx2,bz2],[bx1,bz2]].forEach((p,i,a)=>{let np=a[(i+1)%4];poly([[p[0],H2,p[1]],[np[0],H2,np[1]],[b.bx,H2+45,b.bz]],'#495247','#d4af37')});
  }else if(tp===2){
    const rh=26;
    poly([[x1,H1,z1],[x2,H1,z1],[b.bx,H1+rh,b.bz]],'#556658','#38453a');poly([[x1,H1,z2],[x2,H1,z2],[b.bx,H1+rh,b.bz]],'#48574b','#38453a');
    poly([[x1,H1,z1],[x1,H1,z2],[b.bx,H1+rh,b.bz]],'#627565','#38453a');poly([[x2,H1,z1],[x2,H1,z2],[b.bx,H1+rh,b.bz]],'#3d4a40','#38453a');
  }else{
    const tw=bw*.34,H2=H1+55;
    [-1,1].forEach(s=>{
      let tx=b.bx+s*(bw*.28),tx1=tx-tw/2,tx2=tx+tw/2;
      poly([[tx1,H1,z1+8],[tx2,H1,z1+8],[tx2,H2,z1+8],[tx1,H2,z1+8]],cw,'#4a4235');poly([[tx1,H1,z2-8],[tx2,H1,z2-8],[tx2,H2,z2-8],[tx1,H2,z2-8]],cw,'#4a4235');
      poly([[tx1,H1,z1+8],[tx1,H1,z2-8],[tx1,H2,z2-8],[tx1,H2,z1+8]],'#948974','#4a4235');poly([[tx2,H1,z1+8],[tx2,H1,z2-8],[tx2,H2,z2-8],[tx2,H2,z1+8]],'#6b6150','#4a4235');
      poly([[tx1,H2,z1+8],[tx2,H2,z1+8],[tx,H2+20,b.bz]],'#d4af37','#6e5514');
    });
  }
  if(fg>.38)for(let wy=14;wy<H1-14;wy+=22){
    if(cam.x<x1)poly([[x1-.2,wy,z1+12],[x1-.2,wy,z2-12],[x1-.2,wy+9,z2-12],[x1-.2,wy+9,z1+12]],'#3a3126','#d4af37');
    if(cam.x>x2)poly([[x2+.2,wy,z1+12],[x2+.2,wy,z2-12],[x2+.2,wy+9,z2-12],[x2+.2,wy+9,z1+12]],'#3a3126','#d4af37');
    if(cam.z<z1)poly([[x1+12,wy,z1-.2],[x2-12,wy,z1-.2],[x2-12,wy+9,z1-.2],[x1+12,wy+9,z1-.2]],'#3a3126','#d4af37');
    if(cam.z>z2)poly([[x1+12,wy,z2+.2],[x2-12,wy,z2+.2],[x2-12,wy+9,z2+.2],[x1+12,wy+9,z2+.2]],'#3a3126','#d4af37');
  }
}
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
  t+=.03;const sp=keys.ShiftLeft?3.2:1.0,fx=-Math.sin(cam.yaw),fz=Math.cos(cam.yaw),rx=Math.cos(cam.yaw),rz=Math.sin(cam.yaw);
  if(keys.KeyW||keys.ArrowUp){cam.x+=fx*sp;cam.z+=fz*sp}if(keys.KeyS||keys.ArrowDown){cam.x-=fx*sp;cam.z-=fz*sp}
  if(keys.KeyA||keys.ArrowLeft){cam.x-=rx*sp;cam.z-=rz*sp}if(keys.KeyD||keys.ArrowRight){cam.x+=rx*sp;cam.z+=rz*sp}
  if(keys.Space)cam.y+=sp*.9;if(keys.KeyC)cam.y=Math.max(6.2,cam.y-sp*.9);
  const sky=ctx.createLinearGradient(0,0,0,H);sky.addColorStop(0,'#d4d0c1');sky.addColorStop(.55,'#e6e0cc');sky.addColorStop(1,'#969984');
  ctx.fillStyle=sky;ctx.fillRect(0,0,W,H);
  const cx=Math.floor(cam.x/BS),cz=Math.floor(cam.z/BS),bl=new Array();
  for(let ix=cx-VR;ix<=cx+VR;ix++)for(let iz=cz-VR;iz<=cz+VR;iz++){
    const bx=ix*BS+BS/2,bz=iz*BS+BS/2,d=Math.hypot(bx-cam.x,bz-cam.z);if(d<VR*BS)bl.push({ix,iz,bx,bz,d});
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
