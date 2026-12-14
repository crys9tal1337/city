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

  const shP=proj(n.x,y0+.05,n.z);
  if(shP){ctx.fillStyle='rgba(30,25,18,.28)';ctx.beginPath();ctx.ellipse(shP.x,shP.y,sc*1.1,sc*.4,0,0,6.28);ctx.fill()}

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
