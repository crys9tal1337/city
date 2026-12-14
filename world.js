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
