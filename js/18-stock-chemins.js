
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
