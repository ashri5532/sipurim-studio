// ===== shared helpers for standalone episodes (prepended into scenes.js) =====
const SC={};
function raysBg(c1,c2,cx,cy,t){X.fillStyle=c2;X.fillRect(0,0,W,H);for(let i=0;i<28;i++){if(i%2)continue;X.fillStyle=c1;X.beginPath();X.moveTo(cx,cy);const a=i/28*Math.PI*2+(t||0)*.08,b=(i+1)/28*Math.PI*2+(t||0)*.08;X.lineTo(cx+Math.cos(a)*2600,cy+Math.sin(a)*2600);X.lineTo(cx+Math.cos(b)*2600,cy+Math.sin(b)*2600);X.closePath();X.fill()}}
function fadeIn(d,s,fn){if(d<s)return;X.save();X.globalAlpha=E((d-s)/.35);fn();X.restore()}
function stampT(txt,x,y,k,col,sz,rot){if(k<=0)return;sz=sz||100;X.save();X.translate(x,y);X.rotate(rot??-.12);X.scale(L(1.7,1,k),L(1.7,1,k));X.globalAlpha=cl(k*1.5);X.font=`900 ${sz}px Heebo`;X.direction='rtl';X.textAlign='center';X.textBaseline='middle';const w=X.measureText(txt).width+60;X.strokeStyle=col;X.lineWidth=14;rr(-w/2,-sz*.85,w,sz*1.7,20);X.stroke();X.fillStyle=col;X.fillText(txt,0,4);X.restore()}
function coverTitle(l1,l2,y,c2,t){X.save();const p=1+.025*Math.sin((t||0)*6);X.translate(540,y);X.font='900 118px Heebo';const mw=Math.max(X.measureText(l1).width,l2?X.measureText(l2).width:0);const fit=Math.min(1,980/mw);X.scale(p*fit,p*fit);X.direction='rtl';X.textAlign='center';X.textBaseline='middle';X.lineJoin='round';X.lineWidth=26;X.strokeStyle='#000';
 X.strokeText(l1,0,0);X.fillStyle='#fff';X.fillText(l1,0,0);if(l2){X.strokeText(l2,0,145);X.fillStyle=c2||'#ffd34d';X.fillText(l2,0,145)}X.restore()}
function bubble(txt,x,y,sz,k,tail,bg,fg){if(k<=0)return;X.save();X.globalAlpha=cl(k*1.5);X.translate(x,y);const s=k<1?L(.7,1,BK(k)):1;X.scale(s,s);X.font=`900 ${sz}px Heebo`;X.direction='rtl';X.textAlign='center';X.textBaseline='middle';
 const lines=Array.isArray(txt)?txt:[txt];const w=Math.max(...lines.map(l=>X.measureText(l).width))+sz*1.4,h=lines.length*sz*1.25+sz*.9;
 X.fillStyle=bg||'#fff';rr(-w/2,-h/2,w,h,36);X.fill();if(tail!==null){X.beginPath();X.moveTo((tail||0)-30,h/2-4);X.lineTo((tail||0)+30,h/2-4);X.lineTo((tail||0)*1.6,h/2+60);X.closePath();X.fill()}
 X.fillStyle=fg||'#111';lines.forEach((l,i)=>X.fillText(l,0,-h/2+sz*1.07+i*sz*1.25));X.restore()}
function numBadge(x,y,s,n,k,t,col){if(k<=0)return;col=col||'#ffd34d';X.save();X.translate(x,y+Math.sin((t||0)*3+x)*8);const sc=s*(k<1?BK(k):1);X.scale(sc,sc);
 glow(0,0,150,'rgba(255,220,90,A)',.35);X.fillStyle='rgba(8,10,20,.92)';rr(-125,-66,250,132,32);X.fill();X.strokeStyle=col;X.lineWidth=8;X.stroke();
 X.fillStyle=col;X.font='900 86px Heebo';X.direction='ltr';X.textAlign='center';X.textBaseline='middle';X.fillText(String(n),0,6);
 X.beginPath();X.moveTo(-16,66);X.lineTo(16,66);X.lineTo(0,90);X.closePath();X.fill();X.restore()}
function roomBg(wall,floor,lamp){const g=X.createLinearGradient(0,0,0,H);g.addColorStop(0,wall[0]);g.addColorStop(.78,wall[1]);g.addColorStop(.78,floor[0]);g.addColorStop(1,floor[1]);X.fillStyle=g;X.fillRect(-200,-200,W+400,H+400);
 X.fillStyle='rgba(0,0,0,.12)';X.fillRect(-200,GY-14,W+400,14);if(lamp)glow(540,330,520,lamp,.35)}
function doorD(x,y,s,col,open){X.save();X.translate(x,y);X.scale(s,s);X.fillStyle='#3b2a1c';rr(-140,-560,280,560,10);X.fill();X.fillStyle='#0a0806';X.fillRect(-120,-540,240,540);
 X.save();X.translate(-120,0);X.scale(1-(open||0)*.8,1);X.fillStyle=col||'#8a5a34';X.fillRect(0,-540,240,540);X.strokeStyle='rgba(0,0,0,.25)';X.lineWidth=8;X.strokeRect(24,-510,192,200);X.strokeRect(24,-280,192,240);X.fillStyle='#d4af37';X.beginPath();X.arc(210,-270,13,0,7);X.fill();X.restore();X.restore()}
function keyProp(x,y,s,rot,t){X.save();X.translate(x,y);X.rotate(rot||0);X.scale(s,s);glow(0,0,160,'rgba(255,215,90,A)',.45+.15*Math.sin((t||0)*5));X.fillStyle='#ffc93c';X.beginPath();X.arc(-70,0,46,0,7);X.fill();X.fillStyle='rgba(0,0,0,.55)';X.beginPath();X.arc(-70,0,18,0,7);X.fill();
 X.fillStyle='#ffc93c';rr(-30,-13,150,26,8);X.fill();X.fillRect(90,8,16,34);X.fillRect(60,8,16,26);X.restore()}
function noteCard(lines,x,y,s,rot,k){if(k<=0)return;X.save();X.globalAlpha=cl(k*1.4);X.translate(x,y);X.rotate(rot||0);const sc=s*(k<1?BK(k):1);X.scale(sc,sc);X.fillStyle='rgba(0,0,0,.3)';rr(-280+12,-170+14,560,340,10);X.fill();X.fillStyle='#fff7c9';rr(-280,-170,560,340,10);X.fill();
 X.strokeStyle='rgba(120,160,220,.5)';X.lineWidth=3;for(let i=0;i<5;i++){X.beginPath();X.moveTo(-250,-90+i*60);X.lineTo(250,-90+i*60);X.stroke()}
 X.fillStyle='#2a2a8a';X.font='900 62px Heebo';X.direction='rtl';X.textAlign='center';X.textBaseline='middle';lines.forEach((l,i)=>X.fillText(l,0,-60+i*90));X.restore()}
function suitcase(x,y,s,col){X.save();X.translate(x,y);X.scale(s,s);X.fillStyle=col||'#c0392b';rr(-110,-200,220,200,24);X.fill();X.fillStyle='rgba(0,0,0,.2)';X.fillRect(-110,-110,220,14);X.strokeStyle='#333';X.lineWidth=12;rr(-40,-240,80,50,14);X.stroke();X.restore()}
function cup(x,y,s){X.save();X.translate(x,y);X.scale(s,s);X.fillStyle='#fff';rr(-40,-90,80,90,14);X.fill();X.strokeStyle='#fff';X.lineWidth=12;X.beginPath();X.arc(46,-48,22,-1.4,1.4);X.stroke();X.fillStyle='#6b3e1e';X.fillRect(-32,-84,64,12);
 X.strokeStyle='rgba(255,255,255,.5)';X.lineWidth=5;for(let i=0;i<2;i++){X.beginPath();X.moveTo(-12+i*24,-110);X.bezierCurveTo(-30+i*24,-140,6+i*24,-160,-12+i*24,-190);X.stroke()}X.restore()}
const ME=(x,y,s,ex,t,o)=>person(x,y,s,Object.assign({shirt:'#2e86de',pants:'#2c3e50',skin:'#f2c29a',hair:'#2b1d14',ex:ex},o||{}),t);
const GRAN=(x,y,s,ex,t,o)=>person(x,y,s,Object.assign({shirt:'#8e5a8c',pants:'#4a3a4a',skin:'#f0c8a8',hair:'#e8e8e8',long:true,ex:ex},o||{}),t);
const MOMP=(x,y,s,ex,t,o)=>person(x,y,s,Object.assign({shirt:'#d35400',pants:'#34495e',skin:'#e8b98f',hair:'#5a3b24',long:true,ex:ex},o||{}),t);
function kid(x,y,s,ex,t,o){person(x,y,s*.62,Object.assign({shirt:'#e84393',pants:'#6c5ce7',skin:'#f6d1b0',hair:'#a0522d',long:true,ex:ex},o||{}),t)}
function optCard(x,y,num,txt,col,sc){X.save();X.translate(x,y);X.scale(sc,sc);X.fillStyle=col;rr(-235,-200,470,400,40);X.fill();X.fillStyle='#fff';X.font='900 140px Heebo';X.textAlign='center';X.textBaseline='middle';X.fillText(num,0,-80);X.font='900 50px Heebo';X.direction='rtl';txt.forEach((l,i)=>X.fillText(l,0,55+i*62));X.restore()}
function choiceScene(o1,o2,t,d,t2){raysBg('rgba(255,255,255,.04)','#0b0f1c',540,900,t);const k=E(d/.4);X.save();X.globalAlpha=k;pill('מה אתם עושים?',540,300,56,'#ffd34d','#111');
 const p=1+.04*Math.sin(t*6);optCard(785,840,'1',o1,'#14a44d',d>1.1?p:.92);optCard(295,840,'2',o2,'#d63031',d>(t2||3.5)?2-p:.92);
 bigText(['כתבו 1 או 2','בתגובות 👇'],1250,78,'#ffd34d');X.restore()}
function followScene(l1,t,d){raysBg('rgba(255,255,255,.04)','#0b0f1c',540,900,t);const k=E(d/.35);X.save();X.globalAlpha=k;bigText(l1,520,78,'#fff');
 const p=1+.06*Math.sin(d*7);X.save();X.translate(540,1000);X.scale(p,p);X.fillStyle='#fe2c55';rr(-320,-90,640,180,90);X.fill();X.fillStyle='#fff';X.font='900 84px Heebo';X.direction='rtl';X.textAlign='center';X.textBaseline='middle';X.fillText('+ עקבו',0,6);X.restore();
 host(540,1560,1.0,{pose:'wave',ex:'smile'},t);X.restore()}
function phoneScreen(draw,t,buzz,s){phoneBig(540,980,s||1.25,draw,t,buzz)}
function hdr(title,col){X.fillStyle=col||'#1f2c34';X.fillRect(-226,-450,452,110);X.fillStyle='#fff';X.font='900 40px Heebo';X.direction='rtl';X.textAlign='center';X.textBaseline='middle';X.fillText(title,0,-392)}
function waIn(y,txt,sz,a){X.save();X.globalAlpha=a??1;X.font=`700 ${sz||36}px Heebo`;X.direction='rtl';X.textAlign='right';X.textBaseline='middle';const lines=Array.isArray(txt)?txt:[txt];const w=Math.min(400,Math.max(...lines.map(l=>X.measureText(l).width))+50),h=lines.length*(sz||36)*1.35+34;X.fillStyle='#005c4b';rr(200-w,y-h/2,w,h,18);X.fill();X.fillStyle='#e9edef';lines.forEach((l,i)=>X.fillText(l,180,y-h/2+17+(sz||36)*.68+i*(sz||36)*1.35));X.restore()}
function waL(y,txt,sz,a){X.save();X.globalAlpha=a??1;X.font=`700 ${sz||36}px Heebo`;X.direction='rtl';X.textAlign='right';X.textBaseline='middle';const lines=Array.isArray(txt)?txt:[txt];const w=Math.min(420,Math.max(...lines.map(l=>X.measureText(l).width))+50),h=lines.length*(sz||36)*1.35+34;X.fillStyle='#1f2c34';rr(-200,y-h/2,w,h,18);X.fill();X.fillStyle='#e9edef';lines.forEach((l,i)=>X.fillText(l,-200+w-20,y-h/2+17+(sz||36)*.68+i*(sz||36)*1.35));X.restore()}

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
