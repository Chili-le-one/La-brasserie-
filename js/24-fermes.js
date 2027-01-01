/* ===== 0.29.0 : une ferme de chaque type par parcelle, niveaux, moulin à eau, ateliers ===== */
const UNIQUES=['farm','hop','houblonf','houblona'];
const doublon=k=>{const t=s.map[k].t;if(!UNIQUES.includes(t))return false;const z=zoneDe(...xy(k));
 return Object.keys(s.map).find(j=>s.map[j].t===t&&zoneDe(...xy(j))===z)!==k};
/* place en réserve : grands champs et niveaux */
const reserve=(k,c)=>{const champ=c.t==='farm'||c.t==='hop'?{1:0,1.25:2,1.5:4}[bonusChamp(k)]:c.t==='pump'?2:2;return 4+champ+3*(c.lvl||0)};

/* anciennes parties : les fermes en trop sont remboursées */
if(!s.v29){let rendu=0;const vus=new Set();
 for(const[ile,d]of[[s.ile||'',s],...Object.entries(s.iles||{})])for(const[k,c]of Object.entries(d.map||{})){
  if(!UNIQUES.includes(c.t))continue;const id=ile+c.t+zoneDe(...xy(k));if(!vus.has(id)){vus.add(id);continue}
  rendu+=Math.round((COST[c.t]||0)/(s.ile?3:1));delete d.map[k]}
 s.coins+=rendu;s.v29=1;if(rendu)say(`Une ferme de chaque type par parcelle : ${rendu} pièces remboursées.`)}

const tap29=tap;tap=function(x,y){if(room)EXIT[0]=larg(room)-1;
 if(!room&&UNIQUES.includes(tool)&&!s.map[x+','+y]&&Object.entries(s.map).some(([k,c])=>c.t===tool&&zoneDe(...xy(k))===zoneDe(x,y)))return say(`Une seule « ${T[tool].n} » par parcelle.`);
 return tap29(x,y)};

/* améliorations dans la fiche du bâtiment */
const NIV={farm:[150,400],hop:[150,400],houblonf:[150,400],houblona:[150,400],pump:[120,350]};
const fiche29=ouvrirFiche;ouvrirFiche=function(k){fiche29(k);const c=s.map[k],p=NIV[c.t];if(!p)return;const n=c.lvl||0;
 const d=document.createElement(n<2?'button':'div'),prix=n<2?p[n]*(s.ile?3:1):0;
 d.textContent=n<2?`Niveau ${n+2} · ${prix}`:'Niveau maximum';d.style.cssText='padding:8px 12px;font:inherit;font-size:14px;background:#ffd23f;color:#2a170c;border:3px solid #2a1c0e';
 if(n<2)d.onclick=()=>{if(s.coins<prix)return say(`Il faut ${prix} pièces.`);if(!reserveOk(prix))return;s.coins-=prix;c.lvl=n+1;hud();save();fermerFiche();say(`${T[c.t].n} niveau ${n+2} : plus rapide, plus de réserve.`)};
 fiche.appendChild(d);
 fiche.style.top=Math.max(4,Math.min(innerHeight-fiche.offsetHeight-4,parseFloat(fiche.style.top)))+'px'};

/* moulin à eau : maison et grande roue à aubes ; points jaunes = niveau */
const bati29=building;building=function(c,x,y){
 if(room||c.t!=='pump'){bati29(c,x,y)}else{
  const cx=Math.round((x-ox)/S-.5),cy=Math.round((y-oy)/S-.5),droite=river(cx+1,cy),gauche=!droite&&river(cx-1,cy),bas=!droite&&!gauche&&river(cx,cy+1),haut=!droite&&!gauche&&!bas&&river(cx,cy-1);
  g.save();if(gauche){g.translate(2*x,0);g.scale(-1,1)}
  poser('moulin',x,y);
  const wx=x+S*(bas?0:.36),wy=y+S*(haut?-.55:bas?.42:.14),r=S*.34,u=S/14;
  disc(wx,wy,r+u*.5,'#2e1d10');disc(wx,wy,r,'#8a5a2e');disc(wx,wy,r*.7,'#3f9fd4');
  for(let i=0;i<8;i++){const t=time*1.5+i*Math.PI/4,X=wx+Math.cos(t)*r,Y=wy+Math.sin(t)*r;line('#6e4a26',u,wx,wy,X,Y);disc(X,Y,u,'#a9783f')}
  disc(wx,wy,u*1.4,'#2e1d10');box(wx-r,wy+r,r*2,u,'#a9e0f2');g.restore()}
 if(!room)for(let i=0;i<(c.lvl||0);i++)box(x-S*.45+i*S*.18,y-S*(c.t==='pump'?.45:.55),S*.13,S*.13,'#ffd23f')};

/* ateliers : 4 colonnes au niveau 1, puis 5 et 6 ; les ateliers déjà équipés gardent leur taille */
function larg(h){return h.larg||Math.min(6,3+(h.level||1))}
for(const d of[s,...Object.values(s.iles||{})])for(const c of Object.values(d.map||{}))if(WS[c.t]&&!c.larg&&[c,...(c.autres||[]).filter(Boolean)].some(f=>Object.keys(f.g||{}).length))c.larg=6;
const draw29=draw;draw=function(){if(room)EXIT[0]=larg(room)-1;draw29()};
const raison29=raison;raison=function(k,c){return s.map[k]&&doublon(k)?'Une seule par parcelle : à retirer':raison29(k,c)};
save();hud();

/* 0.29.1 : la taille d'un champ = cases de même culture reliées par un côté, quelle que soit sa forme */
function tailleChamp(k){const c=s.plant?.[k];if(!c)return 0;const vus=new Set([k]),file=[k];
 for(const q of file){const[x,y]=xy(q);for(const[dx,dy]of D){const n=(x+dx)+','+(y+dy);if(!vus.has(n)&&s.plant[n]===c){vus.add(n);file.push(n)}}}return vus.size}
bonusChamp=function(k){const n=tailleChamp(k);return n>=9?1.5:n>=4?1.25:1};
const fiche291=ouvrirFiche;ouvrirFiche=function(k){fiche291(k);if(!['farm','hop'].includes(s.map[k].t))return;
 const d=document.createElement('div');d.textContent=`Champ : ${tailleChamp(k)} case(s)`;d.style.cssText='padding:6px 8px;font-size:12px;background:#f6e4b6;color:#2a170c;border:3px solid #2a1c0e';
 fiche.prepend(d);fiche.style.top=Math.max(4,Math.min(innerHeight-fiche.offsetHeight-4,parseFloat(fiche.style.top)))+'px'};

/* 0.29.2 : icône roue à aubes, et retour des ouvriers sortis par le bas */
ART['⛲']=[['c','#2a170c',0,0,4.8],['c','#a8743c',0,0,4],['c','#3f9fd4',0,0,2.8],['r','#5b3a20',-.5,-4,1,8],['r','#5b3a20',-4,-.5,8,1],['c','#2a170c',0,0,1.2]];
for(const d of[s,...Object.values(s.iles||{})])for(const c of Object.values(d.map||{}))for(const f of[c,...(c.autres||[])])for(const w of f?.workers||[])if(w.y>=6){w.y=5.5;w.path=[];w.task=null;w.phase='idle';w.carry=null}
for(const k in pics)delete pics[k];nav();hud();
