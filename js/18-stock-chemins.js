
/* ===== Stock de cases de chemin ===== */
const quota=()=>24+4*s.step+20*((s.z||1)-1);
function pave(k,pose){const[x,y]=xy(k);return[[0,0],[-1,0],[0,-1],[-1,-1]].some(([i,j])=>[[0,0],[1,0],[0,1],[1,1]].every(([u,v])=>{const q=(x+i+u)+','+(y+j+v);return q===k||pose.has(q)&&s.map[q]}))}
function compteur(){const b=[...$('nav').querySelectorAll('button')].find(b=>b.textContent.startsWith('Chemin'));if(!b||room)return;
 let c=b.querySelector('small');if(!c){c=document.createElement('small');c.style.display='block';b.appendChild(c)}
 c.textContent=`${Object.values(s.map).filter(c=>c.t==='belt'&&!c.fix).length}/${quota()}`}
const nav9=nav;nav=function(){nav9();compteur()};const hud9=hud;hud=function(){hud9();compteur()};nav();
