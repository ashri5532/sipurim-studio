// ===== nye-storm-msg: POV thriller — סערה בערב סילבסטר, הודעה מהמספר שלך =====
// palette: noir navy/black, cold rain blue, amber station light, alarm red
const RED='#ff4d4d',AMB='#ffb347',ICE='#9fd8ff';
function rain(t,n,a){SEED=9;X.save();X.strokeStyle=`rgba(170,200,255,${a||.35})`;X.lineWidth=3;X.lineCap='round';for(let i=0;i<(n||90);i++){const x=R()*1200-60,sp=1400+R()*900,y=((R()*H+t*sp)%(H+200))-100;X.beginPath();X.moveTo(x,y);X.lineTo(x-18,y+60);X.stroke()}X.restore()}
function lightning(t,ph){const f=Math.sin(t*1.7+(ph||0));if(f>.985){X.fillStyle=`rgba(200,220,255,${(f-.985)*25})`;X.fillRect(0,0,W,H)}}
const HZ=820;
function roadView(t,lit,o){o=o||{};const g=X.createLinearGradient(0,0,0,HZ);g.addColorStop(0,'#03050a');g.addColorStop(1,o.amber?'#1a1410':'#0c1322');X.fillStyle=g;X.fillRect(0,0,W,HZ);
 X.fillStyle='#05070b';X.fillRect(0,HZ,W,H-HZ);
 X.fillStyle='#10141c';X.beginPath();X.moveTo(510,HZ);X.lineTo(570,HZ);X.lineTo(1500,H);X.lineTo(-420,H);X.closePath();X.fill();
 // lane dashes moving towards you
 for(let i=0;i<9;i++){const p=((i/9)+t*.45)%1,y=HZ+1100*p*p,w=3+40*p*p,h=6+160*p*p;X.fillStyle=`rgba(230,230,200,${.15+.6*p})`;X.fillRect(540-w/2,y,w,h)}
 // street lights: lit = how many still on (0..6)
 for(let i=0;i<6;i++){const p=.18+i*.15,side=i%2?1:-1,x=540+side*(70+760*p*p),yb=HZ+1100*p*p,hh=40+620*p*p;const on=i<lit;
  X.strokeStyle='#1c2230';X.lineWidth=2+14*p;X.beginPath();X.moveTo(x,yb);X.lineTo(x,yb-hh);X.lineTo(x-side*hh*.18,yb-hh);X.stroke();
  if(on){glow(x-side*hh*.18,yb-hh,40+260*p,'rgba(255,200,120,A)',.55);X.fillStyle='rgba(255,210,140,.08)';X.beginPath();X.moveTo(x-side*hh*.18,yb-hh);X.lineTo(x-side*hh*.18-200*p,yb+40*p);X.lineTo(x-side*hh*.18+200*p,yb+40*p);X.closePath();X.fill()}}
 // headlights cone
 const hg=X.createLinearGradient(0,H,0,HZ+60);hg.addColorStop(0,'rgba(255,240,190,.32)');hg.addColorStop(1,'rgba(255,240,190,0)');X.fillStyle=hg;X.beginPath();X.moveTo(-100,H);X.lineTo(1180,H);X.lineTo(640,HZ+80);X.lineTo(440,HZ+80);X.closePath();X.fill()}
function carFrame(t,o){o=o||{};// windshield frame + dashboard
 X.fillStyle='#020306';X.fillRect(0,0,W,130);X.beginPath();X.moveTo(0,0);X.lineTo(190,130);X.lineTo(40,1290);X.lineTo(0,1290);X.fill();X.beginPath();X.moveTo(W,0);X.lineTo(W-190,130);X.lineTo(W-40,1290);X.lineTo(W,1290);X.fill();
 // wipers
 const a=-.25+Math.abs(Math.sin(t*1.6))*1.9;[[250,1300],[640,1300]].forEach(([x,y])=>{X.save();X.translate(x,y);X.rotate(-a);X.strokeStyle='#05060a';X.lineWidth=14;X.lineCap='round';X.beginPath();X.moveTo(0,0);X.lineTo(470,0);X.stroke();X.restore()});
 X.fillStyle='#07080c';X.beginPath();X.moveTo(0,1270);X.quadraticCurveTo(540,1190,W,1270);X.lineTo(W,H);X.lineTo(0,H);X.closePath();X.fill();
 X.fillStyle='rgba(120,160,255,.06)';X.fillRect(0,1262,W,6);
 // steering wheel
 X.strokeStyle='#0e1016';X.lineWidth=58;X.beginPath();X.arc(760,1780,330,Math.PI*1.05,Math.PI*1.95);X.stroke();X.strokeStyle='#1a1d26';X.lineWidth=6;X.beginPath();X.arc(760,1780,350,Math.PI*1.08,Math.PI*1.92);X.stroke();
 if(o.clock!==false)dashClock(o.clock||'23:40',300,1370,.8,t)}
function dashClock(txt,x,y,s,t){X.save();X.translate(x,y);X.scale(s,s);X.fillStyle='#000';rr(-170,-62,340,124,18);X.fill();X.strokeStyle='rgba(95,240,255,.5)';X.lineWidth=4;X.stroke();glow(0,0,170,'rgba(95,240,255,A)',.18);
 X.fillStyle='#5ff0ff';X.font='900 92px Heebo';X.direction='ltr';X.textAlign='center';X.textBaseline='middle';X.fillText(txt,0,6);X.restore()}
function gasStation(x,y,s,t,o){o=o||{};X.save();X.translate(x,y);X.scale(s,s);const fl=o.flicker?(Math.sin(t*23)>.75?.55:1):1;
 glow(0,-260,620,'rgba(255,190,110,A)',.32*fl);
 X.fillStyle='#14100c';X.fillRect(-340,-60,680,60);
 // pumps
 [-170,170].forEach(px=>{X.fillStyle='#2b2f3a';rr(px-45,-230,90,170,10);X.fill();X.fillStyle=`rgba(255,220,150,${.8*fl})`;rr(px-30,-210,60,40,6);X.fill();X.strokeStyle='#111';X.lineWidth=7;X.beginPath();X.moveTo(px+45,-170);X.quadraticCurveTo(px+80,-140,px+60,-100);X.stroke()});
 // canopy
 X.fillStyle='#e9e4d8';X.fillRect(-380,-420,760,70);X.fillStyle=`rgba(255,240,200,${.95*fl})`;X.fillRect(-360,-352,720,14);
 X.fillStyle='#2b2f3a';X.fillRect(-300,-350,24,290);X.fillRect(276,-350,24,290);
 const lg=X.createLinearGradient(0,-340,0,-40);lg.addColorStop(0,`rgba(255,235,190,${.35*fl})`);lg.addColorStop(1,'rgba(255,235,190,0)');X.fillStyle=lg;X.fillRect(-360,-340,720,300);
 // sign
 X.fillStyle='#2b2f3a';X.fillRect(430,-560,22,500);X.fillStyle='#111';rr(360,-700,165,150,16);X.fill();X.strokeStyle=AMB;X.lineWidth=5;X.stroke();X.fillStyle=AMB;X.font='900 58px Heebo';X.direction='rtl';X.textAlign='center';X.textBaseline='middle';X.fillText('דלק',442,-622);
 X.restore()}
function shadowMan(x,y,s,t,wave){person(x,y,s,{shirt:'#0b0b10',pants:'#08080c',skin:'#121218',hair:'#08080c',ex:'neutral',armR:wave?-2.6+Math.sin(t*7)*.45:-.12,armL:.12},t)}
function fuelGauge(x,y,s,t){X.save();X.translate(x,y);X.scale(s,s);X.fillStyle='#000';X.beginPath();X.arc(0,0,300,Math.PI,0);X.closePath();X.fill();X.strokeStyle='#1d2433';X.lineWidth=10;X.stroke();
 for(let i=0;i<=8;i++){const a=Math.PI+i/8*Math.PI;X.strokeStyle=i<2?RED:'#cfd8e3';X.lineWidth=i%4?6:12;X.beginPath();X.moveTo(Math.cos(a)*240,Math.sin(a)*240);X.lineTo(Math.cos(a)*280,Math.sin(a)*280);X.stroke()}
 X.fillStyle='#cfd8e3';X.font='900 64px Heebo';X.direction='ltr';X.textAlign='center';X.textBaseline='middle';X.fillText('E',-200,-60);X.fillText('F',200,-60);
 const na=Math.PI+.12+Math.sin(t*9)*.015;X.strokeStyle=RED;X.lineWidth=12;X.lineCap='round';X.beginPath();X.moveTo(0,0);X.lineTo(Math.cos(na)*250,Math.sin(na)*250);X.stroke();X.fillStyle='#333';X.beginPath();X.arc(0,0,26,0,7);X.fill();
 if(Math.sin(t*8)>0){glow(0,-130,90,'rgba(255,170,40,A)',.7);X.fillStyle='#ffaa28';rr(-30,-170,60,80,10);X.fill()}X.restore()}
// phone chat screens
function chatUnknown(a){hdr('מספר לא מוכר','#2a2f3a');X.fillStyle='rgba(255,255,255,.5)';X.font='700 30px Heebo';X.direction='ltr';X.textAlign='center';X.fillText('+972 ••• ••• •••',0,-300);
 if(a>0)waL(-180,['אל תעצור בתחנת','הדלק הבאה.'],40,a)}
function chatUnknown2(a){if(a>0)waL(-20,['אני כבר בפנים.'],40,a)}
function phoneHand(x,y,s,t,glowc){X.save();X.translate(x,y);X.scale(s,s);glow(0,-60,200,glowc||'rgba(159,216,255,A)',.5);X.fillStyle='#111';rr(-60,-160,120,220,18);X.fill();X.fillStyle=glowc?'#ff6b6b':'#9fd8ff';rr(-50,-148,100,190,12);X.fill();X.restore()}

SC.cover=(t,d)=>{raysBg('rgba(255,77,77,.10)','#070b16',540,1080,t);rain(t,70,.3);lightning(t,1.2);
 X.save();X.translate(390,1110);X.rotate(-.07);X.translate(-390,-1110);
 phoneBig(390,1110,.9,()=>{hdr('המספר שלך','#8b1e1e');X.fillStyle='rgba(255,255,255,.55)';X.font='700 30px Heebo';X.direction='rtl';X.textAlign='center';X.fillText('(זה אתה)',0,-300);
  waL(-170,['אל תאמין לו.','תעצור.'],52);waL(50,['אני מחכה','לך שם.'],52)},t,true);X.restore();
 ME(880,2060,1.6,'shock',t,{armL:2.5,armR:-.3,sweat:true,look:-1});
 coverTitle('קיבלת הודעה','מהמספר שלך',360,RED,t);
 pill('23:40 · ערב סילבסטר · סערה',540,600,54,'rgba(0,0,0,.85)','#fff',RED)};
SC.drive=(t,d)=>{roadView(t,6);rain(t,110,.4);lightning(t,0);carFrame(t);
 fadeIn(d,.1,()=>pill('ערב סילבסטר 🎆',540,300,62,'rgba(0,0,0,.82)','#fff',ICE));
 if(d>1.5)fadeIn(d,1.5,()=>pill('לבד. בסערה.',540,470,62,ICE,'#111'))};
SC.blackout=(t,d)=>{const lit=Math.max(0,6-Math.floor(Math.max(0,d-.3)*4.5));roadView(t,lit);rain(t,110,.4);carFrame(t,{clock:d>.8?'--:--':'23:40'});
 if(d>.9)stampT('הכל נכבה',540,420,E((d-.9)/.3),RED,110,-.08);
 if(d>2.7)fadeIn(d,2.7,()=>pill('רק הפנסים שלך 🔦',540,640,60,'rgba(0,0,0,.85)','#fff',AMB))};
SC.buzz=(t,d)=>{roadView(t,0);rain(t,110,.4);carFrame(t,{clock:'--:--'});X.fillStyle='rgba(0,0,0,.35)';X.fillRect(0,0,W,H);
 phoneBig(540,880,1.0,()=>{X.fillStyle='#0b141a';X.fillRect(-226,-450,452,900);X.fillStyle='#fff';X.font='900 92px Heebo';X.direction='ltr';X.textAlign='center';X.textBaseline='middle';X.fillText('23:41',0,-280);
  const k=E((d-.1)/.3);X.save();X.globalAlpha=k;X.fillStyle='rgba(255,255,255,.14)';rr(-200,-140,400,170,26);X.fill();X.fillStyle='#fff';X.font='900 40px Heebo';X.direction='rtl';X.fillText('הודעה חדשה 💬',0,-95);X.fillStyle=ICE;X.font='700 38px Heebo';X.fillText('מספר לא מוכר',0,-35);X.restore()},t,d<2.2);
 if(d>1.4)fadeIn(d,1.4,()=>pill('מספר לא מוכר ❓',540,280,60,'rgba(0,0,0,.85)','#fff',ICE))};
SC.msg1=(t,d)=>{X.fillStyle='#05080f';X.fillRect(0,0,W,H);rain(t,50,.18);glow(540,960,650,'rgba(159,216,255,A)',.12);
 phoneScreen(()=>{chatUnknown(E(d/.35));chatUnknown2(E((d-2.0)/.3))},t,false,1.25);
 if(d>2.1)stampT('אני כבר בפנים',540,1520,E((d-2.1)/.3),RED,84,-.06)};
SC.station=(t,d)=>{roadView(t,0,{amber:true});const z=L(.55,.7,d/3);gasStation(540,HZ+60,z,t);rain(t,110,.4);carFrame(t,{clock:'--:--'});
 fadeIn(d,.1,()=>pill('תחנת דלק ⛽',540,300,62,'rgba(0,0,0,.85)','#fff',AMB));
 if(d>1.3)fadeIn(d,1.3,()=>pill('היחידה שעוד מוארת',540,470,60,AMB,'#111'))};
SC.fuel=(t,d)=>{X.fillStyle='#03050a';X.fillRect(0,0,W,H);glow(540,1050,600,'rgba(255,77,77,A)',.12+.06*Math.sin(t*8));fuelGauge(540,1150,1.25,t);
 fadeIn(d,.2,()=>bigText(['הדלק שלך','כמעט נגמר'],460,104,'#fff'))};
SC.msg2=(t,d)=>{X.fillStyle='#0a0508';X.fillRect(0,0,W,H);rain(t,50,.18);glow(540,960,700,'rgba(255,60,60,A)',.18+.08*Math.sin(t*7));
 phoneScreen(()=>{X.fillStyle='#0b141a';X.fillRect(-226,-450,452,900);X.fillStyle='#fff';X.font='900 92px Heebo';X.direction='ltr';X.textAlign='center';X.textBaseline='middle';X.fillText('23:43',0,-300);
  const k=E((d-.2)/.3);X.save();X.globalAlpha=k;X.fillStyle='rgba(255,255,255,.12)';rr(-200,-200,400,150,26);X.fill();X.fillStyle='rgba(255,255,255,.6)';X.font='700 34px Heebo';X.direction='rtl';X.fillText('מספר לא מוכר',0,-125);X.restore();
  const k2=E((d-1.9)/.3);if(k2>0){X.save();X.globalAlpha=k2;X.translate(0,60);X.scale(k2<1?BK(k2):1,k2<1?BK(k2):1);X.fillStyle='#8b1e1e';rr(-210,-110,420,220,28);X.fill();X.strokeStyle=RED;X.lineWidth=6;X.stroke();X.fillStyle='#fff';X.font='900 44px Heebo';X.direction='rtl';X.fillText('הודעה חדשה מ:',0,-45);X.font='900 64px Heebo';X.fillText('המספר שלך',0,40);X.restore()}
 },t,d>1.9&&d<3,1.2);
 fadeIn(d,.1,()=>pill('הודעה שנייה',540,280,60,'rgba(0,0,0,.85)','#fff',RED))};
SC.msg3=(t,d)=>{X.fillStyle='#0a0508';X.fillRect(0,0,W,H);rain(t,50,.18);glow(540,960,700,'rgba(255,60,60,A)',.16);
 phoneScreen(()=>{hdr('המספר שלך','#8b1e1e');X.fillStyle='rgba(255,255,255,.55)';X.font='700 30px Heebo';X.direction='rtl';X.textAlign='center';X.fillText('(זה אתה)',0,-300);
  waL(-200,['אל תאמין לו.'],44,E(d/.3));waL(-80,['תעצור.'],44,E((d-.95)/.3));waL(40,['אני מחכה לך שם.'],44,E((d-1.7)/.3))},t,false,1.25)};
SC.hand=(t,d)=>{roadView(t,0);rain(t,110,.4);carFrame(t,{clock:'--:--'});X.fillStyle='rgba(0,0,0,.45)';X.fillRect(0,0,W,H);
 ME(540,GY+620,1.9,'shock',t,{sweat:true,armR:-2.1,armL:.3,itemR:()=>{X.save();X.translate(0,150);X.rotate(2.1);phoneHand(0,0,1,t,'rgba(255,90,90,A)');X.restore()}});
 fadeIn(d,.2,()=>pill('אבל הטלפון היה ביד שלך',540,300,58,'rgba(0,0,0,.85)','#fff',RED));
 if(d>1.4)stampT('כל הזמן',540,500,E((d-1.4)/.3),RED,100,-.08)};
SC.approach=(t,d)=>{roadView(t,0,{amber:true});const z=L(.95,1.25,d/4.8);gasStation(540,HZ+330,z,t,{flicker:true});
 if(d>1.4){const k=E((d-1.4)/.6);X.save();X.globalAlpha=k;shadowMan(330,HZ+330,.62*z,t,d>3.4);X.restore()}
 rain(t,110,.4);carFrame(t,{clock:'--:--'});
 fadeIn(d,.1,()=>pill('התחנה מתקרבת',540,300,60,'rgba(0,0,0,.85)','#fff',AMB));
 if(d>1.6)fadeIn(d,1.6,()=>pill('מישהו עומד ליד המשאבה',540,460,56,AMB,'#111'));
 if(d>3.4)stampT('ומנופף לך 👋',540,1450,E((d-3.4)/.3),RED,84,-.06)};
SC.choice=(t,d)=>choiceScene(['עוצר','בתחנה','המוארת'],['ממשיך','לנסוע','בחושך'],t,d,4.6);
SC.comment=(t,d)=>{raysBg('rgba(255,77,77,.06)','#070b16',540,900,t);rain(t,50,.2);const k=E(d/.35);X.save();X.globalAlpha=k;
 pill('1 או 2? 👇',540,420,70,'#ffd34d','#111');bigText(['הרוב בתגובות','קובע מה קורה','בפרק הבא'],760,96,'#fff');
 SEED=4;[[780,'1','#14a44d'],[300,'2','#d63031']].forEach(([x,n,c],i)=>{const p=1+.06*Math.sin(t*6+i*3);X.save();X.translate(x,1300);X.scale(p,p);X.fillStyle=c;rr(-110,-110,220,220,40);X.fill();X.fillStyle='#fff';X.font='900 150px Heebo';X.textAlign='center';X.textBaseline='middle';X.fillText(n,0,8);X.restore()});X.restore()};
SC.tag=(t,d)=>tagScene(['תייגו את החבר','שהיה עוצר','בתחנה ⛽'],t,d);
SC.follow=(t,d)=>followScene(['עקבו כדי לא','לפספס את פרק 2'],t,d);
