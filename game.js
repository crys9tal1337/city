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
