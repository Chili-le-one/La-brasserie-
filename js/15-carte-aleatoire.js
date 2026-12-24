
/* ===== Terrains 1 à 3 générés à partir d'une graine propre à chaque partie ===== */
const GEO=[];
function generer(graine){let a=graine>>>0;
 const hasard=()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 const entre=(m,n)=>m+Math.floor(hasard()*(n-m+1)),melange=l=>l.map(v=>[hasard(),v]).sort((p,q)=>p[0]-q[0]).map(p=>p[1]);
 /* le terrain 1 porte la route de la taverne : ni coude ni étang sur la ligne 10 */
 const t1=hasard()<.65?'v':'lac',types=[null,t1,...melange(['h',t1==='v'?'lac':'v',hasard()<.5?'h':'v'])];
 for(let z=1;z<4;z++){const type=types[z],G={type,lacs:[]};
  if(type==='lac'){const n=entre(1,2);for(let i=0;i<n;i++){const rx=entre(12,17)/10,ry=entre(12,19)/10;
    G.lacs.push([entre(3,6)+.5,n>1?(i?(z===1?6.5:10):3)+.5:entre(4,z===1?5:9)+.5,rx,Math.min(ry,z===1?2.6:3)])}}
  else{const long=type==='v'?14:10,c0=entre(3,5),coudes=[];let pos=c0,u=entre(1,3);
   while(u<=(z===1&&type==='v'?6:long-3)&&coudes.length<2){const d=(pos<=2?1:pos>=6?-1:hasard()<.5?-1:1)*entre(1,2);coudes.push([u,d]);pos+=d;u+=entre(3,5)}
   const base=c0+.5+(type==='h'?entre(0,3):0);G.f=v=>coudes.reduce((s,[y,d])=>s+d*lisse((v-y)/2),base)}
  GEO[z]=G;
  CHAMPS[z]=[[],[]]}}
const riv0=river,pont0=pont;
river=function(x,y){if(x<0||y<0||x>=20||y>=28)return false;const z=zoneDe(x,y);if(!z)return riv0(x,y);
 const G=GEO[z],X=x%10,Y=y%14;if(G.type==='v')return X===Math.floor(G.f(Y+.5));if(G.type==='h')return Y===Math.floor(G.f(X+.5));
 return G.lacs.some(([cx,cy,rx,ry])=>((X+.5-cx)/rx)**2+((Y+.5-cy)/ry)**2<1)};
pont=function(x,y){if(!river(x,y))return null;const z=zoneDe(x,y);if(!z)return pont0(x,y);const G=GEO[z];if(G.type==='lac')return null;
 const u=G.type==='v'?y%14:x%10;return Math.abs(G.f(u+.02)-G.f(u+.98))<.01?(G.type==='v'?'h':'v'):null};
stream=function(){const st=1/g.getTransform().a,NZ=s.z>2?4:s.z>1||s.tav?2:1;
 for(let z=0;z<NZ;z++){const x0=ox+(z%2)*10*S,y0=oy+Math.floor(z/2)*14*S,G=z?GEO[z]:{type:'v',f:RIV[0]};g.save();g.beginPath();g.rect(x0,y0,10*S,14*S);g.clip();
  for(const[hw,col]of[[.73,'#ebcf94'],[.56,'#3f9fd4'],[.35,'#3790c8']]){
   if(G.type==='v')for(let p=0;p<14*S;p+=st)box(x0+(G.f(p/S)-hw)*S,y0+p,2*hw*S,st,col);
   else if(G.type==='h')for(let p=0;p<10*S;p+=st)box(x0+p,y0+(G.f(p/S)-hw)*S,st,2*hw*S,col);
   else for(const[cx,cy,rx,ry]of G.lacs){const a=rx+hw-.56,b=ry+hw-.56;for(let p=-b*S;p<b*S;p+=st){const w=a*Math.sqrt(1-(p/S/b)**2);box(x0+(cx-w)*S,y0+cy*S+p,2*w*S,st,col)}}}
  for(let j=0;j<18;j++){const t=(j*.8+time*.16)%14,w=.25+.3*rn(j,3,4),col=j%3?'#a9e0f2':'#6fc0e6';
   if(G.type==='v')box(x0+(G.f(t)+(rn(j,1,2)-.5)*.5-w/2)*S,y0+t*S,S*w,S*.055,col);
   else if(G.type==='h')box(x0+(t%10)*S,y0+(G.f(t%10)+(rn(j,1,2)-.5)*.5)*S,S*w,S*.055,col);
   else{const[cx,cy,rx,ry]=G.lacs[j%G.lacs.length];box(x0+(cx+(rn(j,5,6)-.5)*rx)*S,y0+(cy+(rn(j,7,8)-.5)*ry+Math.sin(time+j)*.1)*S,S*w,S*.055,col)}}
  g.restore()}};
s.graine??=1+Math.floor(Math.random()*2e9);generer(s.graine);
/* ancienne partie : les constructions des terrains redessinés sont remboursées */
if(!(s.lay>=3)){for(const[k,c]of Object.entries(s.map)){const[x,y]=xy(k);if((x>9||y>13)&&!c.fix){s.coins+=c.t==='belt'?c.paid||0:COST[c.t]||0;delete s.map[k]}}
 s.cr=[];s.lay=3;coudre();save()}
NOMS.splice(0,3,...[1,2,3].map(z=>({v:'vallée',h:'rivière en travers',lac:'pays des étangs'})[GEO[z].type]));
bgCle='';hud();
