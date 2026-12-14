function drawTower(b,h1,h2,fg){
  const sh=1.2,tp=Math.floor(h1*4),cw=['#857a66','#786e5c','#8f8470','#6e6554'][tp];
  const bw=54+h2*32,bd=54+hash(b.iz,b.ix)*32,H1=58+h1*95,x1=b.bx-bw/2,x2=b.bx+bw/2,z1=b.bz-bd/2,z2=b.bz+bd/2;

  if(cam.z<z1)poly([[x1,sh,z1],[x2,sh,z1],[x2,H1,z1],[x1,H1,z1]],cw,'#4a4235');
  if(cam.z>z2)poly([[x1,sh,z2],[x2,sh,z2],[x2,H1,z2],[x1,H1,z2]],cw,'#4a4235');
  if(cam.x<x1)poly([[x1,sh,z1],[x1,sh,z2],[x1,H1,z2],[x1,H1,z1]],'#948974','#4a4235');
  if(cam.x>x2)poly([[x2,sh,z1],[x2,sh,z2],[x2,H1,z2],[x2,H1,z1]],'#6b6150','#4a4235');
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
  if(fg>.35)for(let wy=15;wy<H1-15;wy+=22){
    const winCol=hash(wy,b.ix)>.3?'#d9a54c':'#2e271f';
    if(cam.x<x1)poly([[x1-.2,wy,z1+12],[x1-.2,wy,z2-12],[x1-.2,wy+10,z2-12],[x1-.2,wy+10,z1+12]],winCol,'#5c4928');
    if(cam.x>x2)poly([[x2+.2,wy,z1+12],[x2+.2,wy,z2-12],[x2+.2,wy+10,z2-12],[x2+.2,wy+10,z1+12]],winCol,'#5c4928');
    if(cam.z<z1)poly([[x1+12,wy,z1-.2],[x2-12,wy,z1-.2],[x2-12,wy+10,z1-.2],[x1+12,wy+10,z1-.2]],winCol,'#5c4928');
    if(cam.z>z2)poly([[x1+12,wy,z2+.2],[x2-12,wy,z2+.2],[x2-12,wy+10,z2+.2],[x1+12,wy+10,z2+.2]],winCol,'#5c4928');
  }
}
