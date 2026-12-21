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

// ===== funeral-num: מעל כל אחד, כמה אנשים יבכו בהלוויה שלו =====
function tear(x,y,t,ph){X.fillStyle='#8fd6ff';X.beginPath();X.ellipse(x,y+((t*60+(ph||0))%40),8,13,0,0,7);X.fill()}
function boss(x,y,s,ex,t){person(x,y,s,{shirt:'#2c3e50',pants:'#1b2631',skin:'#f2c29a',hair:'#888',bald:true,tie:'#c0392b',ex:ex},t)}
function dog(x,y,s,t){X.save();X.translate(x,y);X.scale(s,s);X.fillStyle='#c58b4c';rr(-90,-110,180,80,40);X.fill();X.beginPath();X.arc(95,-120,48,0,7);X.fill();X.fillStyle='#8a5a2c';X.beginPath();X.ellipse(120,-150,16,30,.4,0,7);X.fill();X.fillStyle='#c58b4c';[-60,-20,40,70].forEach(l=>{rr(l,-50,22,50,8);X.fill()});X.save();X.translate(-90,-90);X.rotate(-.8+Math.sin(t*12)*.4);rr(-6,-50,12,50,6);X.fill();X.restore();X.fillStyle='#111';X.beginPath();X.arc(112,-128,6,0,7);X.arc(140,-114,8,0,7);X.fill();X.restore()}
function hall(t){roomBg(['#3d3a4a','#2b2836'],['#4b4038','#2b231d'],'rgba(255,220,150,A)')}
function grannyRoom(t,warm){roomBg(warm?['#6b4a32','#4a3222']:['#2f3340','#1e2129'],['#4a3a2c','#2a2018'],warm?'rgba(255,200,120,A)':null);X.fillStyle=warm?'#e9c99a':'#4a5260';rr(380,360,320,300,14);X.fill();X.fillStyle=warm?'#ffe9b0':'#6b7a8f';X.fillRect(400,380,280,260);X.fillStyle='#8a5a34';rr(200,GY-170,680,30,10);X.fill();X.fillRect(240,GY-140,24,140);X.fillRect(816,GY-140,24,140)}
function mirror(x,y,s){X.save();X.translate(x,y);X.scale(s,s);X.fillStyle='#c9a227';X.beginPath();X.ellipse(0,0,260,360,0,0,7);X.fill();const g=X.createLinearGradient(-200,-300,200,300);g.addColorStop(0,'#cfe8f5');g.addColorStop(1,'#7fa6bd');X.fillStyle=g;X.beginPath();X.ellipse(0,0,228,328,0,0,7);X.fill();X.restore()}
SC.cover=(t,d)=>{raysBg('rgba(120,170,255,.08)','#0b1020',540,1250,t);
 GRAN(540,2010,1.85,'worried',t,{armL:.3,armR:-.3});numBadge(540,1030,1.6,0,1,t,'#ff6b6b');
 coverTitle('מעל הראש של כל אחד:','כמה יבכו בהלוויה שלו',330,'#8fd6ff',t);
 pill('ומעל סבתא רחל: אפס 💔',540,650,58,'rgba(0,0,0,.82)','#fff','#ff6b6b')};
SC.cry=(t,d)=>{X.fillStyle='#111520';X.fillRect(0,0,W,H);glow(540,800,700,'rgba(140,180,255,A)',.18);
 for(let i=0;i<5;i++){const x=140+i*200;person(x,GY+260,1.0,Object.assign(crowdP(i+2),{ex:'worried',shirt:'#2d3436',pants:'#1e272e'}),t);tear(x+28,GY-150,t,i*13)}
 numBadge(540,620,1.3,Math.min(5,Math.floor(d*2.4)),E(d/.3),t,'#8fd6ff');pill('כמה אנשים יבכו?',540,300,58,'rgba(0,0,0,.75)','#fff')};
SC.boss=(t,d)=>{roomBg(['#dfe6ee','#c9d3de'],['#7f8c8d','#5d6d7e']);X.fillStyle='#5d4037';rr(120,GY-200,840,40,10);X.fill();boss(540,GY+200,1.45,'angry',t);numBadge(540,640,1.3,2,E((d-.5)/.35),t,'#ff6b6b');pill('הבוס שלי',540,290,58,'rgba(0,0,0,.75)','#fff')};
SC.neighbor=(t,d)=>{sky('#87c5ea','#d9eef8');city(t,true);person(420,GY+260,1.3,{shirt:'#27ae60',skin:'#d9a07a',hair:'#111',ex:'smile',armR:-.4},t);dog(700,GY+230,1.3,t);
 numBadge(440,700,1.3,300,E((d-.4)/.35),t,'#2ecc71');pill('השכן עם הכלב',540,290,58,'rgba(0,0,0,.75)','#fff')};
SC.gran=(t,d)=>{grannyRoom(t,false);GRAN(540,GY+300,1.5,'worried',t);numBadge(540,640,1.4,0,E((d-1.6)/.3),t,'#ff6b6b');pill('סבתא רחל, קומה ראשונה',540,290,54,'rgba(0,0,0,.75)','#fff');if(d>2)stampT('אפס',820,1000,E((d-2)/.3),'#ff6b6b',90)};
SC.alone=(t,d)=>{grannyRoom(t,false);X.fillStyle='rgba(0,0,0,.35)';X.fillRect(0,0,W,H);GRAN(400,GY+300,1.4,'worried',t,{armL:.3});cup(640,GY-170,1);
 clockBadge('אף פעם',540,560,1.0);X.fillStyle='rgba(255,255,255,.25)';X.font='900 64px Heebo';X.textAlign='center';X.fillText('...',780,1000)};
SC.coffee=(t,d)=>{hall(t);for(let i=0;i<8;i++){X.fillStyle=i%2?'#5c5248':'#6b6056';X.fillRect(560+i*60,GY-40-i*70,520,70)}
 const k=E(d/1.6);ME(L(900,420,k),L(GY-420,GY+260,k),1.3,'smile',t,{walk:k<1,armR:-1.3,itemR:()=>{X.save();X.translate(0,150);X.scale(.6,.6);cup(0,0,1);X.restore()}});
 pill('כל יום, עם קפה ☕',540,290,58,'rgba(0,0,0,.75)','#fff')};
SC.week=(t,d)=>{grannyRoom(t,true);GRAN(330,GY+300,1.35,'smile',t,{armR:-.6});ME(760,GY+300,1.35,'smile',t,{armL:.6,look:-1});cup(470,GY-170,.8);cup(620,GY-170,.8);
 numBadge(330,620,1.2,d<.9?0:1,1,t,d<.9?'#ff6b6b':'#2ecc71');pill('אחרי שבוע',540,290,58,'rgba(0,0,0,.75)','#fff')};
SC.month=(t,d)=>{grannyRoom(t,true);for(let i=0;i<4;i++)person([120,300,780,960][i],GY+300,1.05,Object.assign(crowdP(i+3),{ex:'smile'}),t);GRAN(540,GY+300,1.35,'smile',t,{armL:2.4,armR:-2.4});
 numBadge(540,640,1.4,Math.min(18,Math.floor(1+d*12)),1,t,'#2ecc71');pill('אחרי חודש',540,290,58,'rgba(0,0,0,.75)','#fff')};
SC.mirror=(t,d)=>{roomBg(['#2b2f3a','#1d2028'],['#3a332c','#211c17']);mirror(540,860,1.4);X.save();X.beginPath();X.ellipse(540,860,319,459,0,0,7);X.clip();ME(540,1500,1.5,'neutral',t);X.restore();
 numBadge(540,420,1.2,100,E(d/.3),t,'#ffd34d')};
SC.drop=(t,d)=>{roomBg(['#2b2f3a','#1d2028'],['#3a332c','#211c17']);mirror(540,860,1.4);X.save();X.beginPath();X.ellipse(540,860,319,459,0,0,7);X.clip();ME(540,1500,1.5,'shock',t);X.restore();
 const n=Math.max(30,Math.round(100-70*E((d-.6)/2.2)));numBadge(540,420,1.3,n,1,t,n>60?'#ffd34d':'#ff6b6b');if(d>2.8)stampT('100 → 30',540,1450,E((d-2.8)/.3),'#ff6b6b',80)};
SC.friends=(t,d)=>{X.fillStyle='#0d1018';X.fillRect(0,0,W,H);phoneScreen(()=>{hdr('שיחות אחרונות','#1f2c34');X.fillStyle='#0b141a';X.fillRect(-226,-340,452,790);
 X.fillStyle='#8696a0';X.font='700 38px Heebo';X.direction='rtl';X.textAlign='center';X.fillText('אין שיחות חדשות',0,-80);X.font='120px Heebo';X.fillText('📵',0,100)},t,false,1.15);
 pill('החברים הפסיקו להתקשר',540,240,56,'rgba(0,0,0,.8)','#fff','#ff6b6b')};
SC.choice=(t,d)=>choiceScene(['ממשיך לרדת','לסבתא רחל'],['חוזר','לחברים שלי'],t,d,4.2);
SC.follow=(t,d)=>followScene(['עקבו לעוד','סיפורים "בעולם הזה"'],t,d);
