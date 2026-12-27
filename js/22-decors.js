/* ===== Volcan, coulées de lave, glacier de montagne, port et bateau ===== */
const volc=()=>s.ile==='volcan';
const trait=(p,larg,col,tirets,dec)=>{g.save();g.lineWidth=larg;g.strokeStyle=col;g.lineCap=g.lineJoin='round';if(tirets){g.setLineDash(tirets);g.lineDashOffset=dec}
 g.beginPath();g.moveTo(...p[0]);for(let i=1;i<p.length-1;i++)g.quadraticCurveTo(...p[i],(p[i][0]+p[i+1][0])/2,(p[i][1]+p[i+1][1])/2);g.lineTo(...p[p.length-1]);g.stroke();g.restore()};
function coulee(x,y0,y1,depart){const p=depart?[depart]:[];for(let y=y0;y<y1;y++)if(lave(x,y))p.push([ox+(x+.5+(rn(x,y,92)-.5)*.6)*S,oy+(y+.5)*S]);if(p.length<2)return;
 trait(p,S*.95,'#241b1d');trait(p,S*.62,'#b8321a');trait(p,S*.34,'#f2661c');trait(p,S*.14,'#ffc13a',[S*.5,S*.7],-time*S*.35)}
function massif(){const cx=ox+15.5*S,bas=oy+5.6*S,H=S*4.2,u=S/6;
 for(let p=0;p<H;p+=u){const k=p/H,y=bas-H+p,j=i=>(rn(i,Math.round(p/u),93)-.5)*u*2.4,g1=S*(.55+2.5*k*k+.5*k)+j(1),d=S*(.55+2*k*k+.8*k)+j(2);
  box(cx-g1,y,g1,u+.6,'#5d4a4b');box(cx,y,d,u+.6,'#3b2d31');box(cx-g1-u/2,y,u,u+.6,'#1d1517');box(cx+d-u/2,y,u,u+.6,'#1d1517')}
 const h=bas-H;disc(cx,h+u,S*(.85+.08*Math.sin(time*3)),'#ff7a1c33');box(cx-S*.55,h,S*1.1,u*2,'#f2661c');box(cx-S*.3,h+u*.5,S*.6,u,'#ffd04a');
 trait([[cx+S*.2,h+u*2],[cx-S*.2,h+S*1.6],[cx+S*.1,h+S*3],[cx-S,oy+6.5*S]],S*.3,'#f2661c');
 for(let i=0;i<5;i++){const k=(time*.12+i/5)%1;disc(cx+S*(k*1.6+.2*Math.sin(i*3+time)),h-S*k*2.6,S*(.2+k*.55),`rgba(150,135,135,${.55*(1-k)})`)}}
const drawD=draw;draw=function(){drawD();if(!volc()||room||cw<20||ch<20)return;
 for(let y=0;y<42;y++)for(let x=0;x<20;x++)if(lave(x,y))box(ox+x*S,oy+y*S,S+.5,S+.5,'#3a2c2e');
 coulee(14,5,12,[ox+14.5*S,oy+4.5*S]);coulee(15,11,20,[ox+14.5*S,oy+11.5*S]);coulee(4,19,27);massif()};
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
 for(let i=0;i<9;i++){const X=x+dx*i*u*2,Y=y+dy*i*u*2;box(X-u*(px?4:1),Y-u*(py?4:1),u*(px?8:2.1),u*(py?8:2.1),i%2?'#a9764a':'#8a5c38');
  if(i%3===2)for(const k of[-1,1])box(X+px*k*u*4-u,Y+py*k*u*4-u,u*2,u*3,'#4a2f1c')}
 if(s.ile?s.navires?.[s.ile]:s.bateau)return;
 /* à quai sur la première eau libre assez loin du bord haut pour que la voile se voie */
 const[ex,ey]=[[-2,0],[-2,1],[2,0],[2,1],[-3,1],[-2,2],[-3,2],[-4,2],[3,1]].find(([a,b])=>cy+b>=1&&cx+a>=0&&!terre(cx+a,cy+b)&&!river(cx+a,cy+b))||[dx,dy],bx=x+ex*S,by=y+ey*S+Math.sin(time*2)*u;
 for(let i=0;i<4;i++)box(bx-u*(9-i*1.5),by+i*u*1.3,u*(18-i*3),u*1.5,i?'#6e3f22':'#c98b4e');
 box(bx-u*.5,by-u*12,u,u*12,'#3b2616');for(let i=0;i<8;i++)box(bx+u*.8,by-u*11+i*u,u*(2+i),u*1.1,'#f5edd8');box(bx-u*4,by-u*12,u*3.6,u*2,'#c0392b')};
bgCle='';
