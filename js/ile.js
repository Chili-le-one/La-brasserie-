/* ===== L'île : mer, côte, quadrillage et choix de la parcelle ===== */
s.own??=[...Array(s.z||1).keys()];
/* marge de mer autour de la carte */
const zoomer1=zoomer;zoomer=function(){S*=20/23;zoomer1()};
const cote=document.createElement('canvas');let cleCote='';
function peindreCote(){cote.width=cv.width;cote.height=cv.height;const c=cote.getContext('2d');c.setTransform(g.getTransform());
 const p=Math.max(3,S/3),w=W()*S,h=H()*S,R=S*2;
 for(let y=oy%p-p;y<ch;y+=p)for(let x=ox%p-p;x<cw;x+=p){const X=x+p/2-ox,Y=y+p/2-oy;
  /* distance au rectangle aux coins arrondis, négative à l'intérieur */
  const dx=Math.abs(X-w/2)-(w/2-R),dy=Math.abs(Y-h/2)-(h/2-R),d=Math.hypot(Math.max(dx,0),Math.max(dy,0))+Math.min(Math.max(dx,dy),0)-R;
  if(X>0&&X<w&&Y>0&&Y<h&&d<0)continue;
  const i=Math.round(X/S*1.3),j=Math.round(Y/S*1.3),bord=S*(.25+.5*rn(i>>1,j>>1,7)+.25*rn(i,j,9));
  c.fillStyle=d<bord-S*.3?(rn(i,j,3)>.8?'#8cc04e':'#76ad43'):d<bord?'#ebcf94':d<bord+S*.3?'#a9e0f2':rn(i,j>>0,5)>.93?'#58b4de':'#2f86b8';
  c.fillRect(x,y,p+.6,p+.6)}}
const draw9=draw;draw=function(){draw9();if(room||cw<20||ch<20)return;
 const cle=[cw,ch,S,ox,oy,cv.width].join();if(cle!==cleCote){cleCote=cle;peindreCote()}
 g.save();g.setTransform(1,0,0,1,0,0);g.drawImage(cote,0,0);g.restore();
 /* limites des parcelles */
 for(let t=0;t<28;t+=1){box(ox+10*S-1,oy+t*S+S*.2,2,S*.6,'#fff6dcaa')}
 for(let t=0;t<20;t+=1){box(ox+t*S+S*.2,oy+14*S-1,S*.6,2,'#fff6dcaa')}
 const n=nuit();if(n){const w=W()*S,h=H()*S,c=`rgba(14,20,62,${.45*n})`;box(0,0,cw,oy,c);box(0,oy+h,cw,ch-oy-h,c);box(0,oy,ox,h,c);box(ox+w,oy,cw-ox-w,h,c)}};
/* achat : toucher une parcelle voisine, puis la retoucher */
let visee=-1,quand=0;const nomZone=z=>NOMS[z-1];
const tapI=tap;tap=function(x,y){if(!room&&x>=0&&y>=0&&x<20&&y<28){const z=zoneDe(x,y);
  if(!s.own.includes(z)){const prix=PRIX[s.own.length-1];
   if(!s.own.some(o=>(o^z)===1||(o^z)===2))return say(`Parcelle « ${nomZone(z)} » : achète d’abord une parcelle voisine.`);
   if(visee!==z||Date.now()-quand>4000){visee=z;quand=Date.now();return say(`Parcelle « ${nomZone(z)} » : ${prix} pièces. Retouche-la pour l’acheter.`)}
   if(s.coins<prix)return say(`Il faut ${prix} pièces pour cette parcelle.`);
   s.coins-=prix;s.own.push(z);s.z=s.own.length;visee=-1;bgCle='';hud();save();return say(`Parcelle « ${nomZone(z)} » achetée.`)}}
 return tapI(x,y)};
document.head.insertAdjacentHTML('beforeend','<style>#zones{display:none!important}canvas{background:#2f86b8}</style>');
bgCle='';hud();
