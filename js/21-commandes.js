/* ===== Une commande par île ; le bateau part seul dès que la quantité est prête ===== */
const BIERES_ILE={neiges:['lager','pils'],volcan:['ipa','stout']};
s.cmdI??={};s.navires??={};
/* ancienne sauvegarde : une bière des îles ne bloque plus la commande de départ */
if(Object.values(BIERES_ILE).flat().includes(s.cmd?.v?.[0])){delete s.cmd;if(s.ile){if(s.iles?.[''])s.iles[''].done=0}else s.done=0}
const depotDe=id=>{const d=id===(s.ile||'')?s:s.iles?.[id];return d?(d.depot??={}):null};
function commandeIle(id){const c=s.cmdI[id]??={num:0};c.item??=BIERES_ILE[id][s.tal[id==='neiges'?'n.pils':'v.stout']?c.num%2:0];c.n??=Math.min(80,20+8*c.num);return c}
const ligne=document.createElement('div');ligne.style.cssText='font:12px monospace;text-align:center;background:#f2e2bc;color:#2a170c;padding:2px 4px';
haut.after(ligne);
function suivreCommandes(){const textes=[];
 for(const id of Object.keys(BIERES_ILE)){if(!s.tav||!s.tal[id])continue;const c=commandeIle(id),v=s.navires[id],d=depotDe(id);
  if(v&&Date.now()>=v.fin){const gain=v.n*RACHAT[v.item]*2+30+c.num*10;s.coins+=gain;(s.ptsI??={})[id]=(s.ptsI[id]||0)+1;delete s.navires[id];s.cmdI[id]={num:c.num+1};save();hud();say(`Le bateau a livré la taverne : ${gain} pièces et 1 point.`);continue}
  if(!v&&d&&(d[c.item]||0)>=c.n){d[c.item]-=c.n;s.navires[id]={item:c.item,n:c.n,fin:Date.now()+duree()};save();say(`Le bateau part avec ${c.n} ${NAME[c.item]}.`)}
  const w=s.navires[id];/* la cave doit pouvoir contenir toute la commande, à côté des autres bières */
  const autres=Object.entries(d||{}).reduce((t,[i,q])=>t+(i!==c.item&&i!=='malt'&&i!=='ambre'?q:0),0),petite=!w&&capacite('cave')-autres<c.n;
  if(!s.ile||s.ile===id)textes.push(`${ILES[id][0]} · livraisons : ${c.num}<br>${w?`bateau en mer, ${Math.max(0,Math.ceil((w.fin-Date.now())/1000))} s`:`${c.n} ${NAME[c.item]} (${Math.min(c.n,d?.[c.item]||0)}/${c.n} en entrepôt)`}${petite?'<br><b>Cave trop petite : agrandis-la ou vends d’autres bières</b>':''}`)}
 ligne.hidden=!!room||!textes.length;ligne.innerHTML=textes.join('<br>')}
let pleinDit=0;
setInterval(()=>{if(!window.pret)return;suivreCommandes();
 const plein=place('malt')<=0?'malt':place('biere')<=0?'bière':'';
 if(plein&&Date.now()-pleinDit>60000){pleinDit=Date.now();say(`Entrepôt plein (${plein}) : vends ou agrandis le stockage.`)}},1000);
/* sur une île, la jauge de la commande de départ garde son propre avancement */
const hudC=hud;hud=function(){const d=s.done;if(s.ile)s.done=s.iles?.['']?.done||0;hudC();s.done=d;
 /* sur une île, seule sa propre commande est affichée */
 if(s.ile&&!room){cmd.hidden=true;$('stat').innerHTML=`${pic('coin')} ${s.coins}`}};
hud();
