/* ===== Équilibrage et technologies propres à chaque île (0.28.0) ===== */
const PRE={neiges:'n.',volcan:'v.'};
s.ptsI??={neiges:0,volcan:0};
PROPRE.push('tl');
if(!s.v28){ /* ancienne sauvegarde : transport et technologies des îles repartent de zéro */
 if(s.ile&&s.iles?.[''])s.iles[''].tl=s.tl;
 for(const[id,d]of Object.entries(s.iles||{}))if(id)d.tl=0;
 if(s.ile)s.tl=0;
 for(const id of['cale','cale2','voiles','glace','lave'])delete s.tal[id];
 for(const c of Object.values(s.cmdI||{})){delete c.item;delete c.n}
 if(s.cmd)s.cmd.dur=1;
 s.v28=1}
s.tl??=0;

/* technologies : prix doublés sur l'île de départ (sauf Brassage, demandé par le tutoriel) */
for(const[id,t]of Object.entries(TAL))if(id!=='brassage')t[1]*=2;
const aMain=a;a=function(id){const p=PRE[s.ile];if(!p||id==='neiges'||id==='volcan')return aMain(id); /* les îles se débloquent sur l’île de départ */return id==='brassage'||!!s.tal[p+id]};

const COMMUN={Ouvriers:['mains','bottes','paniers','irrigation'],Transport:['brouettes','lanternes','ecurie','ration','box'],Bateau:['cale','cale2','voiles']};
const ARBRES={neiges:{Recettes:['pils','glace'],...COMMUN},volcan:{Recettes:['stout','lave'],...COMMUN}};
const NOMPTS={neiges:'Givre',volcan:'Braise'};
Object.assign(TAL,{pils:['Recette pils',6,'brasserie pils et ses commandes'],stout:['Recette stout',6,'brasserie stout et ses commandes']});
const depense=id=>Object.values(ARBRES[id]).flat().reduce((t,i)=>t+(s.tal[PRE[id]+i]?TAL[i][1]:0),0);
const solde=()=>Math.max(0,s.ile?(s.ptsI[s.ile]||0)-depense(s.ile):points());

/* page des technologies de l'île où l'on se trouve */
const arbreMain=arbre;
arbre=function(){if(!s.ile)return arbreMain();
 const arb=ARBRES[s.ile];if(!arb[onglet])onglet='Recettes';
 pan.innerHTML='';const boite=document.createElement('div');boite.style.cssText='text-align:left;align-self:stretch';pan.appendChild(boite);
 const tete=document.createElement('b');tete.textContent=`Points ${NOMPTS[s.ile]} : ${solde()} (1 par livraison de cette île)`;boite.appendChild(tete);
 const barre=document.createElement('div');barre.style.cssText='display:flex;flex-wrap:wrap;gap:4px;margin:10px 0';boite.appendChild(barre);
 const petit=b=>{b.style.width='auto';b.style.display='inline-block';b.style.margin='0';return b};
 for(const n of Object.keys(arb)){const b=petit(bouton(barre,n,()=>{onglet=n;arbre()}));if(n===onglet)b.style.background='#ffd23f'}
 petit(bouton(barre,'✕',()=>pan.hidden=true));
 for(const id of arb[onglet]){const[nom,prix,effet,avant]=TAL[id],acquis=a(id),libre=!avant||a(avant),dispo=!acquis&&libre&&solde()>=prix;
  const c=document.createElement('button');c.style.cssText=`display:block;width:100%;text-align:left;padding:10px;margin:0 0 8px;font:inherit;border:3px solid #2a170c;color:#2a170c;background:${acquis?'#9fd27a':dispo?'#ffd23f':'#b59f80'}`;
  c.innerHTML=`<b>${nom}</b><br><small>${effet}</small><br><small>${acquis?'Acquise':!libre?'Il faut « '+TAL[avant][0]+' »':prix+' point(s)'}</small>`;
  c.disabled=!dispo;c.onclick=()=>{s.tal[PRE[s.ile]+id]=1;appliquer();vitesses();save();arbre();hud();nav()};boite.appendChild(c)}};

/* brasseries pils et stout : à débloquer sur leur île */
const RECETTE={brewP:'pils',brewS:'stout'};
const navEQ28=nav;nav=function(){navEQ28();if(room||!menu)return;for(const b of[...volet.querySelectorAll('button')])for(const[t,id]of Object.entries(RECETTE))if(!a(id)&&b.textContent.startsWith(T[t].n+' ·'))b.remove()};
const tapEQ28=tap;tap=function(x,y){const id=RECETTE[tool];if(!room&&id&&!a(id)&&!s.map[x+','+y])return say(`Débloque d’abord « ${TAL[id][0]} » dans Technos.`);return tapEQ28(x,y)};

/* commandes de la taverne : de plus en plus grosses */
const orderEQ28=order;order=function(){const r=orderEQ28();if(!s.tav||s.cmd.dur)return r;
 s.cmd.v=[r[0],Math.ceil(r[1]*(1.2+Math.min(1.3,Math.max(0,s.step-3)*.08)))];s.cmd.dur=1;return s.cmd.v};

/* prix : plus chers partout, beaucoup plus sur les îles */
const fois=(o,k,f)=>{if(o[k])o[k]=Math.round(o[k]*f)};
for(const l of LV)fois(l,'prix',s.ile?4:2);
PRIX_ETAGE.forEach((_,i)=>fois(PRIX_ETAGE,i,s.ile?3:1.5));
for(const k in PRIX_MACHINE)fois(PRIX_MACHINE,k,s.ile?3:1.5);
if(s.ile)for(const k in COST)if(k!=='belt')fois(COST,k,3);

/* îles : productions et machines plus lentes ; neige : cultures ; volcan : eau rare */
const TEMPS=Object.fromEntries(Object.entries(T).filter(([,d])=>d.t).map(([k,d])=>[k,d.t]));
function vitesses(){if(!s.ile)return;
 Object.assign(TEMPS,{fermL:a('glace')?5:8,fermP:a('glace')?7:11,roastS:a('lave')?1.5:2.5});
 for(const[k,t]of Object.entries(TEMPS))T[k].t=t*1.6*(s.ile==='neiges'&&(k==='farm'||k==='hop'||k==='houblonf')?1.5:1)*(s.ile==='volcan'&&k==='pump'?2.5:1)}
vitesses();

const hudEQ28=hud;hud=function(){hudEQ28();if(s.ile&&!room)bt.textContent=`${NOMPTS[s.ile]} ${solde()}`};
/* pendant le rattrapage d’un retour, les porteurs iraient à toute vitesse : on les masque */
const drawQ28=draw;draw=function(){if(!window.rattrape)return drawQ28();const c=s.cr;s.cr=[];try{drawQ28()}finally{s.cr=c}};
appliquer();save();nav();hud();
