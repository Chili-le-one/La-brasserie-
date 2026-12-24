
/* ===== Habillage « village pixel-art » : palette vive, maisons à colombages, rivière sableuse ===== */
const rn=(a,b,k)=>{const v=Math.sin(a*127.1+b*311.7+k*74.7)*43758.5453;return v-Math.floor(v)};
const ss=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)};
function terrain(x,y,px,py){const u=S/10;
 if(room){box(px,py,S+.5,S+.5,(x+y)%2?'#c48a5a':'#cd9564');box(px,py,S,1.5,'#f0c8a2aa');box(px+(y%2?S*.3:S*.7),py,1.5,S,'#f0c8a2aa');return}
 if(field(x,y)){box(px,py,S+.5,S+.5,'#c58d44');barley(px,py,u,x,y);const e=u*.9,fr='#8a5a2e';
  if(!field(x-1,y))box(px,py,e,S+.5,fr);if(!field(x+1,y))box(px+S-e,py,e+.5,S+.5,fr);if(y==0)box(px,py,S+.5,e,fr);if(y==3)box(px,py+S-e,S+.5,e+.5,fr);return}
 if(hops(x,y)){box(px,py,S+.5,S+.5,'#4f8f33');hopyard(px,py,u,x);return}
 box(px,py,S+.5,S+.5,'#6cb046');
 for(let i=0;i<7;i++){const a=rn(x,y,i),b=rn(y,x,i+9),c=rn(x+i,y,3),z=u*(1+(c>.6));box(px+a*S*.9,py+b*S*.9,z,z,c<.5?'#5a9d3a':'#88c85a')}
 if(rn(x,y,50)>.8){const a=px+rn(x,y,51)*S*.8,b=py+rn(x,y,52)*S*.8;box(a,b,u*.6,u*1.6,'#468a2c');box(a+u,b-u*.5,u*.6,u*2,'#468a2c')}}

function tf(x,y,u,o){const w=o.w||8,x0=x-w/2*u,W2=w*u,B=(X,Y,ww,hh,c,r=0)=>box(x0+X*u,y+Y*u,ww*u,hh*u,c,r*u),T='#47291b';
 oval(x+u,y+u*4.7,u*(w/2+.8),u*1.4,0,'#0004');
 if(o.chim){B(w-2.4,-9,1.7,6.5,'#c8583e');B(w-2.4,-9,.5,6.5,'#a8432e');B(w-2.7,-9.6,2.3,.9,'#8d8d88')}
 B(0,.6,w,4,'#b4b2a8');for(let r=0;r<3;r++){B(0,1.5+r*1.15,w,.2,'#8a887f');for(let k=0;k+(r%2)<w-.3;k+=2)B(k+(r%2),1.5+r*1.15,.2,1.15,'#8a887f')}B(w-1,.6,1,4,'#00000026');
 B(0,-3,w,3.6,'#fff4d8');B(w-1,-3,1,3.6,'#0000001c');
 B(0,-3,w,.5,T);B(0,-1.2,w,.4,T);B(0,.2,w,.5,T);for(const v of[0,w/3,2*w/3,w-.45])B(v,-3,.45,3.6,T);
 for(let k=0;k<3;k++){const cx=w/3*k+w/6;B(cx-.8,-2.5,1.6,1.1,'#5a3524');B(cx-.6,-2.35,1.2,.8,'#7b4b30');
  if(k!=1){const a=x0+(w/3*k+.4)*u,b=x0+(w/3*(k+1)-.2)*u;line(T,u*.3,a,y-.8*u,b,y+.2*u);line(T,u*.3,b,y-.8*u,a,y+.2*u)}else{B(cx-.7,-.9,1.4,.9,'#5a3524')}}
 poly(o.roof,x0-.9*u,y-2.9*u,x0+W2+.9*u,y-2.9*u,x0+W2-1.3*u,y-6.6*u,x0+1.3*u,y-6.6*u);
 poly(o.rd,x,y-2.9*u,x0+W2+.9*u,y-2.9*u,x0+W2-1.3*u,y-6.6*u,x,y-6.6*u);
 for(let r=1;r<4;r++){const tl=r*.9/3.7,yy=y-(2.9+r*.9)*u;line('#00000030',u*.2,x0-.9*u+2.2*u*tl,yy,x0+W2+.9*u-2.2*u*tl,yy)}
 B(-.9,-3.1,w+1.8,.45,o.rd);B(1.3,-6.9,w-2.6,.4,o.rd);
 B(w/2-1.2,2,2.4,2.6,'#703f22',.5);B(w/2-.1,2,.2,2.6,'#3e2212');
 if(o.lantern){B(w/2+1.8,1.4,.7,.9,'#ffd24a',.2);B(w/2+1.5,1.2,1,.2,T)}
 if(o.barrels){B(.6,3.2,1.4,1.4,'#8a5a2e',.4);B(2.2,3.4,1.2,1.2,'#8a5a2e',.4);B(w-2,3.3,1.4,1.3,'#8a5a2e',.4)}
 if(o.smoke)smoke(x0+(w-1.55)*u,y-9.8*u,u)}
function outdoor(t,x,y){const u=S/10;
 if(t=='farm')tf(x,y,u,{roof:'#e8b93f',rd:'#c8962c',w:7.6,barrels:1});
 else if(t=='hop')tf(x,y,u,{roof:'#58a63e',rd:'#3f862c',w:7.6});
 else if(t=='yeast')tf(x,y,u,{roof:'#a07fcb',rd:'#7f5faa',w:7,lantern:1});
 else if(t=='pump'){tf(x-u*.8,y,u,{roof:'#b0683c',rd:'#8a4d2a',w:5.4});const wx=x+u*2.6,wy=y+u*1.8;disc(wx,wy,u*3,'#6e4a26');disc(wx,wy,u*2.2,'#d1a870');
  for(let i=0;i<4;i++){const a=time*2+i*.785;line('#6e4a26',u*.5,wx-Math.cos(a)*u*3,wy-Math.sin(a)*u*3,wx+Math.cos(a)*u*3,wy+Math.sin(a)*u*3)}disc(wx,wy,u*.7,'#3a2614')}
 else if(t=='stable')tf(x,y,u,{roof:'#b8913f',rd:'#8a6a2a',w:11,barrels:1});
 else if(t=='torr')tf(x,y,u,{roof:'#5a453c',rd:'#3d2e28',w:8.6,chim:1,smoke:1});
 else if(t=='brewA')tf(x,y,u,{roof:'#e8882a',rd:'#b5621a',w:9.6,chim:1,smoke:1,barrels:1,lantern:1});
  else if(t=='house')tf(x,y,u,{roof:'#5a82b8',rd:'#41649a',w:8.6,chim:1,smoke:1,barrels:1});
 else tf(x,y,u,{roof:'#e0553a',rd:'#bb3d28',w:9.2,chim:1,smoke:1,lantern:1,barrels:1})}
function depot(){const x=ox+4*S,y=oy+7*S,u=S/8;tf(x,y-u*.6,u,{roof:'#e0553a',rd:'#bb3d28',w:14,chim:1,smoke:1,lantern:1});
 line('#47291b',u*.3,x-u*4.5,y-u*7.2,x-u*4.5,y-u*10.6);poly('#ffd23f',x-u*4.4,y-u*10.6,x-u*1.6,y-u*9.7,x-u*4.4,y-u*8.8);
 art(ICON.mout,x-S*.75,y+S*.62,S*.5);art(ICON.malt,x+S*.62,y+S*.66,S*.46);art(ICON.mout,x+S*.85,y+S*.56,S*.42);}
function tree(x,y,u){oval(x+u,y+u*.4,u*3.2,u*1.1,0,'#0003');box(x-u*.45,y-u*3,u*.9,u*3.4,'#5b3a24');
 oval(x,y-u*5.2,u*3,u*2.4,0,'#3f8a3a');oval(x-u*1.8,y-u*3.8,u*2.3,u*1.5,0,'#4d9d41');oval(x+u*1.8,y-u*3.6,u*2.2,u*1.4,0,'#4d9d41');oval(x-u*.5,y-u*6,u*2,u*1.3,0,'#70c050')}
function rock(x,y,u){oval(x,y,u*2.2,u*1.4,0,'#8b8f94');oval(x-u*.3,y-u*.3,u*1.6,u*.9,0,'#b4b8bc')}
const bg=document.createElement('canvas');let bgCle='',bgT=0;
function draw(){if(cw<20||ch<20)return;S=Math.min((cw-8)/W(),(ch-8)/H());ox=(cw-W()*S)/2;oy=(ch-H()*S)/2;if(!room)zoomer();g.clearRect(0,0,cw,ch);
 const V=room?0:view*10,RX=ox;ox-=V*S;const fond=()=>{for(let y=0;y<H();y++)for(let x=V;x<V+W();x++){terrain(x,y,ox+x*S,oy+y*S)}
 if(!room){const o=ox;ox=RX;stream();ox=o}
 if(!room)for(let y=0;y<H();y++)for(let x=V;x<V+W();x++){const k=x+','+y;if(grid()[k]||river(x,y)||isHub(x,y)||field(x,y)||hops(x,y))continue;const r=rn(x,y,7),[mx,my]=mid(x,y);
  if(bank(x,y)){if(r>.7)rock(mx+S*.1,my+S*.25,S/10)}else if(r>.9)tree(mx,my+S*.3,S/10)}};
 if(room)fond();else{const cle=[cw,ch,S,ox,oy,s.z,cv.width,Object.keys(s.map).length].join(),t=performance.now();
  if(cle!==bgCle||t-bgT>60+100*(s.z||1)){bgCle=cle;bgT=t;bg.width=cv.width;bg.height=cv.height;const vrai=g;g=bg.getContext('2d');g.setTransform(vrai.getTransform());g.imageSmoothingEnabled=false;fond();g=vrai}
  g.save();g.setTransform(1,0,0,1,0,0);g.drawImage(bg,0,0);g.restore()}
 const list=Object.entries(grid()).filter(([k])=>room||inView(+k.split(',')[0])).map(([k,c])=>[...mid(...k.split(',').map(Number)),c]);
 roads(list);
 for(const[mx,my,c]of list){g.save();g.translate(mx,my);g.rotate(c.d*Math.PI/2);
  if(c.t=='belt'){g.restore()}
  else{g.restore();building(c,mx,my);}}
 for(const[mx,my,c]of list)if(c.item){const o=(c.p-.5)*S;cart(c.item,mx+D[c.d][0]*o,my+D[c.d][1]*o,c.d)}
 if(room)drawWorkers(room);else if(window.drawPorters)drawPorters();
 if(sel){const[x,y]=sel.split(',').map(Number);g.strokeStyle='#fff';g.lineWidth=3;g.strokeRect(ox+x*S,oy+y*S,S,S)}
 if(room){for(const[r,x,y]of[...ports(room),[WS[room.t].out,...EXIT]]){const[mx,my]=mid(x,y),end=x>0;rect(mx-S/2,my-S/2,S,end?'#d99a20':'#4a3822',S*.15);icon(ICON[r],mx,my,S*.55);}}
 else if(!view)depot()}
