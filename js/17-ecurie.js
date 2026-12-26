
/* ===== Écurie : un poulain nourri devient un cheval attelé ===== */
/* un pré de 4 cases touchant l'écurie par cheval ; chaque poulain prend un repas par jour pendant 3 jours */
const REPAS=3,CASES_PRE=4,jourJeu=()=>Math.floor((s.heure||0)/240);
function pre(k){const vus=new Set(),file=[k];for(const q of file){const[x,y]=xy(q);for(const[dx,dy]of D){const n=(x+dx)+','+(y+dy);if(!vus.has(n)&&s.plant?.[n]==='p'){vus.add(n);file.push(n)}}}return vus.size}
const ecurie=c=>{c.r??={orge:0,eau:0};c.chevaux??=c.adulte?[{repas:REPAS}]:[];delete c.adulte};
function transport(w){if(w.tav)return[{cap:2,v:1.6,m:0},{cap:3,v:1.7,m:0},{cap:5,v:1.9,m:1},{cap:8,v:2.2,m:1}][['tpan','tbrou','tchar'].filter(a).length];return w.cheval?{cap:12+(a('paniers')?2:0),v:2.4*(a('bottes')?1.2:1),m:2}:LV[s.tl]}
function atteler(start){s.cr=s.cr.filter(w=>{if(!w.cheval)return true;const[k,i]=String(w.cheval).split('#');return s.map[k]?.t==='stable'&&i!==undefined&&s.map[k].chevaux?.[i]?.repas>=REPAS});
 for(const[k,c]of Object.entries(s.map)){if(c.t!=='stable')continue;ecurie(c);c.chevaux.forEach((h,i)=>{const id=k+'#'+i,q=[...access(k)][0];
  if(h.repas<REPAS||!q||s.cr.some(w=>w.cheval===id))return;const[x,y]=xy(q);s.cr.push({x:x+.5,y:y+.5,path:[],job:null,carry:null,d:0,anim:0,cheval:id})})}}
const step8=step;step=function(G,h,dt){step8(G,h,dt);if(h)return;
 for(const[k,c]of Object.entries(G)){if(c.t!=='stable')continue;ecurie(c);
  if(c.chevaux.length<Math.min(3,Math.floor(pre(k)/CASES_PRE))&&c.chevaux.every((h,i)=>h.repas>=REPAS&&s.cr.some(w=>w.cheval===k+'#'+i)))c.chevaux.push({repas:0,jour:-1});
  const jour=jourJeu(),faim=c.chevaux.filter(h=>h.repas<REPAS&&h.jour!==jour);
  if(!c.pause)for(const h of faim){if(c.r.orge<1||c.r.eau<1)break;c.r.orge--;c.r.eau--;h.jour=jour;compter('c','orge');compter('c','eau');
   if(++h.repas===REPAS){save();say('Un cheval est adulte : sa charrette prend la route.')}}
  c.besoin=Math.max(c.chevaux.filter(h=>h.repas<REPAS&&h.jour!==jour).length,c.chevaux.some(h=>h.repas>=REPAS)?2:0)}
 fatigue(dt)};
IC['Écurie']=['........oo..','.......obbo.','......obbbeo','.....opbbbbb','.....opbboo.','....opbbbo..','.obbbbbbbo..','obbbbbbbbo..','opbbbbbbbo..','.obo...obo..','.opo...opo..'];
const draw8=draw;draw=function(){draw8();if(room||cw<20||ch<20)return;
 const enclos=(x,y)=>s.plant?.[x+','+y]==='p'||s.map[x+','+y]?.t==='stable';
 for(const[k,v]of Object.entries(s.plant||{}))if(v==='p'&&!s.map[k]){const[x,y]=xy(k),X=ox+x*S,Y=oy+y*S,u=S/10;box(X,Y,S+.5,S+.5,'#8fbf55');
  for(let j=0;j<9;j++){const a=rn(x,y,40+j)*8+1,b=rn(x,y,60+j)*8+1;box(X+a*u,Y+b*u,u*.5,u*1.2,j%3?'#6f9c3c':'#a9d46a')}
  if(rn(x,y,80)<.2){box(X+u*3,Y+u*4,u*4,u*3,'#d9b44a');box(X+u*3,Y+u*5,u*4,u*.5,'#a8842c')}
  else if(rn(x,y,81)<.2){box(X+u*2.5,Y+u*5,u*5,u*2.5,'#6b4423');box(X+u*3,Y+u*5.4,u*4,u*1.2,'#5d93c4')}
  if(!enclos(x,y-1))box(X,Y,S,u,'#8a5a2e');if(!enclos(x,y+1))box(X,Y+S-u,S,u,'#8a5a2e');if(!enclos(x-1,y))box(X,Y,u,S,'#8a5a2e');if(!enclos(x+1,y))box(X+S-u,Y,u,S,'#8a5a2e');
  for(const d of[0,.45,.9]){if(!enclos(x,y-1))box(X+d*S,Y-u,u,u*3,'#5b3a20');if(!enclos(x,y+1))box(X+d*S,Y+S-u*2.5,u,u*3,'#5b3a20');if(!enclos(x-1,y))box(X-u*.5,Y+d*S,u*2,u,'#5b3a20');if(!enclos(x+1,y))box(X+S-u*1.5,Y+d*S,u*2,u,'#5b3a20')}}
 for(const[k,c]of Object.entries(s.map)){if(c.t!=='stable')continue;ecurie(c);const[x,y]=xy(k),[mx,my]=mid(x,y),u=S/16;
  const vus=new Set([k]),cases=[k];for(const q of cases){const[a,b]=xy(q);for(const[dx,dy]of D){const n=(a+dx)+','+(b+dy);if(!vus.has(n)&&s.plant?.[n]==='p'){vus.add(n);cases.push(n)}}}cases.shift();
  c.chevaux.forEach((h,i)=>{const w=s.cr.find(w=>w.cheval===k+'#'+i);if(w&&!(w.dort>0))return;const[hx,hy]=cases.length?mid(...xy(cases[(i*3+1)%cases.length])):[mx,my],z=u*(.4+.12*h.repas);
   IC['Écurie'].forEach((r,j)=>{for(let n=0;n<12;n++)if(r[n]!=='.')box(hx-z*6+n*z,hy-z*6+j*z,z+.4,z+.4,PAL[r[n]])})});
  const txt=!c.chevaux.length?'pré ?':c.chevaux.map(h=>h.repas<REPAS?h.repas+'/'+REPAS:'✓').join(' ');
  g.font=`700 ${S*.4}px monospace`;g.textAlign='center';g.fillStyle='#000';g.fillText(txt,mx+1,my+S*.9+1);g.fillStyle='#fff';g.fillText(txt,mx,my+S*.9)}};
/* une seule écurie */
const tapE=tap;tap=function(x,y){if(!room&&tool==='stable'&&!s.map[x+','+y]&&Object.entries(s.map).some(([k,c])=>c.t==='stable'&&zoneDe(...xy(k))===zoneDe(x,y)))return say('Une seule écurie par terrain : agrandis son pré.');return tapE(x,y)};
nav();

/* les chevaux s’arrêtent pour manger et se reposer : souvent au début, moins avec les technologies */
function fatigue(dt){const limite=60+(a('ration')?45:0)+(a('box')?60:0);
 for(const w of s.cr){if(!w.cheval)continue;if(w.dort>0){w.dort-=dt;w.repos=Math.max(w.repos||0,w.dort);continue}
  if(w.job){w.effort=(w.effort||0)+dt;continue}
  if((w.effort||0)<limite||w.carry)continue;const c=s.map[String(w.cheval).split('#')[0]];if(!c)continue;
  const nourri=c.r.orge>0;if(nourri){c.r.orge--;compter('c','orge')}w.effort=0;w.dort=w.repos=nourri?20:60}}

/* la nuit, le pré et les chevaux s'assombrissent comme le reste */
const drawN=draw;draw=function(){drawN();const n=nuit();if(room||!n||cw<20||ch<20)return;
 for(const[k,v]of Object.entries(s.plant||{}))if(v==='p'&&!s.map[k]){const[x,y]=xy(k);box(ox+x*S,oy+y*S,S+.5,S+.5,`rgba(14,20,62,${.5*n})`)}};
