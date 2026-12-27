/* définitions des îles : chargées juste après le moteur, pour les sauvegardes qui les utilisent */
const MODELES={};
/* ressources : icône, nom */
for(const[i,cle,dessin,nom]of[['glacier','💠',barrel('#9fd8ee'),'eau de glacier'],['houblonf','❄️',sack('#8fd0a0'),'houblon fin'],['houblona','🌿',sack('#2f7d3a'),'houblon aromatique'],['grille','🌰',sack('#4a2a1a'),'orge grillée'],
 ['lager','🟡',barrel('#f2d15a'),'tonneaux de lager'],['pils','⚪',barrel('#f7eaa0'),'tonneaux de pils'],['ipa','🟠',barrel('#e08a2a'),'tonneaux d’IPA'],['stout','⚫',barrel('#2a1a14'),'tonneaux de stout']]){ICON[i]=cle;ART[cle]=dessin;NAME[i]=nom}
const bat=(id,n,c,aide,plus={})=>{T[id]={n,i:ICON[plus.out],c,help:aide,...plus}};
bat('glacier','Glacier','#7fc4de','Eau de glacier, au bord de l’eau.',{t:2,in:[],out:'glacier'});
bat('houblonf','Houblon fin','#6aa878','À poser sur un houblon semé.',{t:4,in:[],out:'houblonf'});
bat('houblona','Houblon arôme','#2f7d3a','À poser sur un houblon semé.',{t:4,in:[],out:'houblona'});
for(const[id,n]of[['brewL','Brasserie lager'],['brewP','Brasserie pils'],['brewI','Brasserie IPA'],['brewS','Brasserie stout'],['torrS','Four à orge']]){T[id]={n,i:ICON[{brewL:'lager',brewP:'pils',brewI:'ipa',brewS:'stout',torrS:'grille'}[id]],c:'#7a3e12',help:`Atelier : ${n}. Touche-le pour entrer.`};OUT.splice(OUT.indexOf('relais'),0,id)}
OUT.splice(OUT.indexOf('relais'),0,'glacier','houblonf','houblona');
/* machines et recettes */
const mach=(id,modele,entrees,sortie,t)=>{T[id]={...T[modele],in:entrees,out:sortie,t:t||T[modele].t,help:`${entrees.join(' + ')} → ${sortie}.`};MODELES[id]=modele};
mach('mashG','mash',['concasse','glacier'],'mout');
mach('boilF','boil',['mout','houblonf'],'houblonne');mach('boilA','boil',['mout','houblona'],'houblonne',4);mach('boilS','boil',['mout','grille'],'houblonne');
mach('fermL','ferm',['houblonne','levure'],'lager',8);mach('fermP','ferm',['houblonne','levure'],'pils',11);mach('fermI','ferm',['houblonne','levure'],'ipa',5);mach('fermS','ferm',['houblonne','levure'],'stout',6);
mach('roastS','roast',['orge'],'grille');
const atelier=(entrees,out,tools)=>({in:entrees,rows:[0,1,4,5],out,tools:['belt',...tools,'del']});
WS.brewL=atelier(['malt','glacier','houblonf','levure'],'lager',['mill','mashG','boilF','fermL']);
WS.brewP=atelier(['malt','glacier','houblonf','levure'],'pils',['mill','mashG','boilF','fermP']);
WS.brewI=atelier(['malt','eau','houblona','levure'],'ipa',['mill','mash','boilA','fermI']);
WS.brewS=atelier(['malt','eau','grille','levure'],'stout',['mill','mash','boilS','fermS']);
WS.torrS={in:['orge'],rows:[2],out:'grille',tools:['roastS','del']};
