/* ===== Images personnalisables : déposer un fichier portant ce nom dans le dossier images ===== */
const BAT={farm:'champ',hop:'houblon',pump:'moulin',yeast:'levure',house:'malterie',brew:'brasserie',torr:'torrefaction',brewA:'ambree',stable:'ecurie',entrepot:'entrepot',taverne:'taverne'};
const IMG={};
for(const n of[...Object.values(BAT),'montagne','porteur','brouette','charrette']){const i=new Image();i.onload=()=>{let o=i;if(i.src.endsWith('.svg')){o=document.createElement('canvas');o.width=400;o.height=400*(i.naturalHeight||220)/(i.naturalWidth||200);o.getContext('2d').drawImage(i,0,0,o.width,o.height)}IMG[n]=o;bgCle=''};i.src='images/'+n+(['champ','malterie','brasserie','taverne','torrefaction','ambree','ecurie','entrepot','houblon','moulin','montagne'].includes(n)?'.svg':'.png')}
/* bâtiment : image de 2 cases de large sur 2,2 de haut, centre de la case à 1,4 case du haut */
const LARG={champ:1,malterie:1.4,brasserie:1.4,torrefaction:1.4,ambree:1.4,ecurie:1.4,houblon:1,moulin:1.4};
const poser=(n,x,y)=>{if(!IMG[n])return false;const l=LARG[n];
 if(l)g.drawImage(IMG[n],x-S*l/2,y+S*(.45-1.1*l),S*l,S*1.1*l);else g.drawImage(IMG[n],x-S,y-S*1.4,S*2,S*2.2);return true};
const bati1=building;building=function(c,x,y){if(!room&&poser(BAT[c.t],x,y))return;return bati1(c,x,y)};
const depot1=depot;depot=function(){if(!poser('entrepot',ox+4*S,oy+7*S))depot1()};
/* porteur : deux images de marche côte à côte, chacune de 16 x 24 pixels, tournée vers la droite */
const marche=walker;walker=function(k,X,Y,d,m,f){if(!IMG.porteur)return marche(k,X,Y,d,m,f);og.save();og.translate(X,Y);if(d===2)og.scale(-1,1);
 const w=IMG.porteur.width/4;og.imageSmoothingEnabled=true;og.drawImage(IMG.porteur,(f||0)*w,0,w,IMG.porteur.height,-8,-12,16,24);if(m){if(IMG.brouette)og.drawImage(IMG.brouette,3,0,12,12);else sprite(BARROW,4,0)}og.restore();
 if(k){const v=g;g=og;og.setTransform(1,0,0,1,0,0);art(ICON[k],X,Y-15,10);g=v}};
/* toucher le haut d'un dessin choisit le bâtiment de la case du dessous */
const tapToit=tap;tap=function(x,y){if(!room&&tool==='none'&&!s.map[x+','+y]&&!isHub(x,y)){const b=s.map[x+','+(y+1)];if(b&&b.t!=='belt')return tapToit(x,y+1)}return tapToit(x,y)};
/* arbres dessinés à partir des images validées */
for(const n of['arbre','sapin']){const i=new Image();i.onload=()=>{IMG[n]=i;bgCle=''};i.src='images/'+n+'.png'}
const arbrePix=tree;tree=function(x,y,u){const cx=Math.floor((x+u-ox)/S),cy=Math.floor((y-oy)/S);
 if(typeof terreIci==='function')for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)if(!terreIci(cx+a,cy+b))return;
 const i=IMG[(cx+cy*3)%5<2?'sapin':'arbre'];if(!i||s.ile)return arbrePix(x,y,u);
 const l=u*7,h=l*i.height/i.width;g.save();g.imageSmoothingEnabled=true;g.drawImage(i,x+u-l/2,y+u*.6-h,l,h);g.restore()};
