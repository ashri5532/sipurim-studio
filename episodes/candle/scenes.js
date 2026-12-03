const SC={};
// ===== candle — POV thriller: בנר הראשון של חנוכה ראית את עצמך בחלון ממול =====
const rays=(c1,c2,cy,col)=>{const g=X.createLinearGradient(0,0,0,H);g.addColorStop(0,c1);g.addColorStop(1,c2);X.fillStyle=g;X.fillRect(0,0,W,H);for(let i=0;i<24;i++){if(i%2)continue;X.fillStyle=col;X.beginPath();X.moveTo(540,cy);const a=i/24*Math.PI*2,b=(i+1)/24*Math.PI*2;X.lineTo(540+Math.cos(a)*2500,cy+Math.sin(a)*2500);X.lineTo(540+Math.cos(b)*2500,cy+Math.sin(b)*2500);X.closePath();X.fill()}};
function fadeIn(d,s,fn){if(d<s)return;X.save();X.globalAlpha=E((d-s)/.35);fn();X.restore()}
const ME=(x,y,s,ex,t,o)=>person(x,y,s,Object.assign({shirt:'#2e86de',skin:'#f2c29a',hair:'#2b1d14',ex:ex},o||{}),t);
// the double: same look, slightly cold tint added after drawing
const TWIN=(x,y,s,ex,t,o)=>ME(x,y,s,ex,t,o);
function flame(x,y,s,t,ph){X.save();X.translate(x,y);X.scale(s,s);const f=1+.12*Math.sin(t*17+(ph||0))+.06*Math.sin(t*31+(ph||0));glow(0,-10,70,'rgba(255,190,80,A)',.55);
 X.fillStyle='#ffb02e';X.beginPath();X.moveTo(0,-46*f);X.bezierCurveTo(18,-20,16,6,0,8);X.bezierCurveTo(-16,6,-18,-20,0,-46*f);X.fill();
 X.fillStyle='#fff3b0';X.beginPath();X.moveTo(0,-26*f);X.bezierCurveTo(8,-12,8,4,0,5);X.bezierCurveTo(-8,4,-8,-12,0,-26*f);X.fill();X.restore()}
// menorah: n = candles lit (from the right, as seen by viewer), shamash in the middle
function menorah(x,y,s,n,t,shamash){X.save();X.translate(x,y);X.scale(s,s);X.fillStyle='#d4a63a';X.strokeStyle='#d4a63a';X.lineWidth=12;X.lineCap='round';
 rr(-70,-20,140,20,8);X.fill();rr(-12,-150,24,140,8);X.fill();
 for(let i=1;i<=4;i++){X.beginPath();X.arc(0,-150,i*38,0,Math.PI);X.stroke()}
 const xs=[-152,-114,-76,-38,38,76,114,152];
 xs.forEach((cx,i)=>{X.fillStyle='#d4a63a';rr(cx-14,-164,28,12,4);X.fill();X.fillStyle='#f4f1ea';rr(cx-8,-214,16,52,4);X.fill()});
 X.fillStyle='#d4a63a';rr(-16,-224,32,14,4);X.fill();X.fillStyle='#f4f1ea';rr(-9,-280,18,58,4);X.fill();
 X.restore();
 const lit=Math.max(0,Math.min(8,n|0));for(let k=0;k<lit;k++){const cx=[152,114,76,38,-38,-76,-114,-152][k];flame(x+cx*s,y-214*s,s,t,k)}
 if(shamash!==false&&n>0)flame(x,y-280*s,s,t,9)}
function nightSky(){const g=X.createLinearGradient(0,0,0,H);g.addColorStop(0,'#050914');g.addColorStop(1,'#16213a');X.fillStyle=g;X.fillRect(0,0,W,H)}
function wall(c){X.fillStyle=c||'#2a2f45';X.fillRect(0,0,W,H);SEED=21;X.fillStyle='rgba(0,0,0,.12)';for(let i=0;i<40;i++){X.fillRect(R()*W,R()*H,140,8)}}
// window with clipped inner drawing; light 0..1 warm glow
function win(cx,cy,w,h,light,inner,frame){X.save();X.fillStyle=frame||'#3b2a1e';rr(cx-w/2-22,cy-h/2-22,w+44,h+44,10);X.fill();
 X.save();X.beginPath();X.rect(cx-w/2,cy-h/2,w,h);X.clip();const g=X.createLinearGradient(0,cy-h/2,0,cy+h/2);g.addColorStop(0,`rgb(${L(11,120,light)|0},${L(20,80,light)|0},${L(38,40,light)|0})`);g.addColorStop(1,`rgb(${L(6,60,light)|0},${L(10,36,light)|0},${L(22,20,light)|0})`);X.fillStyle=g;X.fillRect(cx-w/2,cy-h/2,w,h);
 if(inner)inner();X.fillStyle='rgba(180,210,255,.06)';X.beginPath();X.moveTo(cx-w/2,cy-h/2);X.lineTo(cx-w/2+w*.35,cy-h/2);X.lineTo(cx-w/2,cy-h/2+h*.45);X.fill();X.restore();
 X.fillStyle='#4b3726';rr(cx-w/2-40,cy+h/2+10,w+80,26,8);X.fill();X.restore()}
function building(x,y,w,h,c,lit){X.fillStyle=c;X.fillRect(x,y,w,h);SEED=Math.floor(Math.abs(x)+7);for(let r=0;r<Math.floor(h/150);r++)for(let k=0;k<Math.floor(w/120);k++){const rv=R();X.fillStyle=(lit>0&&rv<lit)?'rgba(255,200,110,.75)':'rgba(10,14,28,.8)';X.fillRect(x+30+k*120,y+40+r*150,60,80)}}
function sign(x,y,s,lines,rot){X.save();X.translate(x,y);X.rotate(rot||0);X.scale(s,s);X.fillStyle='#fffdf2';rr(-300,-150,600,300,12);X.fill();X.strokeStyle='#cfc6a8';X.lineWidth=4;X.stroke();
 X.fillStyle='#c0392b';X.font='900 74px Heebo';X.direction='rtl';X.textAlign='center';X.textBaseline='middle';lines.forEach((l,i)=>X.fillText(l,0,-(lines.length-1)*44+i*88));X.restore()}
function bubble(x,y,w,h,lines,col,tail){X.save();X.fillStyle='#fff';rr(x-w/2,y-h/2,w,h,46);X.fill();X.beginPath();X.moveTo(x+(tail||0)-30,y+h/2-4);X.lineTo(x+(tail||0)+10,y+h/2+80);X.lineTo(x+(tail||0)+40,y+h/2-4);X.fill();
 X.fillStyle=col||'#222';X.font='900 60px Heebo';X.direction='rtl';X.textAlign='center';X.textBaseline='middle';lines.forEach((l,i)=>X.fillText(l,x,y-(lines.length-1)*36+i*72));X.restore()}
function room(c1,c2){const g=X.createLinearGradient(0,0,0,H);g.addColorStop(0,c1);g.addColorStop(.78,c2);g.addColorStop(.78,'#2a1f18');g.addColorStop(1,'#140f0b');X.fillStyle=g;X.fillRect(0,0,W,H)}
function door(x,y,shake,t){const sx=shake?Math.sin(t*60)*shake*10:0;X.save();X.translate(sx,0);X.fillStyle='#3a281a';X.fillRect(x-150,y-640,300,640);X.fillStyle='#6b4f35';X.fillRect(x-130,y-620,260,620);
 X.strokeStyle='#5a412b';X.lineWidth=8;X.strokeRect(x-100,y-580,200,240);X.strokeRect(x-100,y-300,200,240);X.fillStyle='#d4af37';X.beginPath();X.arc(x+95,y-320,16,0,7);X.fill();
 X.fillStyle='#111';X.beginPath();X.arc(x,y-470,10,0,7);X.fill();X.restore();
 X.fillStyle='rgba(255,220,150,.5)';X.fillRect(x-130,y-6,260,6)}
function optCard(x,y,num,txt,col,sc){X.save();X.translate(x,y);X.scale(sc,sc);X.fillStyle=col;rr(-235,-200,470,400,40);X.fill();X.fillStyle='#fff';X.font='900 140px Heebo';X.textAlign='center';X.textBaseline='middle';X.fillText(num,0,-80);X.font='900 50px Heebo';X.direction='rtl';txt.forEach((l,i)=>X.fillText(l,0,50+i*62));X.restore()}
function knockFx(x,y,k){if(k<=0||k>=1)return;X.save();X.globalAlpha=1-k;X.strokeStyle='#fff';X.lineWidth=8;for(let i=0;i<3;i++){X.beginPath();X.arc(x,y,40+k*120+i*30,-.6,.6);X.stroke();X.beginPath();X.arc(x,y,40+k*120+i*30,Math.PI-.6,Math.PI+.6);X.stroke()}X.restore()}

// ===== scenes =====
SC.cover=(t,d)=>{rays('#0b1530','#03050c',1180,'rgba(255,180,80,.07)');
 win(560,1180,620,720,.55,()=>{glow(560,1150,420,'rgba(150,200,255,A)',.18);TWIN(560,1830,1.75,'smile',t);menorah(740,1560,.6,1,t)});
 ME(190,2000,1.55,'shock',t,{armL:2.5,sweat:true,look:1});
 pill('נר ראשון של חנוכה 🕯️',540,280,46,'rgba(0,0,0,.7)','#ffc65a','#ffc65a');
 X.save();const p=1+.03*Math.sin(t*6);X.translate(540,450);X.scale(p,p);X.font='900 124px Heebo';X.direction='rtl';X.textAlign='center';X.textBaseline='middle';X.lineJoin='round';X.lineWidth=24;X.strokeStyle='#000';
 X.strokeText('ראיתי את עצמי',0,0);X.fillStyle='#fff';X.fillText('ראיתי את עצמי',0,0);X.strokeText('בחלון ממול 😨',0,150);X.fillStyle='#ffd34d';X.fillText('בחלון ממול 😨',0,150);X.restore()};
SC.light=(t,d)=>{room('#1c2236','#262c44');
 win(540,860,700,640,0,()=>{nightSky();stars(t);building(220,360,620,900,'#1b2236',.05)});
 ME(540,2020,1.7,'neutral',t,{armR:-1.6});menorah(540,1250,1.0,d>1.4?1:0,t,d>1.0);
 if(d>1.0&&d<1.4)flame(540+140,1250-170,1,t,3);
 fadeIn(d,0,()=>pill('נר ראשון',540,300,58,'rgba(0,0,0,.75)','#ffc65a'))};
SC.across=(t,d)=>{nightSky();stars(t);
 building(-40,520,560,1100,'#151c2e',.0);building(560,380,560,1240,'#1b2236',.0);
 // dark apartment across (always dark)
 const k=d>2.2?1:0;
 X.fillStyle=k?'rgba(255,190,100,.85)':'#05070d';X.fillRect(700,780,160,190);if(k){glow(780,875,220,'rgba(255,180,80,A)',.5);flame(780,950,.6,t,1);flame(800,925,.5,t,2)}
 // my window (left)
 X.fillStyle='rgba(255,190,100,.85)';X.fillRect(220,1040,160,190);glow(300,1135,220,'rgba(255,180,80,A)',.5);flame(300,1210,.6,t,3);flame(320,1185,.5,t,4);
 X.fillStyle='#0d1220';X.fillRect(0,1620,W,300);
 fadeIn(d,.3,()=>tag('אתה',300,980,48,'#7dffb0'));
 fadeIn(d,.9,()=>tag('הדירה שתמיד חשוכה',780,640,46,'#ff6b6b'));
 if(d>3.5){X.save();X.globalAlpha=E((d-3.5)/.3);clockBadge('00:00:00',540,1420,.9);X.restore()}
 if(d>3.5)fadeIn(d,3.5,()=>bigText(['באותה שנייה'],300,104,'#ffd34d'))};
SC.approach=(t,d)=>{wall('#262c44');
 const s=L(.9,1.6,EIO(d/3));
 win(540,900,760,1000,.5,()=>{const g=X.createLinearGradient(0,400,0,1400);g.addColorStop(0,'#3a2c22');g.addColorStop(1,'#1c140f');X.fillStyle=g;X.fillRect(160,400,760,1000);
  X.save();X.globalAlpha=.85;X.filter='brightness(0.25)';TWIN(540,L(1335,1545,EIO(d/3)),s,'neutral',t);X.restore();menorah(540,1330,.7,1,t)});
 fadeIn(d,0,()=>bigText(['אתה מתקרב לחלון'],300,92,'#fff'));
 fadeIn(d,2.1,()=>bigText(['גם הוא.'],1600,130,'#ff6b6b'))};
SC.itsyou=(t,d)=>{wall('#262c44');
 win(540,880,760,1000,.55,()=>{const g=X.createLinearGradient(0,380,0,1380);g.addColorStop(0,'#5a4030');g.addColorStop(1,'#2a1d14');X.fillStyle=g;X.fillRect(160,380,760,1000);glow(540,860,520,'rgba(150,200,255,A)',.15);
  TWIN(540,1650,2.0,'neutral',t);menorah(330,1360,.6,1,t)});
 fadeIn(d,.1,()=>bigText(['זה אתה.'],250,130,'#ffd34d'));
 fadeIn(d,1.1,()=>tag('אותה חולצה ✓',780,1180,50,'#7dffb0'));
 fadeIn(d,2.0,()=>tag('אותה חנוכייה ✓',300,1500,50,'#7dffb0'))};
SC.ahead=(t,d)=>{X.fillStyle='#10162a';X.fillRect(0,0,W,H);
 // two panels: double (right) moves first, you (left) one second later
 const cyc=t%2.6,armD=-.2-2.4*EIO(cl((cyc-.2)/.5)),armM=-.2-2.4*EIO(cl((cyc-1.2)/.5));
 win(780,1000,420,700,.5,()=>{TWIN(780,1402,1.35,'smile',t,{armR:armD})});
 win(300,1000,420,700,.5,()=>{ME(300,1402,1.35,'worried',t,{armR:armM})});
 tag('הוא',780,560,52,'#ff6b6b');tag('אתה',300,560,52,'#7dffb0');
 fadeIn(d,.2,()=>bigText(['הוא לא מחקה אותך'],300,90,'#fff'));
 fadeIn(d,1.6,()=>{pill('מקדים אותך בשנייה ⏱️',540,1530,58,'rgba(0,0,0,.85)','#ffd34d','#ffd34d')})};
SC.note=(t,d)=>{wall('#262c44');
 win(540,880,760,1000,.55,()=>{const g=X.createLinearGradient(0,380,0,1380);g.addColorStop(0,'#5a4030');g.addColorStop(1,'#2a1d14');X.fillStyle=g;X.fillRect(160,380,760,1000);
  const up=E((d-.3)/.6);TWIN(540,1650,2.0,'worried',t,{armL:L(.12,2.9,up),armR:L(-.12,-2.9,up)});menorah(800,1360,.55,1,t);
  if(d>.3){const sy=L(1500,660,up);if(d<2.0){sign(540,sy,1.0,['...'])}else{sign(540,sy,1.0,['אל תפתח','הלילה את הדלת'],Math.sin(t*2)*.02)}}});
 fadeIn(d,.1,()=>bigText(['הוא מרים פתק'],250,104,'#fff'));
 if(d>2.0)fadeIn(d,2.0,()=>pill('⚠️ הלילה',540,1530,64,'rgba(0,0,0,.85)','#ff6b6b','#ff6b6b'))};
SC.knock=(t,d)=>{room('#121628','#1a1f34');door(540,1500,(d>1.55&&d<2.3)||(d>4.6&&d<5.0)?1:0,t);
 knockFx(540,1180,(d-1.55)/.6);knockFx(540,1180,(d-4.6)/.6);
 clockBadge('02:00',540,330,1.0);
 fadeIn(d,1.55,()=>bigText(['טוק טוק טוק'],600,100,'#fff'));
 if(d>3.9)fadeIn(d,3.9,()=>bubble(540,860,700,240,['"זה אני, תפתח"'],'#c0392b',-40));
 if(d>2.5)fadeIn(d,2.5,()=>tag('הקול של אמא',540,1400,52,'#ff7ad9'))};
SC.eilat=(t,d)=>{rays('#3a0610','#0c0204',1100,'rgba(255,77,77,.08)');
 // map pin far south
 X.save();X.translate(540,1050+Math.sin(t*3)*10);X.fillStyle='#ff4d4d';X.beginPath();X.arc(0,-60,80,Math.PI,0);X.lineTo(0,90);X.closePath();X.fill();X.fillStyle='#fff';X.beginPath();X.arc(0,-60,32,0,7);X.fill();X.restore();
 fadeIn(d,0,()=>bigText(['אבל אמא שלך'],420,110,'#fff'));
 fadeIn(d,.6,()=>bigText(['באילת.'],620,170,'#ffd34d'));
 fadeIn(d,.9,()=>pill('350 ק״מ ממך',540,1380,58,'rgba(0,0,0,.8)','#ff6b6b','#ff6b6b'))};
SC.empty=(t,d)=>{wall('#1b2034');
 const off=E((d-2.1)/.5);
 win(540,880,760,1000,.5*(1-off),()=>{X.fillStyle=`rgba(5,7,13,${off})`;X.fillRect(160,380,760,1000);menorah(540,1360,.7,d<2.2?1:0,t)});
 if(d<2.1)fadeIn(d,.1,()=>bigText(['מסתכל לחלון ממול'],250,96,'#fff'));
 else fadeIn(d,2.1,()=>bigText(['החלון חשוך.'],250,110,'#fff'));
 fadeIn(d,3.4,()=>bigText(['הוא כבר לא שם.'],1470,96,'#ff6b6b'))};
SC.msg=(t,d)=>{X.fillStyle='#0b0f1c';X.fillRect(0,0,W,H);glow(540,960,700,'rgba(100,180,255,A)',.15);
 phoneBig(540,980,1.15,()=>{X.fillStyle='#0b141a';X.fillRect(-226,-450,452,900);X.fillStyle='#1f2c34';X.fillRect(-226,-450,452,110);
  X.fillStyle='#e9edef';X.font='900 40px Heebo';X.direction='rtl';X.textAlign='center';X.fillText('אמא ❤️',0,-385);
  X.fillStyle='#8696a0';X.font='700 26px Heebo';X.fillText('02:03',0,-350);
  if(d>2.7)waBubble(-120,'למה אתה לא פותח?',44,E((d-2.7)/.3));if(d>4.2)waBubble(0,'קר לי 🥶',48,E((d-4.2)/.3))},t,d<1.2);
 fadeIn(d,0,()=>pill('הטלפון רוטט 📳',540,230,52,'rgba(0,0,0,.8)','#fff'));};
SC.choice=(t,d)=>{rays('#0b1530','#03050c',900,'rgba(255,180,80,.06)');const k=E(d/.4);X.save();X.globalAlpha=k;pill('מה אתה עושה?',540,280,52,'#ffd34d','#111');
 const p=1+.04*Math.sin(t*6);optCard(785,830,'1',['פותח','את הדלת 🚪'],'#c0392b',d<2.3?p:.9);optCard(295,830,'2',['רץ לדירה','ממול 🏃'],'#2e5bbf',d>2.3?2-p:.9);
 bigText(['כתבו 1 או 2','בתגובות 👇'],1270,80,'#ffd34d');X.restore()};
SC.tag=(t,d)=>{rays('#0b1530','#03050c',900,'rgba(255,180,80,.06)');const k=E(d/.35);X.save();X.globalAlpha=k;
 bigText(['הרוב קובע','את פרק 2'],430,104,'#ffd34d');
 if(d>2.8)fadeIn(d,2.8,()=>bigText(['תייגו את מי','שהייתם מתקשרים','אליו עכשיו 👇'],850,84,'#fff'));
 menorah(540,1560,.8,1,t);X.restore()};
SC.follow=(t,d)=>{rays('#0b1530','#03050c',900,'rgba(255,180,80,.06)');const k=E(d/.35);X.save();X.globalAlpha=k;const p=1+.06*Math.sin(d*7);X.save();X.translate(540,880);X.scale(p,p);X.fillStyle='#fe2c55';rr(-330,-90,660,180,90);X.fill();X.fillStyle='#fff';X.font='900 84px Heebo';X.direction='rtl';X.textAlign='center';X.textBaseline='middle';X.fillText('+ עקבו',0,6);X.restore();bigText(['כדי לא לפספס','את פרק 2'],1110,72,'#fff');X.restore()};
