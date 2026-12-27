/* ===== Volcan, coulées de lave, glacier de montagne, port et bateau ===== */
const volc=()=>s.ile==='volcan';
const trait=(p,larg,col,tirets,dec)=>{g.save();g.lineWidth=larg;g.strokeStyle=col;g.lineCap=g.lineJoin='round';if(tirets){g.setLineDash(tirets);g.lineDashOffset=dec}
 g.beginPath();g.moveTo(...p[0]);for(let i=1;i<p.length-1;i++)g.quadraticCurveTo(...p[i],(p[i][0]+p[i+1][0])/2,(p[i][1]+p[i+1][1])/2);g.lineTo(...p[p.length-1]);g.stroke();g.restore()};
const SPR={};for(const n of['volcan','lave0','lave1','lave2','voilier']){const i=new Image();i.onload=()=>{SPR[n]=i;bgCle=''};i.src='images/'+n+'.png'}
const assombri=()=>`brightness(${1-.35*nuit()})`;
function image(n,x,y,larg){const i=SPR[n];if(!i)return;const h=larg*i.height/i.width;g.save();g.imageSmoothingEnabled=false;g.drawImage(i,x-larg/2,y-h/2,larg,h);g.restore()}
const drawD=draw;draw=function(){drawD();if(!volc()||room||cw<20||ch<20)return;
 MARES.forEach((m,n)=>{if(!mareLibre(m))return;for(const[x,y]of casesMare(m))box(ox+x*S,oy+y*S,S+.5,S+.5,'#3a2c2e');
  const X=ox+(m[0]+1)*S,Y=oy+(m[1]+1)*S;image('lave'+n,X,Y,S*2.5);disc(X,Y,S*.8,`rgba(255,150,40,${.1+.08*Math.sin(time*2+n*2)+.12*nuit()})`)});
 const cx=ox+15.5*S,cy=oy+4*S;g.save();g.filter=assombri();image('volcan',cx,cy,S*7);g.restore();
 disc(cx,cy-S*1.7,S*(.8+.1*Math.sin(time*3)),`rgba(255,122,28,${.2+.15*nuit()})`);
 for(let i=0;i<5;i++){const k=(time*.12+i/5)%1;disc(cx+S*(k*1.6+.2*Math.sin(i*3+time)),cy-S*(2+k*2.6),S*(.2+k*.55),`rgba(150,135,135,${.55*(1-k)})`)}};
const arbreD=tree;tree=function(x,y,u){if(!volc())return arbreD(x,y,u);box(x-u*.45,y-u*3,u*.9,u*3.4,'#17100f');box(x-u*1.6,y-u*2.6,u*1.3,u*.5,'#17100f');box(x+u*.3,y-u*1.8,u*1.3,u*.5,'#17100f');box(x+u*.6,y-u*2.6,u*.5,u,'#17100f')};

/* le glacier se nourrit de la montagne ; un éperon rocheux en offre une sur la première parcelle des neiges */
const montagneD=montagne;
if(s.ile==='neiges'&&!s.eperon){s.eperon=[];for(let x=9;x>5&&s.eperon.length<3;x--)for(let y=5;y<12&&s.eperon.length<3;y++)if(terre(x,y)&&!river(x,y)&&!s.map[x+','+y])s.eperon.push(x+','+y);save()}
montagne=function(x,y){const k=x+','+y;return montagneD(x,y)||s.ile==='neiges'&&!!s.eperon?.includes(k)&&!s.map[k]};
const presMontagne=(x,y)=>{for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++)if(montagne(x+a,y+b))return true;return false};
T.glacier.help='Taille la glace : à poser près d’une montagne.';
const batD=building;
building=function(c,x,y){if(room||c.t!=='glacier')return batD(c,x,y);const u=S/10;
 { /* paroi de glace et blocs taillés */
  for(let i=0;i<9;i++){const w=u*(3+i);box(x-w/2,y-u*9+i*u*1.4,w/2,u*1.5,'#e8fbff');box(x,y-u*9+i*u*1.4,w/2,u*1.5,'#8fcbe6')}
  box(x-u*1.5,y,u*3,u*3.6,'#2d5f80');for(const[a,b]of[[-7,1],[3,2],[5,-1]]){box(x+a*u,y+b*u,u*3.4,u*3,'#2d5f80');box(x+a*u+u*.4,y+b*u+u*.4,u*2.6,u*2.2,'#c4eefc')}}
 };
/* ponton et bateau : peints après la mer, sinon elle les recouvre */
const drawQ=draw;draw=function(){drawQ();if(room||cw<20||ch<20)return;for(const[k,c]of Object.entries(s.map))if(c.t==='port')quai(...xy(k))};
function quai(cx,cy){const u=S/10,x=ox+(cx+.5)*S,y=oy+(cy+.5)*S,[dx,dy]=[[-1,0],[1,0],[0,-1],[0,1]].find(([a,b])=>!terre(cx+a,cy+b))||[-1,0],px=dy?1:0,py=dx?1:0;
 g.save();g.filter=assombri();
 for(let i=0;i<8;i++){const X=x+dx*i*u*2.2,Y=y+dy*i*u*2.2;box(X-u*(px?4:1.2),Y-u*(py?4:1.2),u*(px?8:2.3),u*(py?8:2.3),i%2?'#ac7a4c':'#8a5c38');
  if(i%3===1)for(const k of[-1,1])box(X+px*k*u*4-u,Y+py*k*u*4-u,u*2,u*3,'#46301e')}
 for(const[a,b]of[[-3,-1],[0,1],[-2,2]]){box(x+a*u,y+b*u,u*3,u*3.2,'#3c281c');box(x+a*u+u*.4,y+b*u+u*.4,u*2.2,u*2.4,'#80522e')}
 if(!(s.ile?s.navires?.[s.ile]:s.bateau)){
  const[ex,ey]=[[-2,0],[-2,1],[2,0],[2,1],[-3,1],[-2,2],[-3,2],[-4,2],[3,1]].find(([a,b])=>cy+b>=1&&cx+a>=0&&!terre(cx+a,cy+b)&&!river(cx+a,cy+b))||[dx*2,dy*2];
  image('voilier',x+ex*S,y+ey*S-S*.3+Math.sin(time*2)*u,S*2.4)}
 g.restore()};
/* le port n’a plus de bâtiment : le ponton le remplace */
const batPort=building;building=function(c,x,y){if(!room&&c.t==='port'&&s.map[Math.round((x-ox)/S-.5)+','+Math.round((y-oy)/S-.5)]===c)return;return batPort(c,x,y)};
bgCle='';
