
/* ===== Stock de cases de chemin ===== */
const quota=()=>24+4*s.step+20*((s.z||1)-1);
function pave(k,pose){const[x,y]=xy(k);return[[0,0],[-1,0],[0,-1],[-1,-1]].some(([i,j])=>[[0,0],[1,0],[0,1],[1,1]].every(([u,v])=>{const q=(x+i+u)+','+(y+j+v);return q===k||pose.has(q)&&s.map[q]}))}
function compteur(){const b=[...$('nav').querySelectorAll('button')].find(b=>b.textContent.startsWith('Chemin'));if(!b||room)return;
 let c=b.querySelector('small');if(!c){c=document.createElement('small');c.style.display='block';b.appendChild(c)}
 c.textContent=`${Object.values(s.map).filter(c=>c.t==='belt'&&!c.fix).length}/${quota()}`}
const nav9=nav;nav=function(){nav9();compteur()};const hud9=hud;hud=function(){hud9();compteur()};nav();

/* relais : une remise en bois, avec le nombre d’unités en attente */
const bati2=building;building=function(c,x,y){if(room||c.t!=='relais')return bati2(c,x,y);const u=S/10;
 box(x-u*4,y+u*2.5,u*9,u*2,'#0004');box(x-u*4,y-u,u*8,u*4.5,'#8a5a2e');box(x-u*5,y-u*3.5,u*10,u*2.8,'#5b3a20');
 for(const i of[-2.8,.4]){box(x+u*i,y+u*.6,u*2.4,u*2.9,'#c08a4c');box(x+u*i,y+u*1.8,u*2.4,u*.4,'#5b3a20')}
 const n=(c.lots||[]).reduce((t,l)=>t+l.qty,0);if(n){g.fillStyle='#fff';g.font=`700 ${S*.4}px monospace`;g.textAlign='center';g.fillText(n,x,y-u*4)}};
/* porteurs de taverne : une équipe à part, en violet */
const navT=nav;nav=function(){navT();if(!menu||room||!s.tav)return;s.nt??=0;if(s.nt>=3)return;
 const b=document.createElement('button');b.textContent=`Porteur taverne ${s.nt+1}/3 · 200`;
 b.onclick=()=>{if(s.coins<200)return say('Il faut 200 pièces.');s.coins-=200;s.nt++;menu=false;hud();save();nav();say('Nouveau porteur en violet : il ne livre que la taverne.')};$('nav').appendChild(b)};

/* appui court sur un bâtiment : Priorité, Pause, Entrer */
const fiche=document.createElement('div');fiche.id='fiche';fiche.hidden=true;document.body.appendChild(fiche);
fiche.style.cssText='position:fixed;z-index:20;flex-direction:column;gap:4px';
function ouvrirFiche(k){const c=s.map[k],[x,y]=xy(k);fiche.innerHTML='';fiche.hidden=false;fiche.style.display='flex';
 const bouton=(txt,fn)=>{const b=document.createElement('button');b.textContent=txt;b.style.cssText='padding:8px 12px;font:inherit;font-size:14px;width:auto;background:#ffd23f;color:#2a170c;border:3px solid #2a1c0e';b.onclick=fn;fiche.appendChild(b)};
 bouton(s.prio===k?'Retirer priorité':'Priorité',()=>{s.prio=s.prio===k?null:k;save();fermerFiche();say(s.prio?'Les porteurs servent ce bâtiment en premier.':'Priorité retirée.')});
 bouton(c.pause?'Reprendre':'Pause',()=>{c.pause=!c.pause;save();fermerFiche();say(c.pause?'Bâtiment en pause.':'Le bâtiment reprend.')});
 if(WS[c.t])bouton('Entrer',()=>{fermerFiche();enter(c)});
 const R=cv.getBoundingClientRect(),g0=R.left+ox+(x+1)*S+6;
 fiche.style.left=(g0+fiche.offsetWidth>innerWidth-4?R.left+ox+x*S-fiche.offsetWidth-6:g0)+'px';
 fiche.style.top=Math.max(4,Math.min(innerHeight-fiche.offsetHeight-4,R.top+oy+y*S))+'px'}
function fermerFiche(){fiche.hidden=true;fiche.style.display='none'}
document.addEventListener('pointerdown',e=>{if(!fiche.contains(e.target))fermerFiche()},true);
cv.addEventListener('pointerdown',fermerFiche);$('nav').addEventListener('pointerdown',fermerFiche);
const tapF=tap;tap=function(x,y){tapF(x,y);const k=x+','+y;if(!room&&tool!=='del'&&sel===k&&s.map[k]&&s.map[k].t!=='belt')ouvrirFiche(k)};
const drawF=draw;draw=function(){drawF();if(room||cw<20||ch<20)return;if(s.prio&&!s.map[s.prio])s.prio=null;
 g.textAlign='center';g.textBaseline='middle';g.font=`700 ${S*.8}px monospace`;
 for(const[k,c]of Object.entries(s.map)){const[x,y]=xy(k),X=ox+(x+.5)*S,Y=oy+y*S;
  if(k===s.prio&&(c.t==='relais'||c.t==='stable')){g.strokeStyle='#ffd23f';g.lineWidth=Math.max(2,S*.14);g.strokeRect(ox+x*S,Y,S,S)}
  if(c.pause){box(X-S*.3,Y+S*.2,S*.6,S*.6,'#2a170c');box(X-S*.17,Y+S*.3,S*.12,S*.4,'#fff');box(X+S*.05,Y+S*.3,S*.12,S*.4,'#fff')}}};
$('in').style.display='none'; /* « Entrer » est maintenant dans la fiche du bâtiment */

var prioritaire=false;const badge0=badge;badge=function(cx,cy,item,n,full){if(prioritaire){const u=Math.max(1.4,S/15),w=u*17,h=u*9,
 X=Math.max(ox+w/2+u,Math.min(cx,ox+W()*S-w/2-u)),Y=Math.min(cy,oy+H()*S-h/2-u),e=Math.max(2.5,u*1.8);box(X-w/2-u-e,Y-h/2-u-e,w+2*(u+e),h+2*(u+e),'#ffd23f')}return badge0(cx,cy,item,n,full)};

/* ===== Panneaux avec croix : construction, entrepôt, partie ===== */
T.farm.n='Ferme';
const volet=document.createElement('div');volet.hidden=true;document.body.appendChild(volet);
volet.style.cssText='position:fixed;left:0;right:0;bottom:0;max-height:62%;overflow:auto;z-index:30;padding:10px;background:#5e3a1c;border-top:4px solid #2a170c;color:#fff3d6';
let surFermeture=null;
function fermerPanneau(){volet.hidden=true;surFermeture=null}
function panneau(titre,onClose){volet.innerHTML='';volet.hidden=false;surFermeture=onClose||null;
 const tete=document.createElement('div');tete.style.cssText='display:flex;justify-content:space-between;align-items:center;margin-bottom:8px';
 tete.innerHTML=`<b>${titre}</b>`;volet.appendChild(tete);const x=bouton(tete,'✕',()=>{const f=surFermeture;fermerPanneau();f&&f()});x.setAttribute('aria-label','Fermer')}
function bouton(parent,html,fn){const b=document.createElement('button');b.innerHTML=html;b.onclick=fn;
 b.style.cssText='padding:8px 10px;font:inherit;font-size:13px;width:auto;background:#c08a4c;color:#2a170c;border:3px solid #2a170c;font-weight:700';parent.appendChild(b);return b}
function rubrique(titre){const h=document.createElement('div');h.textContent=titre;h.style.cssText='margin:8px 0 4px';
 const d=document.createElement('div');d.style.cssText='display:flex;flex-wrap:wrap;gap:6px';volet.append(h,d);return d}
/* menu construction rangé par rubriques */
const navP=nav;nav=function(){if(surFermeture)fermerPanneau();navP();if(!menu||room)return;
 const tous=[...$('nav').children],croix=tous.find(b=>b.textContent.trim()===T.close.n);
 panneau('Construction',()=>croix.onclick());
 const est=(b,liste)=>liste.some(n=>b.textContent.startsWith(n));
 const fermes=[T.farm.n+' ·',T.hop.n+' ·'],semis=Object.values(CULT).map(c=>c[1]+' ·');
 const groupes=[['Fermes',b=>est(b,fermes)],['Semis',b=>est(b,semis)],['Ateliers et bâtiments',b=>b!==croix&&!est(b,['Sauvegarde','Nouvelle partie'])]];
 const pris=new Set();for(const[titre,oui]of groupes){const liste=tous.filter(b=>!pris.has(b)&&oui(b));if(!liste.length)continue;const d=rubrique(titre);
  for(const b of liste){pris.add(b);b.style.flex='0 0 30%';d.appendChild(b)}}
 $('nav').innerHTML=''};
/* sauvegarde et nouvelle partie : un menu à part */
let raz=0;const roue=document.createElement('button');roue.textContent='☰';roue.setAttribute('aria-label','Partie');document.body.appendChild(roue);
roue.style.cssText='position:fixed;z-index:15;left:6px;width:40px;height:36px;background:#c08a4c;border:3px solid #2a170c;font-weight:700';
roue.onclick=()=>{panneau('Partie');const d=rubrique('');
 bouton(d,'Sauvegarde',()=>{fermerPanneau();zoneTxt.value=JSON.stringify(s);sv.hidden=false});
 bouton(d,'Nouvelle partie',()=>{if(Date.now()-raz>4000){raz=Date.now();return say('Tout sera effacé. Retouche pour confirmer.')}
  localStorage.setItem=()=>{};Storage.prototype.setItem=()=>{};try{localStorage.removeItem('malterie1')}catch(e){}location.reload()})};
/* entrepôt : après l'arrivée de la taverne, on y stocke ; on vend ou on fait livrer */
s.depot??={};s.envoi??={};const RACHAT={malt:1,biere:4,ambree:8};
function ouvrirDepot(){panneau('Entrepôt');
 if(!s.tav){const d=rubrique('Pendant le tutoriel, tout ce qui arrive sert la commande.');return}
 for(const[i,prix]of Object.entries(RACHAT)){const n=s.depot[i]||0,d=rubrique(`${NAME[i]} : ${n}`);
  bouton(d,`Vendre (+${n*prix})`,()=>{const q=s.depot[i]||0;s.coins+=q*prix;s.depot[i]=0;hud();save();ouvrirDepot()});
  bouton(d,s.envoi[i]?'Envoi à la taverne : oui':'Envoi à la taverne : non',()=>{s.envoi[i]=!s.envoi[i];save();ouvrirDepot()})}}
const tapD=tap;tap=function(x,y){if(!room&&tool!=='del'&&isHub(x,y))return ouvrirDepot();return tapD(x,y)};
cv.addEventListener('pointerdown',()=>{if(!menu)fermerPanneau()});
const drawP=draw;draw=function(){drawP();roue.hidden=!!room||!volet.hidden;roue.style.display=roue.hidden?'none':'';roue.style.top=cv.getBoundingClientRect().top+6+'px'};
nav();
