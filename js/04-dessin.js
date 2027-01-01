
const tf0=tf;
tf=function(x,y,u,o){tf0(x,y,u,o);const w=o.w||8,x0=x-w/2*u,xi=Math.round(x),yi=Math.round(y);
 for(let i=0;i<14;i++){const a=rn(xi,yi,i+100),b=rn(xi,yi,i+200),py=y-(2.9+b*3.5)*u,m=(b*3.5/3.7)*2.2+.9,px=x0-.9*u+m*u+a*(w+1.8-2*m)*u;
  box(px,py,u*.5,u*.4,i%3?'#00000033':'#7fa13c')}
 for(let i=0;i<7;i++){const a=rn(xi,yi,i+300),b=rn(xi,yi,i+400);box(x0+a*(w-1)*u,y+(.8+b*3.4)*u,u*(.6+a),u*.45,'#00000022')}
 if(o.lantern){const sx=x0+w*u;box(sx,y-1.2*u,u*1.6,u*.3,'#47291b');box(sx+u*1.3,y-1*u,u*1.5,u*1.3,'#8a5a2e');box(sx+u*1.4,y-.9*u,u*1.3,u*.25,'#c08a4c');disc(sx+u*2.05,y-.1*u,u*.4,'#ffd23f')}};
const terrain0=terrain;
terrain=function(x,y,px,py){terrain0(x,y,px,py);if(room||field(x,y)||hops(x,y)||river(x,y))return;const u=S/10,r=rn(x,y,60);
 if(r>.86){const a=px+rn(x,y,61)*S*.8,b=py+rn(x,y,62)*S*.8,c=['#ff5a4a','#ffe45a','#ffffff','#c77ae0'][Math.floor(r*40)%4];box(a,b,u*.5,u*.5,c);box(a+u*.9,b+u*.6,u*.5,u*.5,c)}};

const draw0=draw;
draw=function(){draw0();if(!room||cw<20||ch<20)return;const m=S*.07;
 for(let i=1;i<=5;i++){const t=i*m,c='rgba(35,18,0,.07)';box(ox,oy,W()*S,t,c);box(ox,oy+H()*S-t,W()*S,t,c);box(ox,oy,t,H()*S,c);box(ox+W()*S-t,oy,t,H()*S,c)}
 box(ox,oy,W()*S,H()*S,'rgba(255,165,60,.07)')};
