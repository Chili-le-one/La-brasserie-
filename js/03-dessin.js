
/* ===== Rasteriseur pixel-art : aucune forme lissée, tout est dessiné pixel par pixel dans le repère du canvas ===== */
function fpoly(P,col){let y0=1e9,y1=-1e9;for(let i=1;i<P.length;i+=2){if(P[i]<y0)y0=P[i];if(P[i]>y1)y1=P[i]}
 const n=P.length/2,H_=g.canvas.height;g.fillStyle=col;
 for(let y=Math.max(0,Math.ceil(y0-.5));y<=Math.min(H_-1,Math.floor(y1-.5));y++){const yc=y+.5,xs=[];
  for(let i=0;i<n;i++){const j=(i+1)%n,ax=P[2*i],ay=P[2*i+1],bx=P[2*j],by=P[2*j+1];if((ay<=yc&&by>yc)||(by<=yc&&ay>yc))xs.push(ax+(yc-ay)/(by-ay)*(bx-ax))}
  xs.sort((a,b)=>a-b);
  for(let i=0;i+1<xs.length;i+=2){const a=Math.ceil(xs[i]-.5),b=Math.ceil(xs[i+1]-.5);if(b>a)g.fillRect(a,y,b-a,1)}}}
function poly(col,...p){const T=g.getTransform(),P=[];for(let i=0;i<p.length;i+=2)P.push(T.a*p[i]+T.c*p[i+1]+T.e,T.b*p[i]+T.d*p[i+1]+T.f);
 g.setTransform(1,0,0,1,0,0);fpoly(P,col);g.setTransform(T)}
function box(x,y,w,h,col,r=0){const T=g.getTransform();
 if(T.b==0&&T.c==0&&T.a>0&&T.d>0){const x1=Math.round(T.a*x+T.e),y1=Math.round(T.d*y+T.f),x2=Math.max(x1+1,Math.round(T.a*(x+w)+T.e)),y2=Math.max(y1+1,Math.round(T.d*(y+h)+T.f));
  g.setTransform(1,0,0,1,0,0);g.fillStyle=col;g.fillRect(x1,y1,x2-x1,y2-y1);g.setTransform(T)}
 else poly(col,x,y,x+w,y,x+w,y+h,x,y+h)}
function oval(x,y,rx,ry,a,col){const P=[],c=Math.cos(a),s=Math.sin(a);for(let i=0;i<20;i++){const t=i/20*6.2832,px=Math.cos(t)*rx,py=Math.sin(t)*ry;P.push(x+px*c-py*s,y+px*s+py*c)}poly(col,...P)}
function disc(x,y,r,col){oval(x,y,r,r,0,col)}
function line(col,w,x1,y1,x2,y2){const T=g.getTransform(),sc=Math.sqrt(Math.abs(T.a*T.d-T.b*T.c))||1;w=Math.max(w,1/sc);
 const dx=x2-x1,dy=y2-y1,l=Math.hypot(dx,dy);if(!l)return;const nx=-dy/l*w/2,ny=dx/l*w/2;poly(col,x1+nx,y1+ny,x2+nx,y2+ny,x2-nx,y2-ny,x1-nx,y1-ny)}
function rect(x,y,w,col,r=0){box(x,y,w,w,col)}

