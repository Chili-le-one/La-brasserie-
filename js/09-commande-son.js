
/* ===== Jauge de commande, son de récompense ===== */
const prog=document.createElement('div');prog.id='prog';prog.innerHTML='<i></i>';document.querySelector('header').appendChild(prog);
let AC=null,lastOrder=order().join()+'|';
addEventListener('pointerdown',()=>{try{AC??=new AudioContext();AC.resume()}catch(e){}});
function chime(){if(!AC)return;[660,880,1320].forEach((f,i)=>{const o=AC.createOscillator(),v=AC.createGain(),t=AC.currentTime+i*.09;o.type='square';o.frequency.value=f;v.gain.setValueAtTime(.05,t);v.gain.exponentialRampToValueAtTime(.001,t+.18);o.connect(v).connect(AC.destination);o.start(t);o.stop(t+.2)})}
const hud0=hud;hud=function(){hud0();const[,n]=order(),now=order().join()+'|';prog.hidden=!!room;prog.firstChild.style.width=Math.min(100,100*s.done/n)+'%';if(now!==lastOrder){lastOrder=now;chime()}};
const up0=upgrade;upgrade=function(){const c=s.coins;up0();if(s.coins<c)chime()};
document.fonts?.ready.then(()=>hud());hud();
