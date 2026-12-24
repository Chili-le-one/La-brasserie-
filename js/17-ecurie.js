
/* ===== Écurie : un poulain nourri devient un cheval attelé ===== */
const ecurie=c=>{c.r??={orge:0,eau:0};c.ration??=0;c.p??=0};
function transport(w){return w.cheval?{cap:12+(a('paniers')?2:0),v:2.4*(a('bottes')?1.2:1),m:2}:LV[s.tl]}
function atteler(start){s.cr=s.cr.filter(w=>!w.cheval||s.map[w.cheval]?.t==='stable');
 for(const[k,c]of Object.entries(s.map))if(c.t==='stable'&&c.adulte&&!s.cr.some(w=>w.cheval===k)){const q=[...access(k)][0];if(!q)continue;
  const[x,y]=xy(q);s.cr.push({x:x+.5,y:y+.5,path:[],job:null,carry:null,d:0,anim:0,cheval:k})}}
const step8=step;step=function(G,h,dt){step8(G,h,dt);if(h)return;
 for(const c of Object.values(G))if(c.t==='stable'&&!c.adulte){ecurie(c);c.p+=dt;
  if(c.p>=5&&c.ration<Math.min(c.r.orge,c.r.eau)){c.p=0;if(++c.ration>=8){c.adulte=1;save();say('Le cheval est adulte : sa charrette prend la route.')}}}};
IC['Écurie']=['........oo..','.......obbo.','......obbbeo','.....opbbbbb','.....opbboo.','....opbbbo..','.obbbbbbbo..','obbbbbbbbo..','opbbbbbbbo..','.obo...obo..','.opo...opo..'];
const draw8=draw;draw=function(){draw8();if(room||cw<20||ch<20)return;
 for(const[k,c]of Object.entries(s.map)){if(c.t!=='stable')continue;ecurie(c);const[x,y]=xy(k),[mx,my]=mid(x,y),u=S/16;
  const sorti=c.adulte&&s.cr.some(w=>w.cheval===k);
  if(!sorti){const t=c.adulte?1:.55+.4*c.ration/8,q=u*t;IC['Écurie'].forEach((r,j)=>{for(let i=0;i<12;i++)if(r[i]!=='.')box(mx+S*.15+i*q,my+S*.55-(11-j)*q,q+.4,q+.4,PAL[r[i]])})}
  if(!c.adulte){box(mx-S*.55,my+S*.62,S*1.1,u*3,'#2a170c');box(mx-S*.52,my+S*.62+u*.5,S*1.04*c.ration/8,u*2,'#8fd14f');
   ['orge','eau'].filter(i=>c.r[i]<=c.ration).forEach((i,j)=>{const ax=mx-S*.3+j*S*.5;box(ax-S*.21,my-S*.95,S*.42,S*.42,'#c8432c');box(ax-S*.17,my-S*.91,S*.34,S*.34,'#f6e4b6');art(ICON[i],ax,my-S*.74,S*.32)})}}};
nav();
