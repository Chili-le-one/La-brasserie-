
/* ===== Champs à semer soi-même sur les terrains achetés ===== */
s.plant??={};const SEMIS=5,CULT={sorge:['o','Semer orge'],shoublon:['h','Planter houblon']};
function semer(x,y){const k=x+','+y,c=CULT[tool][0];if(!owned(x,y)||!zoneDe(x,y)||river(x,y)||s.map[k]||s.plant[k]===c||(s.tav&&k==='18,10'))return false;
 if(s.coins<SEMIS){say(`Il faut ${SEMIS} pièces par case.`);return false}s.coins-=SEMIS;s.plant[k]=c;bgCle='';hud();save();return true}
function arracher(x,y){const k=x+','+y;if(!s.plant[k]||s.map[k])return false;delete s.plant[k];s.coins+=SEMIS;bgCle='';hud();save();return true}
const tap3=tap;tap=function(x,y){const c=s.map[x+','+y];if(!room){
  if(CULT[tool]&&(!c||c.t==='belt')){if(!semer(x,y)&&!s.plant[x+','+y])say('On sème sur l’herbe libre d’un terrain acheté.');return}
  if(tool==='del'&&arracher(x,y))return}
 return tap3(x,y)};
const drag3=drag;drag=function(u,v){if(!room&&CULT[tool]){let[x,y]=u;semer(x,y);while(x!==v[0]||y!==v[1]){if(x!==v[0])x+=Math.sign(v[0]-x);else y+=Math.sign(v[1]-y);semer(x,y)}return}
 if(!room&&tool==='del'){arracher(...u);arracher(...v)}return drag3(u,v)};
const nav5=nav;nav=function(){nav5();if(!menu||room||s.z<2)return;
 for(const[id,[,nom]]of Object.entries(CULT)){if(id==='shoublon'&&!a('brassage'))continue;const b=document.createElement('button');b.textContent=`${nom} · ${SEMIS}`;
  b.onclick=()=>{tool=id;sel=null;menu=false;nav();say(`${nom} : touche ou glisse sur l’herbe d’un terrain acheté, puis pose-y ton bâtiment.`)};$('nav').appendChild(b)}};
/* bâtiments agricoles restés sans champ : remboursés */
if(s.lay!==4){for(const[k,c]of Object.entries(s.map)){const[x,y]=xy(k);if(zoneDe(x,y)&&(c.t==='farm'&&!field(x,y)||c.t==='hop'&&!hops(x,y))){s.coins+=COST[c.t]||0;delete s.map[k]}}s.lay=4;save()}
bgCle='';hud();
