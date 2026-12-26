
/* ===== Champs redessinés, stocks visibles ===== */
const nav0=nav;nav=function(){T.up.n=room?'Ouvriers':'Transport';armed=0;nav0()};nav();
/* orge : terre labourée, touffes à épis qui ondulent, disposées en quinconce */
barley=function(px,py,u,x,y){box(px,py,S+.5,S+.5,'#a9713a');
 for(let r=0;r<4;r++){const by=py+u*(2.3+r*2.5);box(px,by,S+.5,u*.55,'#83532a');
  for(let i=0;i<4;i++){const a=px+u*(.9+i*2.5+(r%2)*1.2),w=Math.sin(time*1.8+x+i*.6+r*.9)*u*.35;
   box(a,by-u*.9,u*.35,u*1.1,'#8a9a32');box(a+u*.7,by-u*.6,u*.35,u*.8,'#a7ad3c');
   box(a-u*.2+w,by-u*2.1,u*.75,u*1.3,'#e9a82c');box(a+w,by-u*2.3,u*.35,u*.5,'#ffe27a');
   box(a+u*.6+w,by-u*1.6,u*.6,u*1.1,'#ffd04a')}}};
/* houblon : perches, fils et lianes feuillues avec cônes */
hopyard=function(px,py,u,x){box(px,py,S+.5,S+.5,'#6b4a2c');
 for(let i=0;i<2;i++){const a=px+u*(2.3+i*5);box(a-u*1.6,py,u*3.2,S+.5,'#5a3b22');box(a-u*.2,py,u*.4,S+.5,'#c9a06a');
  for(let j=0;j<4;j++){const b=py+u*(.3+j*2.5),w=Math.sin(time+x+j+i)*u*.15,c=(j+i)%2?1:-1;
   box(a-u*1.3+w,b,u*2.6,u*1.3,'#3f7d2a');box(a-u*.8+w,b-u*.3,u*1.6,u*.7,'#6db83f');box(a+c*u*1.1+w,b+u*1,u*.8,u*1.1,'#cfe070')}}};

const draw2=draw;draw=function(){draw2();if(room||cw<20||ch<20)return;
 for(const[k,c]of Object.entries(s.map)){if(c.t==='belt'||c.t==='stable'||c.t==='relais'||c.t==='port')continue;const[x,y]=xy(k);if(!inView(x))continue;const [mx,my]=mid(x,y),ws=WS[c.t];
  const n=ws?c.stock:c.n||0;prioritaire=k===s.prio;badge(mx,my+S*.52,ws?ws.out:T[c.t].out,n,n>=(ws?10:6));prioritaire=false;
  if(ws){const vide=ws.in.filter(i=>!c.buf[i]).slice(0,4);
   vide.forEach((i,j)=>{const a=mx+(j-(vide.length-1)/2)*S*.5;box(a-S*.23,my-S*.95,S*.46,S*.46,'#c8432c');box(a-S*.18,my-S*.9,S*.36,S*.36,'#f6e4b6');art(ICON[i],a,my-S*.72,S*.36)})}}};
