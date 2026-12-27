/* ===== Bières des îles, bateau, décors et écran des technologies ===== */
const ILE_DE={houblonf:'neiges',glacier:'neiges',brewL:'neiges',brewP:'neiges',houblona:'volcan',torrS:'volcan',brewI:'volcan',brewS:'volcan'};
Object.assign(COST,{glacier:60,houblonf:40,houblona:40,brewL:400,brewP:500,brewI:500,brewS:600,torrS:300});
for(const[id,m]of Object.entries(MODELES))PRIX_MACHINE[id]=PRIX_MACHINE[m];
for(const[i,n]of[['glacier','eau de glacier'],['houblonf','houblon fin'],['houblona','houblon aromatique'],['grille','orge grillée'],['lager','lager'],['pils','pils'],['ipa','IPA'],['stout','stout']])INGR[i]=n;
const modele={brewL:'brew',brewP:'brew',brewI:'brewA',brewS:'brewA',torrS:'torr',houblonf:'hop',houblona:'hop',glacier:'pump'};
const batiI=building;building=function(c,x,y){return batiI(!room&&modele[c.t]?{...c,t:modele[c.t]}:c,x,y)};
const tapN=tap;tap=function(x,y){if(!room&&(tool==='houblonf'||tool==='houblona')&&!hops(x,y))return say('Sème d’abord du houblon ici.');
 if(!room&&tool==='glacier'&&!bank(x,y))return say('Le glacier se pose au bord de l’eau.');return tapN(x,y)};
/* chaque île ne propose que ses bâtiments */
const navI=nav;nav=function(){navI();if(room||!menu)return;for(const b of[...volet.querySelectorAll('button')])for(const[id,ile]of Object.entries(ILE_DE))if(ile!==(s.ile||'')&&b.textContent.startsWith(T[id].n+' ·'))b.remove()};
/* prix et stockage des nouvelles bières */
Object.assign(RACHAT,{lager:12,pils:15,ipa:14,stout:16});
/* la taverne commande les nouvelles bières des îles débloquées, 40 au plus */
const orderI=order;order=function(){const v=orderI();if(!s.tav||s.cmd.ile!==undefined||s.step%2)return v;
 const l=[...(a('neiges')?['lager','pils']:[]),...(a('volcan')?['ipa','stout']:[])];s.cmd.ile=1;
 if(l.length&&!s.done)s.cmd.v=[l[(s.step/2)%l.length],Math.min(40,10+s.step)];return s.cmd.v};
/* ===== Technologies : une page, des onglets ===== */
Object.assign(TAL,{charrue:['Charrue',3,'champs +30 %','brassage'],cale:['Grande cale',3,'bateau : 20 unités','neiges'],cale2:['Très grande cale',5,'bateau : 30 unités','cale'],voiles:['Voiles',4,'traversée en 30 s','neiges'],
 glace:['Cave de glace',4,'garde lager et pils raccourcie','neiges'],lave:['Four à lave',4,'orge grillée plus vite','volcan']});
const ONGLETS={Production:['brassage','torref','marchand','charrue','irrigation'],Transport:['mains','bottes','paniers','brouettes','lanternes'],Écurie:['ecurie','ration','box'],Taverne:['tpan','tbrou','tchar'],Îles:['neiges','glace','volcan','lave','cale','cale2','voiles']};
let onglet='Production';
const effets=()=>{T.fermL.t=a('glace')?5:8;T.fermP.t=a('glace')?7:11;T.roastS.t=a('lave')?1.5:2.5};effets();
arbre=function(){pan.innerHTML='';const boite=document.createElement('div');boite.style.cssText='text-align:left;align-self:stretch';pan.appendChild(boite);
 const tete=document.createElement('div');tete.style.cssText='display:flex;justify-content:space-between;align-items:center';tete.innerHTML=`<b>Technologies : ${Math.max(0,points())} point(s)</b>`;boite.appendChild(tete);const petit=x=>{x.style.width='auto';x.style.display='inline-block';x.style.margin='0';return x};petit(bouton(tete,'✕',()=>pan.hidden=true));
 const barre=document.createElement('div');barre.style.cssText='display:flex;flex-wrap:wrap;gap:4px;margin:10px 0';boite.appendChild(barre);
 for(const n of Object.keys(ONGLETS)){const b=petit(bouton(barre,n,()=>{onglet=n;arbre()}));if(n===onglet)b.style.background='#ffd23f'}
 ONGLETS[onglet].forEach((id,i)=>{const[nom,prix,effet,avant]=TAL[id],acquis=a(id),libre=!acquis&&(!avant||a(avant)),dispo=libre&&points()>=prix;
  if(i){const trait=document.createElement('div');trait.style.cssText=`width:4px;height:14px;margin:0 auto;background:${avant&&a(avant)?'#ffd23f':'#8a6a42'}`;boite.appendChild(trait)}
  const c=document.createElement('button');c.style.cssText=`display:block;width:100%;text-align:left;padding:10px;font:inherit;border:3px solid #2a170c;color:#2a170c;margin:0;background:${acquis?'#9fd27a':dispo?'#ffd23f':'#b59f80'}`;
  c.innerHTML=`<b>${nom}</b><br><small>${effet}</small><br><small>${acquis?'✓ Acquise':!libre?'Verrouillée : il faut « '+TAL[avant][0]+' »':dispo?`Débloquer pour ${prix} point(s)`:`Il faut ${prix} point(s)`}</small>`;
  c.disabled=!dispo;c.onclick=()=>{s.tal[id]=1;appliquer();effets();save();arbre();hud();nav()};boite.appendChild(c)})};
/* ===== Bateau : une cargaison à la fois ===== */
const cale=()=>a('cale2')?30:a('cale')?20:10,duree=()=>a('voiles')?30000:60000;
function partir(item,vers){const n=Math.min(cale(),s.depot[item]||0);if(!n||s.bateau)return;s.depot[item]-=n;s.bateau={item,n,vers,fin:Date.now()+duree()};save();say(`Le bateau part avec ${n} ${NAME[item]}.`)}
setInterval(()=>{const b=s.bateau;if(!b||Date.now()<b.fin)return;const d=b.vers===(s.ile||'')?s:s.iles?.[b.vers];if(!d)return;d.depot??={};d.depot[b.item]=(d.depot[b.item]||0)+b.n;s.bateau=null;save();say(`Le bateau a livré ${b.n} ${NAME[b.item]} : ${ILES[b.vers][0]}.`)},1000);
const ilesI=menuIles;menuIles=function(){ilesI();const b=s.bateau;
 if(b){rubrique(`Bateau en mer vers ${ILES[b.vers][0]} : ${b.n} ${NAME[b.item]}, ${Math.max(0,Math.ceil((b.fin-Date.now())/1000))} s`);return}
 const stock=Object.entries(s.depot||{}).filter(([,n])=>n>0),vers=Object.keys(ILES).filter(id=>id!==(s.ile||'')&&(!id||s.iles?.[id]));
 if(!stock.length||!vers.length){rubrique(vers.length?'Bateau : rien à charger à l’entrepôt.':'Bateau : visite d’abord une autre île.');return}
 for(const id of vers){const d=rubrique(`Envoyer vers ${ILES[id][0]} (${cale()} au plus)`);for(const[i,n]of stock)bouton(d,`${NAME[i]} (${n})`,()=>{partir(i,id);fermerPanneau()})}};
/* ===== Décors des îles : neige et sapins, sol noir, volcan et lave ===== */
const lave=(x,y)=>s.ile==='volcan'&&!s.map[x+','+y]&&!s.plant?.[x+','+y]&&!river(x,y)&&(x===14&&y>=5&&y<12||x===15&&y>=11&&y<20||x===4&&y>=19&&y<27);
const terreI=terre;terre=function(x,y){return terreI(x,y)&&!lave(x,y)};
cv.style.filter='none';
const drawI=draw;draw=function(){drawI();const ile=s.ile;if(!ile||room||cw<20||ch<20)return;const n=nuit(),u=S/10;
 for(let y=0;y<42;y++)for(let x=0;x<20;x++){const X=ox+x*S,Y=oy+y*S,k=x+','+y;if(X>cw||Y>ch||X<-S||Y<-S||s.map[k]||s.plant?.[k]||river(x,y))continue;
  if(lave(x,y)){box(X,Y,S+.5,S+.5,'#d9481c');box(X+u*(2+3*rn(x,y,91)),Y+u*3,u*4,u*2,'#ffb02a');continue}
  if(!terre(x,y)||montagne(x,y))continue;
  box(X,Y,S+.5,S+.5,ile==='neiges'?'rgba(240,248,255,.78)':'rgba(38,30,32,.72)');const h=rn(x,y,90);
  if(ile==='neiges'&&h<.1){for(let j=0;j<3;j++)box(X+u*(4-j),Y+u*(2+j*2),u*(2+2*j),u*2,'#2f6b4a');box(X+u*4.4,Y+u*8,u*1.2,u*1.5,'#5b3a20')}
  else if(ile==='volcan'&&h<.12)box(X+u*3,Y+u*5,u*3,u*2,'#6a5a58');
  if(n)box(X,Y,S+.5,S+.5,`rgba(14,20,62,${.45*n})`)}
 if(ile==='volcan'){const X=ox+15*S,Y=oy+5*S;for(let j=0;j<12;j++)box(X-u*(8+j*2.6),Y-S*2+j*S*.25,u*(16+j*5.2),S*.26,j<2?'#d9481c':j%2?'#3a2c2c':'#4a3836')}};
nav();hud();
