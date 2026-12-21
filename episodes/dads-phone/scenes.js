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

// ===== dads-phone: אבא נפטר, ובטלפון שלו הודעה שלא נשלחה =====
function corridor(t){const g=X.createLinearGradient(0,0,0,H);g.addColorStop(0,'#dfe9ec');g.addColorStop(.78,'#c3d3d8');g.addColorStop(.78,'#9fb3b8');g.addColorStop(1,'#7f9499');X.fillStyle=g;X.fillRect(-200,-200,W+400,H+400);
 X.fillStyle='#5fa8a0';X.fillRect(-200,GY-330,W+400,26);for(let i=0;i<3;i++){X.fillStyle='rgba(255,255,255,.9)';rr(120+i*330,140,200,40,10);X.fill()}
 X.fillStyle='#8fb7c2';rr(700,GY-640,220,640,10);X.fill();X.fillStyle='#fff';rr(740,GY-560,140,90,8);X.fill();X.fillStyle='#e74c3c';X.font='900 70px Heebo';X.textAlign='center';X.textBaseline='middle';X.fillText('+',810,GY-515)}
function chairs(){X.fillStyle='#2e6f8e';for(let i=0;i<3;i++){rr(80+i*190,GY-250,170,40,10);X.fill();rr(80+i*190,GY-420,170,30,10);X.fill();X.fillRect(150+i*190,GY-210,20,210)}}
function RONI(x,y,s,ex,t,o){person(x,y,s,Object.assign({shirt:'#16a085',pants:'#2c3e50',skin:'#e8b98f',hair:'#2b1d14',ex:ex,tie:'#0e6655'},o||{}),t)}
const SON=(x,y,s,ex,t,o)=>ME(x,y,s,ex,t,Object.assign({shirt:'#2d3436'},o||{}));
SC.cover=(t,d)=>{corridor(t);X.fillStyle='rgba(0,0,0,.45)';X.fillRect(0,0,W,H);chairs();SON(330,GY+300,1.5,'worried',t,{armR:-1.1});
 phoneBig(760,1150,.62,()=>{X.fillStyle='#0b141a';X.fillRect(-226,-450,452,900);X.fillStyle='#ffd34d';X.font='900 120px Heebo';X.textAlign='center';X.fillText('✉️',0,0)},t,true);
 coverTitle('אבא שלך נפטר.','ובטלפון שלו — הודעה...',330,'#ffd34d',t);pill('שהוא לא הספיק לשלוח',540,650,58,'rgba(0,0,0,.82)','#fff','#ffd34d')};
SC.corr=(t,d)=>{corridor(t);chairs();SON(330,GY+300,1.5,'worried',t,{armR:-1.1,itemR:()=>{X.fillStyle='#111';rr(-25,130,50,90,8);X.fill()}});pill('המסדרון בבית החולים',540,290,56,'rgba(0,0,0,.75)','#fff')};
SC.drafts=(t,d)=>{X.fillStyle='#0d1018';X.fillRect(0,0,W,H);phoneScreen(()=>{hdr('טיוטות','#1f2c34');X.fillStyle='#0b141a';X.fillRect(-226,-340,452,790);
 X.fillStyle='#1f2c34';rr(-206,-300,412,110,16);X.fill();X.fillStyle='#e9edef';X.font='900 40px Heebo';X.direction='rtl';X.textAlign='right';X.fillText('הודעה אחת',180,-262);X.fillStyle='#ff6b6b';X.font='700 32px Heebo';X.fillText('לא נשלחה ⚠️',180,-215)},t,false,1.15)};
SC.roni=(t,d)=>{X.fillStyle='#0d1018';X.fillRect(0,0,W,H);phoneScreen(()=>{hdr('רוני',  '#1f2c34');X.fillStyle='#0b141a';X.fillRect(-226,-340,452,790);X.fillStyle='#16a085';X.beginPath();X.arc(0,-120,90,0,7);X.fill();X.fillStyle='#fff';X.font='900 100px Heebo';X.textAlign='center';X.textBaseline='middle';X.fillText('ר',0,-112)},t,false,1.15);pill('למישהו בשם רוני',540,230,58,'rgba(0,0,0,.8)','#fff')};
SC.msg=(t,d)=>{X.fillStyle='#0d1018';X.fillRect(0,0,W,H);phoneScreen(()=>{hdr('רוני','#1f2c34');X.fillStyle='#0b141a';X.fillRect(-226,-340,452,790);waIn(-120,['רוני, אתה הבן שלי.'],36,E(d/.3));waIn(40,['סליחה שלא היה לי','אומץ להגיד.'],36,E((d-1.8)/.3));
 X.fillStyle='#8696a0';X.font='700 28px Heebo';X.direction='rtl';X.textAlign='center';X.fillText('טיוטה · לא נשלחה',0,300)},t,false,1.2)};
SC.brother=(t,d)=>{raysBg('rgba(255,90,90,.09)','#1a0a0c',540,1100,t);SON(540,2000,1.8,'shock',t,{armL:2.4,armR:-2.4});stampT('אח שלך?!',540,520,E(d/.3),'#ff6b6b',130,-.08)};
SC.know=(t,d)=>{roomBg(['#e8eef2','#d0dae2'],['#8a9aa6','#6b7a85']);X.fillStyle='#5d4037';rr(80,GY-220,420,40,8);X.fill();rr(580,GY-220,420,40,8);X.fill();X.fillStyle='#222';rr(180,GY-380,200,140,10);X.fill();rr(680,GY-380,200,140,10);X.fill();
 SON(280,GY+300,1.25,'shock',t,{look:1});RONI(780,GY+300,1.25,'smile',t,{armR:-2.4+Math.sin(t*5)*.2});pill('ואתה מכיר אותו',540,290,58,'rgba(0,0,0,.75)','#fff')};
SC.wedding=(t,d)=>{if(d<1.9){roomBg(['#e8eef2','#d0dae2'],['#8a9aa6','#6b7a85']);SON(300,GY+300,1.25,'neutral',t);RONI(760,GY+300,1.25,'smile',t);pill('עובד איתך באותו משרד',540,290,56,'rgba(0,0,0,.75)','#fff')}
 else{X.fillStyle='#2a1f2e';X.fillRect(0,0,W,H);glow(540,800,700,'rgba(255,220,170,A)',.3);X.save();X.translate(540,900);X.fillStyle='#c9a227';rr(-400,-420,800,700,20);X.fill();X.fillStyle='#f6ecd8';X.fillRect(-370,-390,740,640);X.beginPath();X.rect(-370,-390,740,640);X.clip();
  SON(-120,240,.95,'smile',t,{shirt:'#111',tie:'#fff'});person(90,240,.95,{shirt:'#fff',pants:'#fff',long:true,hair:'#6b4a2b',ex:'smile'},t);RONI(280,240,.75,'smile',t);X.restore();
  const k=E((d-2.2)/.4);X.strokeStyle='#ff3b3b';X.lineWidth=10;X.beginPath();X.ellipse(820,890,110,240*k+1,0,0,7);X.stroke();pill('גם בחתונה שלך',540,290,58,'rgba(0,0,0,.8)','#fff')}};
SC.send=(t,d)=>{X.fillStyle='#0d1018';X.fillRect(0,0,W,H);phoneScreen(()=>{hdr('רוני','#1f2c34');X.fillStyle='#0b141a';X.fillRect(-226,-340,452,790);waIn(-40,['רוני, אתה הבן שלי.'],36,1);
 const p=1+.08*Math.sin(t*7);X.save();X.translate(150,340);X.scale(p,p);glow(0,0,120,'rgba(0,200,120,A)',.6);X.fillStyle='#00a884';X.beginPath();X.arc(0,0,60,0,7);X.fill();X.fillStyle='#fff';X.font='900 60px Heebo';X.textAlign='center';X.textBaseline='middle';X.fillText('➤',4,2);X.restore()},t,false,1.2);
 pill('יהיה לך אח',540,230,62,'rgba(0,0,0,.8)','#2ecc71','#2ecc71')};
SC.mom=(t,d)=>{X.fillStyle='#14161c';X.fillRect(0,0,W,H);glow(540,900,600,'rgba(150,170,220,A)',.18);person(540,GY+300,1.6,{shirt:'#111',pants:'#111',skin:'#e8b98f',hair:'#888',long:true,ex:'worried'},t);
 X.fillStyle='#8fd6ff';X.beginPath();X.ellipse(578,GY-300+((t*60)%40),9,14,0,0,7);X.fill();if(d>1.4)stampT('ביום ההלוויה',540,560,E((d-1.4)/.3),'#ff6b6b',90);else pill('אמא שלך תגלה',540,290,58,'rgba(0,0,0,.75)','#fff')};
SC.choice=(t,d)=>choiceScene(['שולח','את ההודעה'],['מוחק אותה','לתמיד'],t,d,3.4);
SC.follow=(t,d)=>followScene(['עקבו לעוד','דילמות כאלה'],t,d);
