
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
fiche.style.cssText='position:fixed;z-index:20;display:flex;flex-direction:column;gap:4px';
function ouvrirFiche(k){const c=s.map[k],[x,y]=xy(k);fiche.innerHTML='';fiche.hidden=false;
 const bouton=(txt,fn)=>{const b=document.createElement('button');b.textContent=txt;b.style.cssText='padding:8px 12px;font:inherit;font-size:14px;width:auto;background:#ffd23f;color:#2a170c;border:3px solid #2a1c0e';b.onclick=fn;fiche.appendChild(b)};
 bouton(s.prio===k?'Retirer priorité':'Priorité',()=>{s.prio=s.prio===k?null:k;save();fermerFiche();say(s.prio?'Les porteurs servent ce bâtiment en premier.':'Priorité retirée.')});
 bouton(c.pause?'Reprendre':'Pause',()=>{c.pause=!c.pause;save();fermerFiche();say(c.pause?'Bâtiment en pause.':'Le bâtiment reprend.')});
 if(WS[c.t])bouton('Entrer',()=>{fermerFiche();enter(c)});
 const R=cv.getBoundingClientRect(),g0=R.left+ox+(x+1)*S+6;
 fiche.style.left=(g0+fiche.offsetWidth>innerWidth-4?R.left+ox+x*S-fiche.offsetWidth-6:g0)+'px';
 fiche.style.top=Math.max(4,Math.min(innerHeight-fiche.offsetHeight-4,R.top+oy+y*S))+'px'}
function fermerFiche(){fiche.hidden=true}
cv.addEventListener('pointerdown',fermerFiche);$('nav').addEventListener('pointerdown',fermerFiche);
const tapF=tap;tap=function(x,y){tapF(x,y);const k=x+','+y;if(!room&&tool!=='del'&&sel===k&&s.map[k]&&s.map[k].t!=='belt')ouvrirFiche(k)};
const drawF=draw;draw=function(){drawF();if(room||cw<20||ch<20)return;if(s.prio&&!s.map[s.prio])s.prio=null;
 g.textAlign='center';g.textBaseline='middle';g.font=`700 ${S*.8}px monospace`;
 for(const[k,c]of Object.entries(s.map)){const[x,y]=xy(k),X=ox+(x+.5)*S,Y=oy+y*S;
  if(k===s.prio){g.fillStyle='#2a170c';g.fillText('★',X+1,Y+1);g.fillStyle='#ffd23f';g.fillText('★',X,Y)}
  if(c.pause){box(X-S*.3,Y+S*.2,S*.6,S*.6,'#2a170c');box(X-S*.17,Y+S*.3,S*.12,S*.4,'#fff');box(X+S*.05,Y+S*.3,S*.12,S*.4,'#fff')}}};
$('in').style.display='none'; /* « Entrer » est maintenant dans la fiche du bâtiment */
