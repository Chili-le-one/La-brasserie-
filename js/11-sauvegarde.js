
/* ===== Panneau de commande ===== */
const cmd=document.createElement('div');cmd.id='cmd';document.querySelector('header').after(cmd);
const hud2=hud;hud=function(){hud2();cmd.hidden=!!room;const[item,n]=order();
 cmd.innerHTML=`${pic(ICON[item])}<b>${s.tav?'Taverne':'Entrepôt'} : ${n} ${NAME[item]} (${s.done}/${n})</b><span>Prime ${30+s.step*10}</span>`};
/* ===== Sauvegarde à copier / recharger ===== */
const sv=document.createElement('div');sv.id='save';sv.hidden=true;
sv.innerHTML='<div><span>Copie ce texte et garde-le. Pour reprendre une partie, colle-le ici puis touche Charger.</span><textarea></textarea><button>Copier</button><button>Charger</button><button>Fermer</button></div>';
document.body.appendChild(sv);
const zoneTxt=sv.querySelector('textarea'),msg=sv.querySelector('span'),[copier,charger,fermer]=sv.querySelectorAll('button');
copier.onclick=()=>{zoneTxt.select();let ok=false;try{ok=document.execCommand('copy')}catch(e){}msg.textContent=ok?'Copié. Colle-le dans une note.':'Copie impossible ici : sélectionne le texte et copie-le à la main.'};
charger.onclick=()=>{let d;try{d=JSON.parse(zoneTxt.value)}catch(e){}
 if(!d||typeof d.map!=='object'||typeof d.coins!=='number')return msg.textContent='Ce texte n’est pas une sauvegarde complète.';
 try{localStorage.setItem(KEY,JSON.stringify(d))}catch(e){return msg.textContent='Ce navigateur refuse l’enregistrement.'}
 Storage.prototype.setItem=()=>{};location.reload()};
fermer.onclick=()=>sv.hidden=true;
const nav3=nav;nav=function(){nav3();if(!menu||room)return;const b=document.createElement('button');b.textContent='Sauvegarde';
 b.onclick=()=>{zoneTxt.value=JSON.stringify(s);sv.hidden=false};$('nav').appendChild(b)};
document.fonts?.ready.then(()=>hud());hud();
