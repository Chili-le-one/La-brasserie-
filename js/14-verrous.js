
/* ===== Ce que les technologies débloquent ===== */
const VERROU={hop:'brassage',yeast:'brassage',brew:'brassage',torr:'torref',brewA:'torref',stable:'ecurie'};
for(const c of Object.values(s.map))if(VERROU[c.t]&&!s.tal[VERROU[c.t]]){s.tal[VERROU[c.t]]='offert';if(c.t==='torr'||c.t==='brewA')s.tal.brassage??='offert'}
if(s.tl>=2)s.tal.brouettes??='offert';
const nav4=nav;nav=function(){nav4();if(room)return;for(const b of[...$('nav').querySelectorAll('button')])for(const[k,id]of Object.entries(VERROU))if(!a(id)&&b.textContent.startsWith(T[k].n+' ·'))b.remove()};
const tap2=tap;tap=function(x,y){const id=VERROU[tool];if(!room&&id&&!a(id)&&!s.map[x+','+y])return say(`Débloque d’abord « ${TAL[id][0]} » dans Technos.`);return tap2(x,y)};
/* Transport : brouettes à débloquer ; les charrettes viendront avec l'écurie */
const up1=upgrade;upgrade=function(){if(!room){const b=LV[s.tl+1];
 if(b&&b.m===1&&!a('brouettes'))return say('Débloque d’abord « Brouettes » dans Technos.');
 if(b&&b.m===2)return say('Pour les charrettes, construis une écurie et élève un cheval.')}return up1()};
save();nav();
