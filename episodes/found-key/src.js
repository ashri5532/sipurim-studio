// ===== found-key: בעיר שלנו, מה שמוצאים ברחוב הופך לשלך =====
function streetDay(t){sky('#7fc4ef','#d8eef9');city(t,true)}
function ebike(x,y,s,t){X.save();X.translate(x,y);X.scale(s,s);X.strokeStyle='#222';X.lineWidth=14;[-110,110].forEach(w=>{X.beginPath();X.arc(w,-60,60,0,7);X.stroke()});X.strokeStyle='#2ecc71';X.lineWidth=16;X.beginPath();X.moveTo(-110,-60);X.lineTo(-20,-170);X.lineTo(90,-170);X.lineTo(110,-60);X.moveTo(-20,-170);X.lineTo(0,-60);X.lineTo(-110,-60);X.stroke();X.fillStyle='#111';rr(-60,-200,80,24,10);X.fill();X.fillStyle='#2c3e50';rr(-40,-130,60,60,10);X.fill();X.fillStyle='#ffd34d';X.font='900 40px Heebo';X.textAlign='center';X.fillText('⚡',-10,-88);X.restore()}
function watch(x,y,s,t){X.save();X.translate(x,y);X.scale(s,s);glow(0,0,220,'rgba(255,215,90,A)',.5+.2*Math.sin(t*6));X.fillStyle='#c9a227';rr(-50,-200,100,400,30);X.fill();X.fillStyle='#e8c547';X.beginPath();X.arc(0,0,110,0,7);X.fill();X.fillStyle='#0b3d2e';X.beginPath();X.arc(0,0,88,0,7);X.fill();
 X.strokeStyle='#fff';X.lineWidth=8;X.lineCap='round';X.beginPath();X.moveTo(0,0);X.lineTo(Math.cos(t)*60,Math.sin(t)*60);X.moveTo(0,0);X.lineTo(0,-50);X.stroke();X.fillStyle='#ffd34d';for(let i=0;i<12;i++){const a=i/12*Math.PI*2;X.beginPath();X.arc(Math.cos(a)*74,Math.sin(a)*74,5,0,7);X.fill()}X.restore()}
function aptInside(t){roomBg(['#f3e6cf','#e9d5b2'],['#b08a5e','#7d5f3d']);
 X.fillStyle='#fff';rr(120,300,840,760,20);X.fill();const g=X.createLinearGradient(0,330,0,1030);g.addColorStop(0,'#5dade2');g.addColorStop(.55,'#aed6f1');g.addColorStop(.55,'#1f77b4');g.addColorStop(1,'#145a8a');X.fillStyle=g;X.fillRect(150,330,780,700);
 X.fillStyle='rgba(255,255,255,.6)';for(let i=0;i<6;i++){X.fillRect(200+i*120+Math.sin(t*2+i)*20,760+i%3*60,70,6)}glow(760,440,140,'rgba(255,240,180,A)',.9);X.fillStyle='#fff6c8';X.beginPath();X.arc(760,440,50,0,7);X.fill();
 X.strokeStyle='#fff';X.lineWidth=18;X.beginPath();X.moveTo(540,300);X.lineTo(540,1060);X.stroke();X.fillStyle='#3d5a80';rr(130,1220,420,170,40);X.fill();rr(130,1160,90,230,30);X.fill();X.fillStyle='#1b9c85';X.beginPath();X.arc(900,1300,70,0,7);X.fill();X.fillStyle='#8a5a34';X.fillRect(885,1330,30,90)}
SC.cover=(t,d)=>{raysBg('rgba(255,210,80,.10)','#1a1206',540,1150,t);
 keyProp(520,1120,2.2,-.25+Math.sin(t*2)*.06,t);ME(840,2000,1.7,'shock',t,{armL:2.4,armR:-.4});
 coverTitle('בעיר שלנו,','מה שמוצאים — שלך',360,'#ffd34d',t);
 pill('ומצאתי מפתח לדירה 😳',540,660,60,'rgba(0,0,0,.82)','#fff','#ffd34d')};
SC.law=(t,d)=>{X.fillStyle='#14100a';X.fillRect(0,0,W,H);glow(540,900,700,'rgba(255,200,90,A)',.25);
 X.save();X.translate(540,900);X.rotate(-.5+E(d/.4)*.5);X.fillStyle='#8a5a34';rr(-60,-40,320,80,20);X.fill();X.fillStyle='#5a3b24';rr(-140,-110,160,220,30);X.fill();X.restore();
 stampT('ככה החוק',540,1250,E((d-.35)/.3),'#ffd34d',110,-.08)};
SC.bike=(t,d)=>{streetDay(t);const k=E(d/.8);person(L(-200,380,k),GY+260,1.2,{shirt:'#e67e22',skin:'#d9a07a',hair:'#111',ex:'smile',walk:k<1},t);ebike(L(-80,640,k),GY+250,1.5,t);
 pill('השכן מצא אופניים חשמליים',540,300,54,'rgba(0,0,0,.78)','#fff');if(d>1.3)stampT('שלו!',800,700,E((d-1.3)/.3),'#2ecc71',90)};
SC.rolex=(t,d)=>{raysBg('rgba(255,215,90,.08)','#0f1220',540,820,t);watch(540,820,1.6*(d<.4?BK(d/.4):1),t);
 person(540,GY+330,1.3,{shirt:'#8e44ad',skin:'#f2c29a',hair:'#6b4a2b',ex:'smile',armR:-2.6},t);pill('חבר שלי מצא רולקס',540,300,56,'rgba(0,0,0,.78)','#ffd34d')};
SC.found=(t,d)=>{streetDay(t);ME(380,GY+280,1.3,d<1?'neutral':'shock',t,{look:1,armR:d>1?-.7:-.12});
 const k=E((d-.3)/.5);glow(700,1100,360,'rgba(255,220,90,A)',.7*k);keyProp(700,1100,1.9*k+.01,.4,t);
 if(d>1)bigText(['מצאתי מפתח'],420,110,'#ffd34d')};
SC.note=(t,d)=>{X.fillStyle='#22180e';X.fillRect(0,0,W,H);glow(540,900,700,'rgba(255,220,140,A)',.25);
 keyProp(540,1320,1.6,-.3,t);noteCard(['דירה 3','רחוב הרצל 4'],540,760,1.3,-.05,E(d/.45))};
SC.apt=(t,d)=>{aptInside(t);ME(760,GY+300,1.35,'smile',t,{armL:2.5,armR:-2.5});
 fadeIn(d,.6,()=>pill('4 חדרים',300,1160,56,'#fff','#111'));fadeIn(d,1.9,()=>pill('נוף לים 🌊',540,240,62,'rgba(0,0,0,.75)','#fff'))};
SC.mine=(t,d)=>{aptInside(t);X.fillStyle='rgba(0,0,0,.35)';X.fillRect(0,0,W,H);ME(540,GY+330,1.6,'smile',t,{armL:2.6,armR:-2.6,bob:true});
 stampT('שלי!',540,620,E(d/.3),'#2ecc71',150,-.1);if(d>1.1){bank(540,1240,.6,{name:'משכנתא'});const k=E((d-1.3)/.3);X.save();X.strokeStyle='#ff3b3b';X.lineWidth=22;X.lineCap='round';X.beginPath();X.moveTo(340,930);X.lineTo(L(340,740,k),L(930,1260,k));X.moveTo(740,930);X.lineTo(L(740,340,k),L(930,1260,k));X.stroke();X.restore()}};
SC.cry=(t,d)=>{roomBg(['#2a2620','#1c1914'],['#3a2e22','#211a12']);doorD(540,GY,1.6,'#6a4a2c',.15);
 for(let i=0;i<3;i++){const r=(d*160+i*90)%300;X.strokeStyle=`rgba(140,200,255,${1-r/300})`;X.lineWidth=10;X.beginPath();X.arc(540,900,80+r,-.6,.6);X.stroke();X.beginPath();X.arc(540,900,80+r,Math.PI-.6,Math.PI+.6);X.stroke()}
 ME(200,GY+300,1.3,'worried',t,{look:1});pill('בכי מהחדר...',540,300,60,'rgba(0,0,0,.8)','#8fd6ff')};
SC.mom=(t,d)=>{roomBg(['#3a3346','#2a2433'],['#4a3d36','#2a221d'],'rgba(255,220,160,A)');suitcase(330,GY+40,1.4,'#c0392b');suitcase(760,GY+40,1.3,'#2e86de');
 MOMP(380,GY+60,1.25,'worried',t,{armL:.5,armR:-.6});kid(740,GY+60,1.3,'worried',t);
 [380,740].forEach((x,i)=>{X.fillStyle='#8fd6ff';X.beginPath();X.ellipse(x+(i?20:30),GY-(i?195:440)+((t*60+i*20)%40),8,13,0,0,7);X.fill()});
 fadeIn(d,.4,()=>pill('יושבות על מזוודות',540,300,56,'rgba(0,0,0,.8)','#fff'))};
SC.whisper=(t,d)=>{roomBg(['#3a3346','#2a2433'],['#4a3d36','#2a221d']);suitcase(360,GY+40,1.4,'#c0392b');MOMP(420,GY+60,1.6,'worried',t,{armR:-.4});kid(820,GY+60,1.4,'worried',t);
 bubble(['"איבדתי את המפתח','לפני שעה..."'],540,640,62,E(d/.35),-120)};
SC.law2=(t,d)=>{roomBg(['#3a3346','#2a2433'],['#4a3d36','#2a221d']);MOMP(420,GY+60,1.6,'worried',t,{armR:-.4});kid(820,GY+60,1.4,'worried',t);
 bubble(['"לפי החוק,','הדירה כבר לא שלנו"'],540,640,62,E(d/.35),-120);if(d>1.4){keyProp(540,1180,1.2,-.2,t)}};
SC.choice=(t,d)=>choiceScene(['שומר','את הדירה'],['מחזיר להן','את המפתח'],t,d,3.6);
SC.follow=(t,d)=>followScene(['עקבו לעוד','סיפורים מהעיר שלנו'],t,d);
