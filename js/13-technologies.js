
/* ===== Arbre de compétences (1 point par commande) et cycle jour / nuit ===== */
s.tal??={};s.heure??=0;
const TAL={brassage:['Brassage',2,'houblon, levure, brasserie'],
torref:['Torréfaction',5,'bière ambrée','brassage'],marchand:['Marchandage',4,'taverne : +25 %','torref'],
mains:['Mains agiles',3,'ateliers +30 %','brassage'],bottes:['Bonnes bottes',2,'porteurs +20 %','mains'],
paniers:['Grands paniers',4,'charge +2','bottes'],irrigation:['Irrigation',4,'productions +25 %','paniers'],
brouettes:['Brouettes',3,'à acheter dans Transport','brassage'],lanternes:['Lanternes',2,'nuit : -15 % seulement','brouettes'],
ecurie:['Écurie',8,'chevaux et charrettes','lanternes']};
TAL.ration=['Ration riche',2,'chevaux : pauses plus rares','ecurie'];TAL.box=['Box confortable',3,'pauses encore plus rares','ration'];
TAL.tpan=['Paniers de taverne',1,'porteurs de taverne : 3 unités'];TAL.tbrou=['Brouettes de taverne',2,'5 unités, plus rapides','tpan'];TAL.tchar=['Charrettes de taverne',3,'8 unités, sans écurie','tbrou'];
TAL.neiges=['Île des neiges',5,'un port permet d’y aller'];TAL.volcan=['Île volcanique',8,'deuxième île à explorer','neiges'];
const BRANCHES={Recettes:['torref','marchand'],Ouvriers:['mains','bottes','paniers','irrigation'],Transport:['brouettes','lanternes','ecurie','ration','box'],Taverne:['tpan','tbrou','tchar'],Îles:['neiges','volcan']};
function a(id){return!!s.tal[id]}
const points=()=>s.step+(s.pts||0)-Object.keys(s.tal).reduce((t,i)=>t+(s.tal[i]==='offert'?0:TAL[i]?.[1]||0),0);
const BASE=LV.map(l=>[l.cap,l.v]);
function appliquer(){LV.forEach((l,i)=>{l.cap=BASE[i][0]+(a('paniers')?2:0);l.v=BASE[i][1]*(a('bottes')?1.2:1)})}
/* 4 minutes : jour, crépuscule à 170 s, nuit de 185 à 225 s, aube */
function nuit(){const t=s.heure%240;return t<170?0:t<185?(t-170)/15:t<225?1:(240-t)/15}
let sombre=false;
const step7=step;step=function(G,h,dt){step7(G,h,dt);if(h)return;s.heure+=dt;const n=nuit()>.5;
 if(n!==sombre){sombre=n;say(n?(a('lanternes')?'La nuit tombe. Les lanternes limitent le ralentissement.':'La nuit tombe : les porteurs ralentissent.'):'Le jour se lève.')}};
const draw7=draw;draw=function(){draw7();const n=room?0:nuit();ov.style.filter=n?`brightness(${1-.4*n})`:'';if(!n||cw<20||ch<20)return;
 g.fillStyle=`rgba(14,20,62,${.55*n})`;g.fillRect(ox,oy,W()*S,H()*S);
 const lueur=(x,y,r)=>{disc(x,y,S*r,`rgba(255,190,70,${.18*n})`);disc(x,y,S*r*.55,`rgba(255,200,90,${.22*n})`)};
 const fenetres=(x,y)=>{lueur(x,y,.8);for(const d of[-.22,.12])box(x+d*S,y-S*.04,S*.11,S*.13,`rgba(255,224,120,${n})`)};
 for(const[k,c]of Object.entries(s.map))if(c.t!=='belt'){const[x,y]=xy(k);fenetres(...mid(x,y))}
 fenetres(ox+4*S,oy+7*S);if(s.tav&&!s.ile)fenetres(ox+18.5*S,oy+10.6*S);
 if(a('lanternes'))for(const w of s.cr)if(!(w.dort>0)){lueur(ox+w.x*S,oy+w.y*S,.7);box(ox+w.x*S+S*.18,oy+w.y*S,S*.12,S*.14,`rgba(255,230,130,${n})`)}};
/* panneau des compétences */
const haut=document.createElement('div');haut.id='haut';cmd.before(haut);haut.appendChild(cmd);
const bt=document.createElement('button');haut.appendChild(bt);
const pan=document.createElement('div');pan.id='tal';pan.hidden=true;document.body.appendChild(pan);
function noeud(id,parent){const[nom,prix,effet,avant,ferme]=TAL[id],b=document.createElement('button');
 b.className='noeud'+(a(id)?' ok':!ferme&&(!avant||a(avant))&&points()>=prix?' dispo':'');b.disabled=!b.className.includes('dispo');
 b.innerHTML=`<b>${nom}</b><small>${effet}</small><i>${a(id)?'acquis':prix+' pt'}</i>`;
 b.onclick=()=>{s.tal[id]=1;appliquer();save();arbre();hud();nav()};parent.appendChild(b)}
const bloc=(cls,parent)=>{const d=document.createElement('div');d.className=cls;parent.appendChild(d);return d};
function arbre(){pan.innerHTML=`<div><p>Technologies : ${Math.max(0,points())} point(s)<br>1 point par commande livrée</p></div>`;const boite=pan.firstChild;
 noeud('brassage',bloc('racine',boite));const rang=bloc('branches',boite);
 for(const[titre,ids]of Object.entries(BRANCHES)){const col=bloc('branche',rang);bloc('titre',col).textContent=titre;for(const id of ids)noeud(id,col)}
 const f=document.createElement('button');f.textContent='Fermer';f.onclick=()=>pan.hidden=true;boite.appendChild(f)}
bt.onclick=()=>{arbre();pan.hidden=false};
const hud4=hud;hud=function(){hud4();bt.hidden=!!room;bt.textContent=`Technos ${Math.max(0,points())}`};
appliquer();hud();
