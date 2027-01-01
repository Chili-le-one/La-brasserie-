
/* ===== Intérieur des ateliers : machines et ouvriers en pixel-art ===== */
drawWorkers=function(w){for(const o of w.workers||[]){const n=o.path[0];let d=o.d??0;
 if(n){const dx=n[0]+.5-o.x,dy=n[1]+.5-o.y;d=o.d=Math.abs(dx)>Math.abs(dy)?(dx>0?0:2):(dy>0?1:3)}
 cart(o.carry?.item,ox+o.x*S,oy+o.y*S,d,0,bouge(o)?Math.floor(o.anim/1.6)%2:0)}};
const bld0=building;building=function(c,x,y){if(!room||!T[c.t].in)return bld0(c,x,y);
 const u=S/14,on=T[c.t].in.every(i=>c.q.includes(i))&&!(c.out&&c.outQty>=3),f=on?Math.floor(time*6)%3:0;
 const B=(X,Y,w,hh,col)=>box(x+X*u,y+Y*u,w*u+.4,hh*u+.4,col),O='#2a170c';
 const vat=(wood,liq)=>{B(-7,-4,14,11,O);B(-6,-3,12,9,wood);for(const X of[-3,0,3])B(X,-3,.5,9,'#0003');B(-7,-1,14,1.5,'#8d8d88');B(-7,3,14,1.5,'#8d8d88');B(-6,-5,12,3,O);B(-5,-4.5,10,2,liq);if(on)B(-4+f*3,-4,1.5,1,'#ffffffaa')};
 const fire=X=>{B(X-3,3,6,4,O);if(on){B(X-2,4+f%2,4,3-f%2,'#ff7a1a');B(X-1,5,2,2,'#ffe27a')}};
 const steam=(X,Y)=>{if(on)for(let i=0;i<3;i++){const a=(time*.7+i/3)%1;disc(x+(X+Math.sin(a*6))*u,y+(Y-a*5)*u,u*(1+a),'#ffffff77')}};
 box(x-7*u,y+6*u,15*u,2*u,'#0004');
 const K={roast:'kiln',millA:'mill',fermA:'ferm',mashG:'mash',boilF:'boil',boilA:'boil',boilS:'boil',fermL:'ferm',fermP:'ferm',fermI:'ferm',fermS:'ferm',roastS:'kiln'}[c.t]||c.t;
 if(K==='soak')vat('#8a5a2e','#4aa0d8');
 else if(K==='germ'){B(-8,-5,16,12,O);B(-7,-4,14,10,'#8a5a2e');B(-6,-3,12,8,'#c99a4a');for(let i=0;i<4;i++)for(let j=0;j<3;j++){const X=-5+i*3,Y=-1+j*2.5,g2=on?(f+i+j)%3*.4:0;B(X,Y-1-g2,.8,1.6+g2,'#5c9a38');B(X+.8,Y-1.6-g2,1,.9,'#8fd14f');B(X-.4,Y+.5,1.6,1,'#e8c47c')}}
 else if(K==='kiln'){B(1,-8,5,6,O);B(2,-7,3,5,'#8d4a35');B(-7,-4,14,12,O);B(-6,-3,12,10,'#b4532f');for(let j=0;j<4;j++){B(-6,-1+j*2.5,12,.4,'#e9a98a');for(let i=0;i<3;i++)B(-4+i*4+(j%2)*2,-3+j*2.5,.4,2.5,'#e9a98a')}fire(0);steam(3.5,-8)}
 else if(K==='mill'){B(-5,-8,10,2,O);B(-4,-6,8,3,'#c99a4a');B(-3,-3,6,2,'#a9772f');B(-6,-1,12,8,O);B(-5,0,10,6,'#8b959c');disc(x,y+3*u,3.4*u,O);disc(x,y+3*u,2.6*u,'#c9c4b5');const a=on?time*5:0;for(const k of[0,1.57])line(O,u,x-Math.cos(a+k)*3*u,y+(3-Math.sin(a+k)*3)*u,x+Math.cos(a+k)*3*u,y+(3+Math.sin(a+k)*3)*u)}
 else if(K==='mash'){vat('#c87533','#b9791c');const X=on?[-2,0,2][f]:2;line(O,u*1.6,x+X*u,y-4*u,x+(X+3)*u,y-9*u);line('#c08a4c',u*.7,x+X*u,y-4*u,x+(X+3)*u,y-9*u)}
 else if(K==='boil'){B(-2,-9,4,4,O);B(-1,-8,2,3,'#c87533');disc(x,y-u,6.5*u,O);disc(x,y-u,5.5*u,'#d98a45');B(-5,-2,10,1,'#f2b878');B(-4,-4,2,2,'#ffd9a8');fire(0);steam(0,-9)}
 else if(K==='ferm'){B(-5,-8,10,2,O);B(-6,-6,12,11,O);B(-5,-5,10,9,'#9fb0bc');B(-3.5,-5,2,9,'#dbe6ec');B(-5,4,10,2,'#6b7a86');for(const X of[-5,3]){B(X,5,2,3,O)}B(1,-3,3,6,O);B(1.6,-2.4,1.8,4.8,'#e8a21c');if(on){B(2,1-f*1.4,.8,.8,'#fff6dc');disc(x,y-(9+f)*u,u,'#fff6dc')}}
 else return bld0(c,x,y);
 if(on){B(-7,8,14,1.5,O);box(x-6.5*u,y+8.3*u,13*u*Math.min(1,c.p/T[c.t].t),u,'#8fd14f')}
 if(c.out){B(4,-9,6,6,O);B(4.5,-8.5,5,5,'#f6e4b6');art(ICON[c.out],x+7*u,y-6*u,5*u)}};
const draw4=draw;draw=function(){draw4();if(!room||cw<20||ch<20)return;
 for(const[item,x,y]of ports(room)){const n=room.buf[item]||0;badge(ox+(x+.5)*S,oy+(y+.95)*S,item,n,false)}};
/* Nouvelle partie : dans le menu Bâtiments, avec confirmation */
const nav2=nav;let resetAt=0;nav=function(){nav2();if(!menu||room)return;
 const b=document.createElement('button');b.textContent='Nouvelle partie';
 b.onclick=()=>{if(Date.now()-resetAt>4000){resetAt=Date.now();return say('Tout sera effacé : village, pièces et commandes. Retouche pour confirmer.')}
  localStorage.setItem=()=>{};Storage.prototype.setItem=()=>{};try{localStorage.removeItem('malterie1')}catch(e){}location.reload()};
 $('nav').appendChild(b)};
/* ===== Terrains payants, chemins payants et ponts ===== */
s.z??=1;const PRIX_Z=[500,1200],CHEMIN=3,PONT=30;
function coudre(){for(const[k,c]of Object.entries(s.map)){if(c.t!=='belt')continue;const[x,y]=xy(k),p=pont(x,y);if(!p)continue;
 const[m,cotes]=p==='h'?[5,[[0,-1,1],[0,1,3]]]:[10,[[-1,0,0],[1,0,2]]];c.l&=m;
 for(const[dx,dy,bit]of cotes){const n=s.map[(x+dx)+','+(y+dy)];if(n?.t==='belt')n.l&=~(1<<bit)}}}
function payant(fn){return(...a)=>{if(room)return fn(...a);
 const before=new Map(Object.entries(s.map).filter(([,c])=>c.t==='belt'));fn(...a);
 for(const[k,c]of before)if(c.fix&&s.map[k]!==c){s.map[k]=c;say('Ce chemin mène à la taverne : il ne se retire pas.')}
 const neufs=Object.entries(s.map).filter(([k,c])=>c.t==='belt'&&!before.has(k));let cout=0,rendu=0,refus=0;
 const pose=new Set(before.keys());let motif='';
 for(const[k,c]of neufs){const p=river(...xy(k))?PONT:CHEMIN;
  if([...pose].filter(q=>s.map[q]&&!s.map[q].fix).length>=quota()){delete s.map[k];motif=`Plus de cases de chemin (${quota()} maximum). Retires-en, livre une commande ou achète un terrain.`}
  else if(pave(k,pose)){delete s.map[k];motif='Pas de pavage : un chemin ne peut pas former un carré de 2 cases sur 2.'}
  else if(s.coins-cout>=p){c.paid=p;cout+=p;pose.add(k)}else{delete s.map[k];refus=p}}
 for(const[k,c]of before)if(s.map[k]!==c)rendu+=c.paid||0;
 s.coins+=rendu-cout;coudre();if(cout||rendu){hud();save()}
 if(refus)say(`Pas assez de pièces : chemin ${CHEMIN}, pont ${PONT}.`);else if(cout)say(`Chemin posé : −${cout} pièces.`);else if(rendu)say(`Chemin retiré : +${rendu} pièces.`);if(motif)say(motif);compteur()}}
tap=payant(tap);drag=payant(drag);
const roads0=roads;roads=function(list){roads0(list);if(room)return;
 for(const[mx,my,c]of list){if(c.t!=='belt')continue;const i=Math.floor((mx-ox)/S),j=Math.floor((my-oy)/S);if(!river(i,j))continue;
  g.save();g.translate(mx,my);if(pont(i,j)==='v')g.rotate(Math.PI/2);
  box(-S*.55,-S*.36,S*1.1,S*.72,'#2a170c');for(let n=0;n<7;n++)box(-S*.53+n*S*.153,-S*.3,S*.13,S*.6,n%2?'#c08a4c':'#a9713a');
  for(const d of[-.4,.3])box(-S*.55,d*S,S*1.1,S*.1,'#5e3a1c');g.restore()}};
stream=function(){const st=1/g.getTransform().a,NZ=(s.z>2?4:s.z>1||s.tav?2:1);
 for(let z=0;z<NZ;z++){const x0=ox+(z%2)*10*S,y0=oy+Math.floor(z/2)*14*S,W0=10*S,H0=14*S;g.save();g.beginPath();g.rect(x0,y0,W0,H0);g.clip();
  for(const[hw,col]of[[.73,'#ebcf94'],[.56,'#3f9fd4'],[.35,'#3790c8']]){
   if(z<2)for(let p=0;p<H0;p+=st){const c=RIV[z](p/S);box(x0+(c-hw)*S,y0+p,2*hw*S,st,col)}
   else if(z===2){for(let p=0;p<W0;p+=st){const c=RIVH(p/S);box(x0+p,y0+(c-hw)*S,st,2*hw*S,col)}box(x0+(7.5-hw)*S,y0,2*hw*S,(RIVH(7.5)+hw*.5)*S,col)}
   else{box(x0+(4.5-hw)*S,y0,2*hw*S,4.5*S,col);const rx=2.3+hw,ry=2.8+hw;for(let p=-ry*S;p<ry*S;p+=st){const w=rx*Math.sqrt(1-(p/S/ry)**2);box(x0+(4.5-w)*S,y0+6.5*S+p,2*w*S,st,col)}}}
  for(let j=0;j<18;j++){const t=(j*.8+time*.16)%14,off=(rn(j,1,2)-.5)*.5,w=.25+.3*rn(j,3,4),col=j%3?'#a9e0f2':'#6fc0e6';
   if(z<2)box(x0+(RIV[z](t)+off-w/2)*S,y0+t*S,S*w,S*.055,col);
   else if(z===2)box(x0+(t%10)*S,y0+(RIVH(t%10)+off)*S,S*w,S*.055,col);
   else box(x0+(4.5+(rn(j,5,6)-.5)*3.2)*S,y0+(4.5+t%4)*S,S*w,S*.055,col)}
  g.restore()}};
/* terrains non achetés */
const draw5=draw;draw=function(){draw5();if(room||cw<20||ch<20)return;
 for(let z=0;z<6;z++)if(!(s.own||[0]).includes(z))for(let y=0;y<14;y++)for(let x=0;x<10;x++){const X=x+(z%2)*10,Y=y+Math.floor(z/2)*14; /* la terre seulement, pas la mer */
  if(typeof terre!=='function'||terre(X,Y)||river(X,Y)||montagne(X,Y))box(ox+X*S,oy+Y*S,S,S,'#2a1c0e66')}};
if(!(s.lay>=2)){for(const k of Object.keys(s.map)){const[x,y]=xy(k);if(x>9||y>13)delete s.map[k]}s.cr=[];s.lay=2}
const PRIX=[1200,3000,6000],NOMS=['plaine à orge','houblonnière','étang'];
const bar=document.createElement('div');bar.id='zones';bar.innerHTML='<span></span><button></button>';$('help').before(bar);
const[label,buy]=bar.children;let zArm=0;
function zones(){bar.hidden=!!room||s.z>3;label.textContent=NOMS[s.z-1]||'';buy.textContent=`Acheter : ${PRIX[s.z-1]}`}
buy.onclick=()=>{const p=PRIX[s.z-1],nom=NOMS[s.z-1];if(s.coins<p)return say(`Il faut ${p} pièces pour ce terrain (${nom}).`);
 if(Date.now()-zArm>4000){zArm=Date.now();return say(`Terrain suivant : ${nom}, ${p} pièces. Retouche pour acheter.`)}
 zArm=0;s.coins-=p;s.z++;sel=null;hud();save();say(`Nouveau terrain : ${nom}.`)};
const hud1=hud;hud=function(){hud1();zones()};hud();
/* ===== Zoom : deux doigts pour agrandir et se déplacer ===== */
let zm=1,panx=0,pany=0,geste=null;const doigts=new Map();
function zoomer(){S*=zm;const mx=Math.max(0,(W()*S-cw)/2+4),my=Math.max(0,(H()*S-ch)/2+4);
 panx=Math.max(-mx,Math.min(mx,panx));pany=Math.max(-my,Math.min(my,pany));ox=(cw-W()*S)/2+panx;oy=(ch-H()*S)/2+pany}
const local=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left-cw/2,e.clientY-r.top-ch/2]};
function deux(){const[a,b]=[...doigts.values()];return{x:(a[0]+b[0])/2,y:(a[1]+b[1])/2,d:Math.hypot(a[0]-b[0],a[1]-b[1])||1}}
function zoomVers(z,f0,f1){z=Math.max(1,Math.min(3.5,z));const r=z/zm;panx=f1.x-(f0.x-panx)*r;pany=f1.y-(f0.y-pany)*r;zm=z}
cv.addEventListener('pointerdown',e=>{if(room)return;doigts.set(e.pointerId,local(e));if(doigts.size<2)return;
 e.stopImmediatePropagation();clearTimeout(timer);hold=null;id=null;fermerSup();geste=deux()},true);
cv.addEventListener('pointermove',e=>{if(!doigts.has(e.pointerId))return;doigts.set(e.pointerId,local(e));if(!geste)return;
 e.stopImmediatePropagation();if(doigts.size<2)return;const n=deux();zoomVers(zm*n.d/geste.d,geste,n);geste=n},true);
for(const t of['pointerup','pointercancel'])cv.addEventListener(t,e=>{doigts.delete(e.pointerId);if(geste){e.stopImmediatePropagation();if(!doigts.size)geste=null}},true);
cv.addEventListener('wheel',e=>{if(room)return;e.preventDefault();const[x,y]=local(e);zoomVers(zm*(e.deltaY<0?1.15:.87),{x,y},{x,y})},{passive:false});
