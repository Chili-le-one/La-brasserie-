/* ===== L'île : mer, côte, quadrillage et choix de la parcelle ===== */
s.own??=[...Array(s.z||1).keys()];
/* marge de mer autour de la carte */
const zoomer1=zoomer;zoomer=function(){S*=20/23;zoomer1()};
/* côte : une forme irrégulière propre à chaque partie (1 = rivage) */
const G3=[1,2,3].map(i=>(s.graine%(97*i))/13);
function rivage(X,Y){const u=(X-10)/10,v=(Y-14)/14,t=Math.atan2(v,u);
 return Math.pow(Math.abs(u)**2.3+Math.abs(v)**2.3,1/2.3)/(.98+.09*Math.sin(3*t+G3[0])+.06*Math.sin(5*t+G3[1])+.035*Math.sin(11*t+G3[2]))}
/* les cases déjà utilisées restent toujours sur la terre ferme */
const garde=(x,y)=>!!s.map[x+','+y]||field(x,y)||hops(x,y)||isHub(x,y)||x===18&&y===10;
/* montagnes : un massif par terrain à acheter, placé d'après la graine */
const MASSIFS=[1,2,3].map(z=>{const h=n=>((s.graine%(n+z*31))%100)/100;
 return[(z%2)*10+2+h(211)*6,Math.floor(z/2)*14+(z===1?3+h(307)*3:4+h(307)*7),1.4+h(401)*.9,1.3+h(503)*.8]});
const montagne=(x,y)=>x>=0&&y>=0&&x<20&&y<28&&(x>9||y>13)&&!(x>9&&y>=8&&y<=12)&&!garde(x,y)&&!river(x,y)&&rivage(x+.5,y+.5)<.96&&
 MASSIFS.some(([cx,cy,rx,ry])=>((x+.5-cx)/rx)**2+((y+.5-cy)/ry)**2<1);
function terre(x,y){return garde(x,y)||rivage(x+.5,y+.5)<.96&&!montagne(x,y)}
function peindreMontagnes(n){for(let y=0;y<28;y++)for(let x=0;x<20;x++)if(montagne(x,y)){const X=ox+x*S,Y=oy+y*S,u=S/8;
 box(X,Y,S+.5,S+.5,'#8d8a80');
 for(let i=0;i<6;i++)box(X+(1+i*.5)*u,Y+(6-i)*u,(6-i)*u,u+.5,i>3?'#eef2f4':i%2?'#76716a':'#66615b');
 box(X+u,Y+7*u,6*u,u*.6,'#54504c');if(n)box(X,Y,S+.5,S+.5,`rgba(14,20,62,${.45*n})`)}}
/* une seule rivière, du nord au sud-est */
const cours=v=>v<14?RIV[0](v):7.5+7*lisse((v-15)/11)+Math.sin((v-14)/2)*.9*lisse((v-14)/3);
river=function(x,y){return x>=0&&y>=0&&x<20&&y<28&&x===Math.floor(cours(y+.5))};
pont=function(x,y){return river(x,y)&&!river(x-1,y)&&!river(x+1,y)?'h':null};
stream=function(){const st=1/g.getTransform().a;
 for(const[hw,col]of[[.73,'#ebcf94'],[.56,'#3f9fd4'],[.35,'#3790c8']])for(let p=0;p<28*S;p+=st)box(ox+(cours(p/S)-hw)*S,oy+p,2*hw*S,st+.5,col);
 for(let j=0;j<36;j++){const t=(j*.8+time*.16)%28;box(ox+(cours(t)+(rn(j,1,2)-.5)*.5-.2)*S,oy+t*S,S*.35,S*.055,j%3?'#a9e0f2':'#6fc0e6')}};
CHAMPS[0]=[[2,3,3,3],[2,9,3,3]];NOMS.splice(0,3,'plaine de l’est','rive du sud','estuaire');
/* reprise d'une ancienne partie : route de la taverne et constructions à leur place */
if(s.tav){let av=null;for(const k of ROUTE){const c=s.map[k]?.t==='belt'?s.map[k]:(s.map[k]=make('belt',0));c.fix=1;
 if(av){const[x,y]=xy(av),[X,Y]=xy(k),d=X>x?0:Y>y?1:2;link(s.map[av],d);link(c,(d+2)%4)}av=k}}
for(const[k,c]of Object.entries(s.map)){const[x,y]=xy(k);
 if(c.t==='farm'&&!field(x,y)||c.t==='hop'&&!hops(x,y)||c.t!=='belt'&&river(x,y)||c.t==='pump'&&!bank(x,y)){s.coins+=COST[c.t]||0;delete s.map[k]}}
coudre();save();
const cote=document.createElement('canvas');let cleCote='';
function peindreCote(){cote.width=cv.width;cote.height=cv.height;const c=cote.getContext('2d');c.setTransform(g.getTransform());const p=Math.max(3,S/3);
 for(let y=oy%p-p;y<ch;y+=p)for(let x=ox%p-p;x<cw;x+=p){const X=(x+p/2-ox)/S,Y=(y+p/2-oy)/S,dans=X>0&&X<20&&Y>0&&Y<28,r=rivage(X,Y);
  if(dans&&(r<.96||garde(Math.floor(X),Math.floor(Y))))continue;const i=Math.round(X*3),j=Math.round(Y*3);
  c.fillStyle=!dans&&r<.96?'#76ad43':r<1.02?'#ebcf94':r<1.07?'#8fd0ea':rn(i>>1,j,5)>.94?'#58b4de':'#2f86b8';c.fillRect(x,y,p+.6,p+.6)}}
const draw9=draw;draw=function(){draw9();if(room||cw<20||ch<20)return;
 const cle=[cw,ch,S,ox,oy,cv.width,Object.keys(s.map).length].join();if(cle!==cleCote){cleCote=cle;peindreCote()}
 g.save();g.setTransform(1,0,0,1,0,0);g.drawImage(cote,0,0);g.restore();
 for(let t=0;t<28;t++)if(terre(10,t)&&!river(9,t))box(ox+10*S-1,oy+t*S+S*.2,2,S*.6,'#fff6dcaa');
 for(let t=0;t<20;t++)if(terre(t,14)&&!river(t,14))box(ox+t*S+S*.2,oy+14*S-1,S*.6,2,'#fff6dcaa');
 const n=nuit();peindreMontagnes(n);if(n){const w=W()*S,h=H()*S,c=`rgba(14,20,62,${.45*n})`;box(0,0,cw,oy,c);box(0,oy+h,cw,ch-oy-h,c);box(0,oy,ox,h,c);box(ox+w,oy,cw-ox-w,h,c)}};
/* achat : toucher une parcelle voisine, puis la retoucher */
let visee=-1,quand=0;const nomZone=z=>NOMS[z-1];
const tapI=tap;tap=function(x,y){if(!room&&x>=0&&y>=0&&x<20&&y<28){const z=zoneDe(x,y);
  if(s.own.includes(z)&&montagne(x,y))return say('Montagne : on ne peut rien construire ici.');
  if(!s.own.includes(z)){const prix=PRIX[s.own.length-1];
   if(!s.own.some(o=>(o^z)===1||(o^z)===2))return say(`Parcelle « ${nomZone(z)} » : achète d’abord une parcelle voisine.`);
   if(visee!==z||Date.now()-quand>4000){visee=z;quand=Date.now();return say(`Parcelle « ${nomZone(z)} » : ${prix} pièces. Retouche-la pour l’acheter.`)}
   if(s.coins<prix)return say(`Il faut ${prix} pièces pour cette parcelle.`);
   s.coins-=prix;s.own.push(z);s.z=s.own.length;visee=-1;bgCle='';hud();save();return say(`Parcelle « ${nomZone(z)} » achetée.`)}}
 return tapI(x,y)};
document.head.insertAdjacentHTML('beforeend','<style>#zones{display:none!important}canvas{background:#2f86b8}</style>');
bgCle='';hud();
