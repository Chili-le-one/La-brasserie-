
/* ===== Icônes pixel et stocks lisibles ===== */
const IC={
'Bâtiments':['.....oo.....','....orro....','...orrrro...','..orrrrrro..','.orrrrrrrro.','oooooooooooo','.owwwwwwwwo.','.owbbwwoowo.','.owbbwwoowo.','.owwwwwoowo.','.oooooooooo.'],
'Chemin':['....oppo....','....opppo...','.....opppo..','.....opppo..','....opppo...','...opppo....','..opppo.....','..opppo.....','..opppppo...','..opppppppo.'],
'Retirer':['.oo......oo.','orro....orro','.orro..orro.','..orrorrro..','...orrrro...','...orrrro...','..orrorrro..','.orro..orro.','orro....orro','.oo......oo.'],
'Transport':['oo..........','.wwooooooooo','..oWWWWWWWWo','..owwwwwwwo.','...owwwwwo..','....ogggoo..','...ogoooo...','...ogoWogo..','....ogggo...'],
'Ouvriers':MAN.slice(1),coin:['...oooooo...','..oyyyyyyo..','.oyHHyyyyyo.','oyHyyooyyyyo','oyHyyooyyyYo','oyyyyooyyyYo','oyyyyooyyYYo','.oyyyyyyYYo.','..oyYYYYYo..','...oooooo...']};
Object.assign(PAL,{r:'#c8432c',y:'#ffd23f',Y:'#d9962c'});
const URL_IC={};
function icUrl(n){if(!URL_IC[n]){const c=document.createElement('canvas'),R=IC[n],x=c.getContext('2d');c.width=c.height=12;const dy=Math.floor((12-R.length)/2);
 R.forEach((r,j)=>{for(let i=0;i<12;i++)if(r[i]&&r[i]!=='.'){x.fillStyle=PAL[r[i]];x.fillRect(i,j+dy,1,1)}});URL_IC[n]=c.toDataURL()}return URL_IC[n]}
function skin(){for(const b of $('nav').querySelectorAll('button')){const img=b.querySelector('img'),n=Object.keys(IC).find(n=>b.textContent.startsWith(n));if(img&&n){img.src=icUrl(n);img.width=img.height=26}}}
const nav1=nav;nav=function(){nav1();skin()};
const pic0=pic;pic=k=>k==='coin'?`<img src="${icUrl('coin')}" width="22" height="22" alt="" style="vertical-align:middle">`:pic0(k);
const DG=['111101101101111','010110010010111','111001111100111','111001111001111','101101111001001','111100111001111','111100111101111','111001001001001','111101111101111','111101111001111'];
badge=function(cx,cy,item,n,full){const u=Math.max(1.4,S/15),w=u*17,hh=u*9;cy=Math.min(cy,oy+H()*S-hh/2-u);const L=ox;cx=Math.max(L+w/2+u,Math.min(cx,L+W()*S-w/2-u));
 const x=cx-w/2,y=cy-hh/2;box(x-u,y-u,w+2*u,hh+2*u,'#1d1008');box(x,y,w,hh,full?'#c8432c':'#4a2c16');
 box(x+u*.5,y+u*.5,u*8,u*8,'#f6e4b6');art(ICON[item],x+u*4.5,cy,u*8);
 const t=String(n),p=u*1.3,tx=x+u*12.75-(t.length*4-1)*p/2;[...t].forEach((c,i)=>{for(let j=0;j<15;j++)if(DG[+c][j]==='1')box(tx+(i*4+j%3)*p,cy-p*2.5+Math.floor(j/3)*p,p+.3,p+.3,'#fff')})};
document.fonts?.ready.then(()=>hud());hud();nav();
