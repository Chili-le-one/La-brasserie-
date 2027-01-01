
/* ===== Charrettes : sprites pixel-art validés dans l'aperçu (cycle de 4 images, 8 images/s) ===== */
const CS=new Image(),CD=new Image();CS.src='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAALgAAAAaCAYAAAAE55YiAAADoUlEQVR4nO2aP2gTURzHvycZOgRaJFARCodDCUWd6iIUlICTiC6CCmJWM2WoBQeHDgX/4eQccajQqYNrsCB0yuSfEgJKoFBaCZJihuByDsk73728l3v33l3y7vI+S9PLy7vPfe+X995dDrBYLBZZVhbz3rQdZomwvM9MSiQqaSwU4ryymPfS5p82X0Aub2eySnKwsgcnPSM9WYh3uVQEANTqTf89k48hy3kbO4IDA/Fyqeh/Q00eZeiw24cdkNffj//4xzBVQQmymLdxBZ6FQnGXCr77qwdXAMBY96znbVyB06SlUNipEgi6A8CtG3cnLxaRLOZt1FqLJw4A7cMO3KUCgIH4nY3NwDpx78VNrRNw7clHrRx43vR6kGDa2nYW8g7sKE3i7Gd00Sm+lcW8xxZJrd4M7dPmrUaUvHP0hx6/3lPdp9+H7ijFigPhYTwqXdDZJd7VfwrfUz2h5VIRtXpTmIfNm0/ceefof9IkPmme3bvM3b754QvKpSK+to8j92nzFhNX3rnwJvGSRKF8a//W1fIRFcbhr7/c9rwR0CRmPe9AgadJnOaie1b5swDQ+NH1fVXXm5fcc9x+x2HzTj7vQIHzxHcbRyPbbq+e5+50WoXCI4o3wF93Hpz0HNWpXuYi0+Y9ui3uvMcuUXYbR3jzdHA/sbq1E3gtkp9GobBr0YX5OQDwfYGB827jCN3TfmSH4boU15cLwjbktpoONu8BceYdKHBanEiLUJFPolDYk3F1ueCxRcIWy36rI30BNezfI+5CWh3/uN5+bkv1b/MW9h9b3n6B0+I8aYKqfJKFQnvLtosSOkHk9fL+qgcg8EtaGFnKm3XmtZtW3qF3Ucg3Egg/EFniLBQW2pceTdhtppLGvAGMOJuSt7DAWanuaR8L83NGFweBDr172o+tUJIkzXkD/zMvb7w3Km9hgbPTpOhCQhYyWqxvNxwAqKy5XmXN9ehRZX274VTWXA+IPl2yELfa84eobu1ohU6m+HFrWQD41NIfCYF48gbG5ylzPqLAy5v1j4ooT9nzAUg8LksXxrSnGxlExUzcVfwPTnqOzC97su3GkaW8df1FeUbJmTuC77c6TnVrxyOiNLS0yoVDkuy3Og65YOMVCvmr6h02oqiS5bxJuyj9yuYpM2MKlyhEftz7UhZDWGmRnM40DwSLhUWnuAHxQ0hxPLcRd94E2S+lau5J5C2bp0y70Aa80E0bSXhY78mSVm+LxWKxmMo/llfSBBBvOGYAAAAASUVORK5CYII=';CD.src='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAAAiCAYAAADvVd+PAAAB90lEQVR4nO1Zv0tCURg9V95o0BDYHoQYSEMtrYKjNAnSZP9B0NTg2CBB/0G6tDT1D0hD0FJBi6JCUxAaDoYO0XKbfFye7/5+774eekDw+b5zz/m+d+/37kVgjdUGYS8KuSxVIfXGcxL2exr5XvDmwc6mkPzyPhXeTxvfA4Cj3S0KANPvHwDA6fF+KPnm/g1s/NNwQtLOzwDA9UU1lMCDbnzcsPGfAYCzyzutAXTjdQyZxNv4z2gxFQ3pxif5ALyFIXbQxVrhIRgfNCTjyxKQ8WV+dPx7YYZkTUSWgIwvMqTClz0AHf8rvwQieQukuYmu3wJaTEVDuvFJPoCls4DKVlK0F08bf+ksINtry5B2vg/2ZKV6ygry2c9/1V+aATwTScCFfiRNkIdGrYhGrRinhLW+sAC2CTy+fuLj69eY70JfWADTBAq5LK2X8v51vZQ3ms4u9EMLEFUCpnCpH2sPSAPWBYhz8IfhBK1OP04Ja31hAUwT6I3nhOW1On3u9jVpfa6pYNPRTYBtZCYFcKUvnAH1Uh5sN3YNF/rCrbAtklz/qvqxLQFKKb06OQQAnN8+gxDidAmo6nOXQHc086dgdzTT0QYA7G1vhH5XhSt9bgFsEwCASrmKStnsX6Sk9VHIZemg3aSDdtPoPL8Yw4abpH40A1jChf4fAoictDXDCsoAAAAASUVORK5CYII=';
const ov=document.createElement('canvas'),og=ov.getContext('2d'),CQ=[];
ov.style.cssText='background:transparent;position:absolute;pointer-events:none;image-rendering:pixelated;image-rendering:crisp-edges;z-index:2';
document.body.style.position='relative';document.body.appendChild(ov);
cart=function(k,x,y,d,m,f){CQ.push([k,x,y,d,m,f])};
const draw1=draw;
draw=function(){CQ.length=0;draw1();
 const R=cv.getBoundingClientRect(),r2=32/Math.max(S,1),bw=Math.max(1,Math.round(R.width*r2)),bh=Math.max(1,Math.round(R.height*r2));
 if(ov.width!=bw||ov.height!=bh){ov.width=bw;ov.height=bh}
 const BR=document.body.getBoundingClientRect();ov.style.left=R.left-BR.left+'px';ov.style.top=R.top-BR.top+'px';ov.style.width=R.width+'px';ov.style.height=R.height+'px';
 og.setTransform(1,0,0,1,0,0);og.clearRect(0,0,bw,bh);og.imageSmoothingEnabled=false;
 const f=Math.floor(time*8)%4,bob=f%2?-1:0;CQ.sort((a,b)=>a[2]-b[2]);
 for(const[k,x,y,d,m,w]of CQ){const X=Math.round(x*r2),Y=Math.round(y*r2);
  if(m!=null){walker(k,X,Y,d,m,w);continue}
  if(d%2==0){const dx=X-23,dy=Y-14;og.save();og.translate(d==2?X:X,Y);if(d==2)og.scale(-1,1);if(typeof IMG!=='undefined'&&IMG.charrette){const w=IMG.charrette.width/2;og.imageSmoothingEnabled=true;og.drawImage(IMG.charrette,(f%2)*w,0,w,IMG.charrette.height,-23,-14,46,26)}else og.drawImage(CS,f*46,0,46,26,-23,-14,46,26);og.restore()}
  else{og.save();og.translate(X,Y);if(d==3)og.scale(1,-1);og.drawImage(CD,f*16,0,16,34,-8,-17,16,34);og.restore()}
  const cx=d%2==0?X+(d==2?14:-14):X,cy=d%2==0?Y-8+bob:Y+(d==3?8.5:-8.5),gm=g;g=og;og.setTransform(1,0,0,1,0,0);
  try{if(k)art(ICON[k],cx,cy,11)}catch(e){}g=gm}}
