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

// ===== border: מי שיוצא מגבול העיר נמחק מהזיכרון =====
function nightRoad(t){sky('#0b1330','#1d2b55');stars(t);X.fillStyle='#1a1d24';X.beginPath();X.moveTo(380,GY);X.lineTo(700,GY);X.lineTo(1180,H);X.lineTo(-100,H);X.closePath();X.fill();
 X.fillStyle='#ffd34d';for(let i=0;i<6;i++){const y=GY+30+i*70,w=8+i*5;X.fillRect(540-w/2+i*12,y,w,36)}}
function sign(x,y,s){X.save();X.translate(x,y);X.scale(s,s);X.fillStyle='#777';X.fillRect(-10,-420,20,420);X.fillStyle='#0b6e4f';rr(-230,-560,460,170,18);X.fill();X.strokeStyle='#fff';X.lineWidth=8;rr(-216,-546,432,142,12);X.stroke();
 X.fillStyle='#fff';X.font='900 64px Heebo';X.direction='rtl';X.textAlign='center';X.textBaseline='middle';X.fillText('גבול העיר',0,-474);X.restore()}
function BRO(x,y,s,ex,t,o){person(x,y,s,Object.assign({shirt:'#e67e22',pants:'#2c3e50',skin:'#f2c29a',hair:'#2b1d14',ex:ex},o||{}),t)}
function ghost(a,fn){X.save();X.globalAlpha=a;fn();X.restore()}
function kitchen(t){roomBg(['#f1e2c4','#e2cda4'],['#9c7a52','#6e5538'],'rgba(255,230,170,A)');X.fillStyle='#fff';rr(80,820,920,40,8);X.fill();X.fillStyle='#d9c9a8';X.fillRect(80,860,920,GY-860);X.fillStyle='#bfae8c';for(let i=0;i<4;i++)rr(110+i*225,900,200,300,10),X.fill()}
function frame(x,y,s,empty,t){X.save();X.translate(x,y);X.scale(s,s);X.fillStyle='#8a5a34';rr(-330,-260,660,520,20);X.fill();X.fillStyle='#f6ecd8';X.fillRect(-300,-230,600,460);X.save();X.beginPath();X.rect(-300,-230,600,460);X.clip();
 person(-190,220,.75,{shirt:'#d35400',pants:'#34495e',skin:'#e8b98f',hair:'#5a3b24',long:true,ex:'smile'},t);ME(190,220,.75,'smile',t);
 if(empty){X.setLineDash([14,10]);X.strokeStyle='#999';X.lineWidth=6;X.beginPath();X.ellipse(0,-60,42,48,0,0,7);X.stroke();rr(-40,-10,80,120,24);X.stroke();X.setLineDash([])}else BRO(0,220,.75,'smile',t);X.restore();X.restore()}
SC.cover=(t,d)=>{nightRoad(t);sign(540,GY-40,1.15);ME(330,GY+330,1.4,'worried',t,{look:1});
 ghost(.25+.15*Math.sin(t*3),()=>BRO(760,GY+120,1.1,'smile',t,{armR:-2.5}));
 coverTitle('מי שיוצא מהעיר —','נמחק מהזיכרון של כולם',330,'#8fd6ff',t);pill('ורק אני זוכר את אחי',540,650,58,'rgba(0,0,0,.82)','#fff','#8fd6ff')};
SC.fade=(t,d)=>{nightRoad(t);sign(540,GY-40,1.35);const k=E(d/2);ghost(1-k*.9,()=>BRO(L(300,760,k),GY+160,1.15,'smile',t,{walk:true}));bigText(['כולם שוכחים'],420,110,'#8fd6ff')};
SC.mom=(t,d)=>{kitchen(t);MOMP(540,GY+300,1.5,'neutral',t,{armR:-.5});bubble(['בן גדול?','לא היה לי אף פעם.'],540,560,58,E((d-.4)/.35),-80)};
SC.storage=(t,d)=>{roomBg(['#5a5f6b','#454a55'],['#3a3530','#221f1c']);SEED=5;for(let i=0;i<14;i++){const x=80+R()*900,y=GY-R()*500;X.fillStyle=['#b08a5e','#9c7a52','#c49a6c'][i%3];rr(x-90,y-120,180,120,8);X.fill();X.fillStyle='rgba(0,0,0,.2)';X.fillRect(x-90,y-70,180,10)}
 stampT('מחסן',540,700,E((d-.4)/.3),'#ff6b6b',120,-.08);pill('החדר של יונתן',540,290,58,'rgba(0,0,0,.75)','#fff')};
SC.photo=(t,d)=>{X.fillStyle='#2a221c';X.fillRect(0,0,W,H);glow(540,900,700,'rgba(255,220,150,A)',.25);frame(540,900,1.4,true,t);if(d>1)pill('מקום ריק',540,1400,60,'rgba(0,0,0,.8)','#ff6b6b')};
SC.remember=(t,d)=>{raysBg('rgba(140,200,255,.07)','#0d1424',540,1200,t);ME(540,2030,1.8,'worried',t);
 X.save();X.globalAlpha=E(d/.4);X.fillStyle='rgba(255,255,255,.95)';X.beginPath();X.arc(560,720,300,0,7);X.fill();X.beginPath();X.arc(470,1060,40,0,7);X.fill();X.beginPath();X.arc(430,1130,22,0,7);X.fill();
 X.beginPath();X.arc(560,720,290,0,7);X.clip();X.fillStyle='#cfe8f5';X.fillRect(260,420,600,600);BRO(560,1150,1.25,'smile',t,{armR:-2.5});X.restore();tag('יונתן',560,1080,56,'#ffd34d')};
SC.msg=(t,d)=>{X.fillStyle='#0d1018';X.fillRect(0,0,W,H);phoneScreen(()=>{hdr('מספר לא מוכר','#1f2c34');X.fillStyle='#0b141a';X.fillRect(-226,-340,452,790);if(d>.6)waL(-180,['הודעה חדשה'],34,E((d-.6)/.3))},t,d<1.2,1.15);pill('אתמול בלילה...',540,230,58,'rgba(0,0,0,.8)','#fff')};
SC.msg2=(t,d)=>{X.fillStyle='#0d1018';X.fillRect(0,0,W,H);phoneScreen(()=>{hdr('מספר לא מוכר','#1f2c34');X.fillStyle='#0b141a';X.fillRect(-226,-340,452,790);waL(-220,['אחי, זה אני.'],38,E(d/.3));waL(-60,['אני מחכה לך','מעבר לשלט.'],38,E((d-1.4)/.3))},t,false,1.15)};
SC.border=(t,d)=>{nightRoad(t);sign(540,GY-40,1.35);ME(540,GY+360,1.6,'worried',t);pill('ליד הגבול',540,290,58,'rgba(0,0,0,.75)','#fff')};
SC.call=(t,d)=>{X.fillStyle='#10131c';X.fillRect(0,0,W,H);phoneScreen(()=>{const g=X.createLinearGradient(0,-450,0,450);g.addColorStop(0,'#1e3c72');g.addColorStop(1,'#2a5298');X.fillStyle=g;X.fillRect(-226,-450,452,900);
 X.fillStyle='#fff';X.font='900 64px Heebo';X.direction='rtl';X.textAlign='center';X.fillText('אמא ❤️',0,-220);X.font='700 34px Heebo';X.fillText('שיחה נכנסת...',0,-150);
 X.fillStyle='#2ecc71';X.beginPath();X.arc(-110,300,60,0,7);X.fill();X.fillStyle='#e74c3c';X.beginPath();X.arc(110,300,60,0,7);X.fill()},t,true,1.15);
 if(d>.9)bubble(['"איפה אתה?','האוכל מתקרר."'],540,330,52,E((d-.9)/.3),0,'#fff')};
SC.cross=(t,d)=>{nightRoad(t);sign(540,GY-40,1.35);ME(300,GY+330,1.4,'worried',t,{look:1});BRO(800,GY+160,1.15,'smile',t,{armR:-2.5+Math.sin(t*6)*.3});
 X.save();X.strokeStyle='rgba(255,255,255,.5)';X.setLineDash([20,14]);X.lineWidth=8;X.beginPath();X.moveTo(540,GY-40);X.lineTo(540,H);X.stroke();X.restore();pill('אם אני עובר...',540,290,58,'rgba(0,0,0,.75)','#fff')};
SC.forget=(t,d)=>{kitchen(t);MOMP(380,GY+300,1.4,'neutral',t);X.save();X.translate(760,820);X.scale(.7,.7);X.fillStyle='#8a5a34';rr(-200,-260,400,520,20);X.fill();X.fillStyle='#f6ecd8';X.fillRect(-170,-230,340,460);
 X.globalAlpha=1-E((d-.6)/1.6);ME(0,230,.9,'smile',t);X.restore();if(d>1.8)stampT('לתמיד',540,560,E((d-1.8)/.3),'#ff6b6b',110)};
SC.choice=(t,d)=>choiceScene(['עובר','את הגבול'],['חוזר הביתה','לאמא'],t,d,3.6);
SC.follow=(t,d)=>followScene(['עקבו לעוד','סיפורים מהעיר שלנו'],t,d);
