const c=document.getElementById('c'),ctx=c.getContext('2d');let W,H;
const rs=()=>{W=c.width=innerWidth;H=c.height=innerHeight};addEventListener('resize',rs);rs();
const cam={x:28,y:6.5,z:-20,yaw:.25,pitch:.02,vy:0,grounded:true,bob:0},keys={};let t=0;

addEventListener('keydown',e=>keys[e.code]=1);
addEventListener('keyup',e=>keys[e.code]=0);
c.addEventListener('click',()=>c.requestPointerLock());
document.addEventListener('pointerlockchange',()=>{
  const locked=document.pointerLockElement===c;
  const h=document.getElementById('hint');
  if(h)h.style.display=locked?'none':'block';
});
addEventListener('mousemove',e=>{
  if(document.pointerLockElement===c){
    cam.yaw-=e.movementX*.0025;
    cam.pitch=Math.max(-1.25,Math.min(1.25,cam.pitch+e.movementY*.0025));
  }
});
const hash=(x,z)=>{let n=Math.sin(x*127.1+z*311.7)*43758.54;return n-Math.floor(n)},BS=190,VR=5;

function proj(x,y,z){
  let dx=x-cam.x,dy=y-cam.y,dz=z-cam.z,cy=Math.cos(cam.yaw),sy=Math.sin(cam.yaw);
  let x1=dx*cy-dz*sy,z1=dz*cy+dx*sy,cp=Math.cos(cam.pitch),sp=Math.sin(cam.pitch);
  let y2=dy*cp-z1*sp,z2=z1*cp+dy*sp;if(z2<=1.5)return null;
  let f=H*.85;return{x:W/2+(x1*f)/z2,y:H/2-(y2*f)/z2,z:z2};
}
function poly(pts,fl,st,lw=1){
  const p=pts.map(pt=>proj(pt[0],pt[1],pt[2]));if(p.some(pt=>!pt))return;
  ctx.beginPath();ctx.moveTo(p[0].x,p[0].y);for(let i=1;i<p.length;i++)ctx.lineTo(p[i].x,p[i].y);ctx.closePath();
  if(fl){ctx.fillStyle=fl;ctx.fill()}if(st){ctx.strokeStyle=st;ctx.lineWidth=lw;ctx.stroke()}
}
function limb(a,b,col,w){
  const p1=proj(a[0],a[1],a[2]),p2=proj(b[0],b[1],b[2]);
  if(p1&&p2){ctx.strokeStyle=col;ctx.lineWidth=w;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(p1.x,p1.y);ctx.lineTo(p2.x,p2.y);ctx.stroke()}
}
const clouds=Array.from({length:28},()=>({x:(Math.random()-.5)*1400,y:95+Math.random()*95,z:(Math.random()-.5)*1400,r:45+Math.random()*65,sp:.15+Math.random()*.15}));

function drawStreetProps(bx,bz,sw,sh,h1){
  // Викторианские фонари со светящимися плафонами
  [[bx-sw+2,bz-sw+2],[bx+sw-2,bz+sw-2],[bx-sw+2,bz+sw-2],[bx+sw-2,bz-sw+2]].forEach(([lx,lz])=>{
    const p1=proj(lx,sh,lz),p2=proj(lx,13,lz);
    if(p1&&p2){
      ctx.strokeStyle='#2e2822';ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(p1.x,p1.y);ctx.lineTo(p2.x,p2.y);ctx.stroke();
      ctx.fillStyle='rgba(255,215,110,.35)';ctx.beginPath();ctx.arc(p2.x,p2.y,7,0,6.28);ctx.fill();
      ctx.fillStyle='#ffe680';ctx.beginPath();ctx.arc(p2.x,p2.y,3,0,6.28);ctx.fill();
    }
  });
  // Деревья в каменных кадках на террасах
  [[bx-sw+6,bz-18],[bx-sw+6,bz+18]].forEach(([tx,tz])=>{
    poly([[tx-1.5,sh,tz-1.5],[tx+1.5,sh,tz-1.5],[tx+1.5,sh+2,tz+1.5],[tx-1.5,sh+2,tz+1.5]],'#7a705d','#474033');
    limb([tx,sh+2,tz],[tx,sh+7,tz],'#4a3525',3);
    const tp=proj(tx,sh+9,tz);
    if(tp){
      const r=Math.max(4,240/tp.z);
      ctx.fillStyle='#3d522c';ctx.beginPath();ctx.arc(tp.x,tp.y,r,0,6.28);ctx.fill();
      ctx.fillStyle='#587340';ctx.beginPath();ctx.arc(tp.x-r*.25,tp.y-r*.25,r*.7,0,6.28);ctx.fill();
    }
  });
  // Торговая палатка с полосатым навесом
  if(h1>.45){
    const mx=bx+sw-8,mz=bz-12;
    poly([[mx-4,sh,mz-6],[mx+4,sh,mz-6],[mx+4,sh+4.5,mz-6],[mx-4,sh+4.5,mz-6]],'#5c3d24','#362212');
    poly([[mx-5,sh+7.5,mz-7],[mx+5,sh+7.5,mz-7],[mx+5,sh+6,mz+7],[mx-5,sh+6,mz+7]],'#b83b2b','#e8dec3');
  }
}
