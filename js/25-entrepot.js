/* ===== 0.30.0 : entrepôt à trois salles et vente par quantité ===== */
STOCKS.silo[0]='Silo à malt';STOCKS.cave[0]='Fût';
const SALLES30={silo:['Silos à malt',ICON.malt,[600,1500],'sacs de malt'],cave:['Cave à fûts',ICON.ambree,[800,2000],'tonneaux'],coffre:['Grenier à trésors','coin',[1500,4000],'pièces']};
/* s.salles[t] : taille de la salle et cases occupées ; les éléments déjà achetés sont placés d'office */
s.salles??={};
for(const t in SALLES30)s.salles[t]??={taille:0,cases:[...Array((s.stock[t]||0)+1).keys()]};
const salle30=document.createElement('div');salle30.id='salle';salle30.style.cssText='position:fixed;inset:0;z-index:30;display:none;overflow:auto;padding:12px;background:#8a5a2e;color:#2a170c';document.body.appendChild(salle30);
const contenu30=t=>{const d=s.depot||{};if(t==='coffre')return s.coins;return capacite(t)-place(t==='silo'?'malt':'biere')};
let pris30=null;
function ouvrirSalle(t){const[nom,dessin,prixAgr]=SALLES30[t],r=s.salles[t],nb=6+3*r.taille;fermerPanneau();
 salle30.style.display='block';salle30.innerHTML='';
 const tete=document.createElement('div');tete.style.cssText='background:#f2e2bc;border:3px solid #2a170c;padding:8px;text-align:center';
 tete.innerHTML=`<b>${nom}</b><br><small>${contenu30(t)} / ${capacite(t)} ${SALLES30[t][3]} · ${s.coins} pièces</small><br><small>Touche une case vide pour acheter (${STOCKS[t][1]}). Touche un élément puis une case pour le déplacer.</small>`;salle30.appendChild(tete);
 const grille=document.createElement('div');grille.style.cssText='display:grid;grid-template-columns:repeat(3,1fr);gap:4px;margin:12px 0';salle30.appendChild(grille);
 for(let i=0;i<nb;i++){const plein=r.cases.includes(i),b=document.createElement('button');
  b.style.cssText=`aspect-ratio:1;border:3px solid ${pris30===i?'#ffd23f':'#2a170c'};background:${plein?'#d9a066':'#c08a4c'};font-size:24px;color:#2a170c`;
  b.innerHTML=plein?pic(dessin):'+';const img=b.querySelector('img');if(img)img.style.cssText='width:70%;height:70%';
  b.onclick=()=>{if(plein){pris30=pris30===i?null:i;return ouvrirSalle(t)}
   if(pris30!==null){r.cases[r.cases.indexOf(pris30)]=i;pris30=null}
   else{const p=STOCKS[t][1];if(s.coins<p)return say(`Il faut ${p} pièces.`);if(!confirme30(t+i))return say(`${STOCKS[t][0]} : ${p} pièces. Retouche la case pour confirmer.`);
    s.coins-=p;avant=s.coins;r.cases.push(i);s.stock[t]=r.cases.length-1}
   hud();save();ouvrirSalle(t)};grille.appendChild(b)}
 const pied=document.createElement('div');pied.style.cssText='display:flex;gap:8px;justify-content:center';salle30.appendChild(pied);
 if(r.taille<2){const p=prixAgr[r.taille];bouton(pied,`Agrandir · ${p}`,()=>{if(s.coins<p)return say(`Il faut ${p} pièces.`);if(!confirme30('agr'+t))return say(`Agrandir pour ${p} pièces ? Retouche.`);s.coins-=p;avant=s.coins;r.taille++;hud();save();ouvrirSalle(t)})}
 bouton(pied,'← Sortir',()=>{salle30.style.display='none';pris30=null;ouvrirDepot()})}
let conf30=['',0];const confirme30=k=>{const ok=conf30[0]===k&&Date.now()-conf30[1]<4000;conf30=[k,Date.now()];return ok};

ouvrirDepot=function(){panneau('Entrepôt');borner();
 const portes=rubrique('Salles');for(const t in SALLES30)bouton(portes,`${SALLES30[t][0]} ${contenu30(t)}/${capacite(t)}`,()=>ouvrirSalle(t));
 if(!s.tav){rubrique('Pendant le tutoriel, tout ce qui arrive sert la commande.');return}
 const liste=Object.entries(RACHAT).filter(([i])=>s.depot[i]>0||s.envoi[i]);
 if(!liste.length)rubrique('Rien à vendre pour le moment.');
 for(const[i,prix]of liste){const n=s.depot[i]||0,d=rubrique(`${NAME[i]} : ${n}`);
  const choix=document.createElement('input');choix.type='range';choix.min=0;choix.max=n;choix.value=n;choix.style.cssText='width:100%';d.appendChild(choix);
  const moins=bouton(d,'−',()=>{choix.value=+choix.value-1;maj()}),vendre=bouton(d,'',()=>{const q=Math.min(+choix.value,s.depot[i]||0);if(!q)return;s.depot[i]-=q;s.coins+=q*prix;borner();hud();save();ouvrirDepot()});
  bouton(d,'+',()=>{choix.value=+choix.value+1;maj()});
  const maj=()=>vendre.textContent=`Vendre ${choix.value} (+${choix.value*prix})`;choix.oninput=maj;maj();
  if(i!=='ambre')bouton(d,s.envoi[i]?'Envoi à la taverne : oui':'Envoi à la taverne : non',()=>{s.envoi[i]=!s.envoi[i];save();ouvrirDepot()})}};
save();
