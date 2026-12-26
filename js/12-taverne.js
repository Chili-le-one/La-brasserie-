
/* ===== Tutoriel, puis pont, chemin et taverne ===== */
const ROUTE=['5,7','5,8','5,9'];for(let x=5;x<=17;x++)ROUTE.push(x+',10');
const AIDE=['Commande 1 : sème de l’orge (menu Bâtiments), pose dessus une Ferme, puis un moulin et une malterie, équipe-la, puis trace des chemins jusqu’à l’entrepôt.',
'Commande 2 : avec 2 points, débloque « Brassage » dans Technos.',
'Commande 3 : débloque « Brassage », puis place houblon, levure et brasserie pour faire de la blonde.',
'Répare le pont cassé (le « ! » près de l’entrepôt, 150 pièces) pour rejoindre la taverne.'];
function reveler(){let rendu=0;const vire=k=>{const c=s.map[k];if(c&&c.t!=='belt'){rendu+=COST[c.t]||0;delete s.map[k]}};
 vire('18,10');let avant=null;
 for(const k of ROUTE){vire(k);const c=s.map[k]??=make('belt',0);c.fix=1;if(avant){const[x,y]=xy(avant),[X,Y]=xy(k),d=X>x?0:Y>y?1:2;link(s.map[avant],d);link(c,(d+2)%4)}avant=k}
 s.tav=1;s.coins+=rendu;s.done=0;coudre();save()}
let etape=-1;
const hud3=hud;hud=function(){const neuf=!s.tav&&!!s.pont;if(neuf)reveler();hud3();
 if(neuf){const[a,b]=order();say(`Pont réparé ! La taverne, à l’est, commande ${b} ${NAME[a]}. L’entrepôt rachète ton surplus à bas prix.`)}
 else if(!s.tav&&!room&&s.step!==etape){etape=s.step;say(AIDE[Math.min(s.step,3)])}};
const draw6=draw;draw=function(){draw6();if(room||s.ile||!s.tav||cw<20||ch<20)return;
 const x=ox+18.5*S,y=oy+10.6*S,u=S/7;if(poser('taverne',x,y-S*.1))return;tf(x,y-u*.6,u,{roof:'#8a4a9a',rd:'#67327a',w:11,chim:1,smoke:1,lantern:1,barrels:1});art(ICON.biere,x,y-S*1.35,S*.8)};
hud();
