/* Motifs génératifs, dessinés localement. Aucune photo ni donnée biométrique. */
(()=>{
const pi=Math.PI, {sin,cos,exp,pow,abs}=Math;
const random=seed=>()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
function circle(c,x,y,r,col){
 c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,2*pi);c.fill();
}
function stroke(c,x,y,u,v,col,w=1){
 c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke();
}
function grad(g,colors){colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g;}
function landscape() {
 const canvas=document.getElementById('relief'), c=canvas.getContext('2d');
 c.scale(2,2);
 const rng=random(33), blue='#244be8', W=800,H=536;
 const sx=384,sy=109;
 for(let x=87;x<795;x+=75)for(let y=53;y<512;y+=73){
  if(abs(sx-x)<120 && abs(sy-y)<75)continue;
  stroke(c,x-3.1,y,x+3.1,y,'#2d54b439',.8);stroke(c,x,y-3.1,x,y+3.1,'#2d54b439',.8);
 }
 const bump=(x,y,w,h)=>exp(-x*x/w/w-y*y/h/h);
 function height(x,z){
  const u=x+8*sin(z*9+x*.014),v=z+.025*cos(.026*x);
  const a=200*bump(u-518,v-.345,118,.218)+102*bump(u-261,v-.33,102,.16)
    +142*bump(u-739,v-.545,122,.24)+103*bump(u-368,v-.674,116,.19)+45*bump(u-74,v-.5,125,.19);
  const h=a+17*sin(u*.023+3*v)+9*sin(u*.031-15*v)+5*cos(u*.048+v*16);
  return 243+246*z-h;
 }
 // L’œil reprend le dessin du monogramme et la texture de l’iris du troisième projet.
 const ink='#102757';
 c.save();c.translate(sx,sy);
 function outline(){
  c.beginPath();c.moveTo(-111,0);
  c.bezierCurveTo(-40,-83,40,-83,111,0);
  c.bezierCurveTo(40,83,-40,83,-111,0);c.closePath();
 }
 // Petits repères de visée dans le prolongement de la grille.
 for(let i=0;i<4;i++){
  c.beginPath();c.moveTo(-83,-52);c.lineTo(-104,-52);c.lineTo(-104,-34);
  c.strokeStyle='#284ee999';c.lineWidth=1.6;c.stroke();
  c.scale(-1,1);if(i%2===1)c.scale(1,-1);
 }
 outline();c.fillStyle='#feffff';c.fill();
 c.lineWidth=3.7;c.lineJoin='round';c.strokeStyle=ink;c.stroke();
 c.save();c.clip();
 const gradient=grad(c.createRadialGradient(0,0,18,0,0,62),['#ffb25d','#ff8453','#ff754b','#ed512f','#812e3e']);
 circle(c,0,0,61.4,gradient);
 for(let i=0;i<770;i++){
  const a=2*pi*rng(),s=sin(a),t=cos(a),r=20+rng()*15,u=48+rng()*14,w=sin(a*25)*1.5;
  stroke(c,r*t,r*s,u*t+w*s,u*s-w*t,rng()<.56?'#ffde8277':'#9e302338',.25+rng()*.93);
 }
 for(let i=0;i<970;i++){
  const a=2*pi*rng(),r=23+37*rng();
  circle(c,r*cos(a),r*sin(a),rng()*.64,'#ffd99188');
 }
 circle(c,0,0,27,ink);
 circle(c,10,-10,7.2,'#fff');circle(c,1,-17,2.4,'#fff');
 c.restore();outline();c.lineWidth=3.6;c.strokeStyle=ink;c.stroke();
 c.restore();
 const clip=new Float32Array(400).fill(1000);
 // Hidden-surface removal, from the front row towards the horizon.
 for(let j=112;j>=0;j--){
  const z=j/112;
  c.beginPath();
  const slope=Math.min(1,(1-z)*5.8)*Math.min(1,(z+.04)*5);
  for(let i=0;i<246;i++){
   let x=i*3.48-19+z*28+5*sin(z*8+i*.038);
   const id=Math.round(x/2);
   if(x<0||x>=W)continue;
   const y=height(x,z);
   if(y>clip[id]+2.0)continue;
   for(let s=Math.max(0,id-1);s<=id+1&&s<400;s++)clip[s]=Math.min(clip[s],y);
   const angle=(height(x+1.5,z)-height(x-1.5,z))/3;
   const light=Math.min(1,Math.max(0,.52+angle*.37+.1*sin(i/20+z*3)));
   const rad=(.58+light*.83+z*.32)*Math.min(1,.15+slope)*(1+.12*(rng()-.5));
   if(rad>.1){c.moveTo(x+rad,y);c.arc(x,y,rad,0,pi*2);}
  }
  c.fillStyle='rgba(29,67,228,'+(.32+.68*slope)+')'; c.fill();
 }
 // Quiet cartographic guides, anchored to the elevation field.
 for(const [x,z,len] of [[250,.35,56],[545,.35,68],[733,.535,47]]){
  const y=height(x,z);
  c.setLineDash([3,3]);stroke(c,x,y,x,y-len,'#3459dcaa',1.1);c.setLineDash([]);
  circle(c,x,y,6,'#ffffff');circle(c,x,y,3.8,blue);
  circle(c,x,y-len,3.8,'#fafbff');c.strokeStyle=blue;c.lineWidth=1.4;c.stroke();
 }
 c.globalCompositeOperation="destination-in";
 c.fillStyle=grad(c.createLinearGradient(0,0,210,0),['#0000','#0002','#000a','#000']);c.fillRect(0,0,W,H);
 c.fillStyle=grad(c.createLinearGradient(0,398,0,520),['#000','#000d','#0005','#0000']);c.fillRect(0,0,W,H);
 c.globalCompositeOperation="source-over";
}
function iris(){
 // Procedural engraving of an eye, built from irregular concentric bands and radial paths.
 const c=document.querySelector('#iris-art').getContext('2d'),rng=random(891);
 c.fillStyle=grad(c.createLinearGradient(0,0,960,730),['#8accbf','#c4f0e2','#93d1c7']);c.fillRect(0,0,1040,650);
 c.translate(520,325);
 c.shadowColor='#16494780';c.shadowBlur=38;c.shadowOffsetY=22;
 circle(c,0,0,264,'#104844');c.shadowColor='transparent';
 const field=grad(c.createRadialGradient(0,0,82,0,0,264),['#031c29','#278276','#96b879','#44ae9e','#278f8d','#1b6172','#051e32']);
 circle(c,0,0,264,field);
 for(let i=0;i<5500;i++){
  const a=i/5500*2*pi,s=rng();
  const start=80+20*rng(),end=238+25*rng(),wave=sin(21*a)+.52*cos(59*a)+.42*sin(12*a);
  const side=8*sin(28*a)+4*cos(47*a)+rng()*8-4;
  const m=136+wave*13+rng()*12;
  c.save();c.rotate(a);
  c.beginPath();c.moveTo(start,0);
  c.bezierCurveTo(104,side*.4,m-8,side,m,side*.82);
  c.bezierCurveTo(m+8,side*.4,203,-side*.41,end,2.7*sin(a*22));
  c.strokeStyle=s<.42?'rgba(0,16,42,'+(.15+rng()*.52)+')':s<.7?'rgba(160,255,219,'+(.09+rng()*.39)+')':'rgba(5,69,76,'+(.13+rng()*.41)+')';
  c.lineWidth=.25+rng()*1.94;c.stroke();
  if(s<.6){
    stroke(c,m-5,side*.82,m+6,side*.56,rng()>.34?'#d8fdb09b':'#cc9d4fba',rng()*2.2);
  }
  c.restore();
 }
 for(let i=0;i<90;i++){
  const a=rng()*6.28,r=168+rng()*91;
  c.beginPath();c.arc(0,0,r,a,a+rng()*.59);c.strokeStyle='#02283447';c.lineWidth=rng()*2.4;c.stroke();
 }
 circle(c,0,0,96,grad(c.createRadialGradient(0,0,78,0,0,96),['#041422','#041522','#002130dd','#022b3200']));
 circle(c,0,0,80,grad(c.createLinearGradient(0,-80,0,80),['#172f3d','#020f1b','#021527']));
 circle(c,0,0,264,grad(c.createRadialGradient(-108,-118,5,-108,-118,225),['#eaffff51','#c6ffff1f','#fff0']));
 c.save();c.rotate(-.43);
 c.fillStyle='#ffffffbe';c.fillRect(-94,-129,60,30);c.fillRect(-26,-129,20,30);c.restore();
 for(let i=0;i<4;i++){
  stroke(c,295,210,295,268,'#0c514cbd',3);stroke(c,295,268,237,268,'#0c514cbd',3);c.scale(-1,1);
  if(i==1)c.scale(1,-1);
 }
}
landscape();
iris();
})();
