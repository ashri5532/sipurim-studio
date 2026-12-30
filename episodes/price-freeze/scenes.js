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
// mandatory share beat (weekly analyst 12-27): on-screen "תייגו את X" card, placed after choiceScene and before followScene
function tagScene(lines,t,d){raysBg('rgba(255,255,255,.05)','#1a0b2e',540,900,t);const k=E(d/.35);X.save();X.globalAlpha=k;pill('שתפו 👇',540,360,60,'#fe2c55','#fff');
 bigText(lines,900,84,'#fff');const p=1+.05*Math.sin(d*7);X.save();X.translate(540,1380);X.scale(p,p);X.fillStyle='#ffd34d';rr(-300,-85,600,170,85);X.fill();X.fillStyle='#111';X.font='900 76px Heebo';X.direction='rtl';X.textAlign='center';X.textBaseline='middle';X.fillText('@ תייגו חבר',0,6);X.restore();X.restore()}

// ===== price-freeze: בעולם הזה, בחצות של 1 בינואר כל אחד מקפיא מחיר אחד =====
const GF=(x,y,s,ex,t,o)=>person(x,y,s,Object.assign({shirt:'#e84393',pants:'#2d3436',skin:'#f6d1b0',hair:'#3b2416',long:true,ex:ex},o||{}),t);
function iceBg(t){raysBg('rgba(140,220,255,.10)','#06182b',540,900,t)}
function snow(t,n){SEED=5;for(let i=0;i<(n||60);i++){const x=R()*W,sp=40+R()*70,y=(R()*H+t*sp)%H;X.fillStyle=`rgba(220,245,255,${.25+R()*.5})`;X.beginPath();X.arc(x+Math.sin(t+i)*14,y,2+R()*4,0,7);X.fill()}}
// price tag: label + price (digits ok on screen), optional ice
function priceTag(x,y,s,label,price,rot,ice,col){X.save();X.translate(x,y);X.rotate(rot||0);X.scale(s,s);
 X.fillStyle='rgba(0,0,0,.3)';rr(-150+10,-90+12,300,180,26);X.fill();X.fillStyle=col||'#fff';rr(-150,-90,300,180,26);X.fill();
 X.fillStyle='#06182b';X.beginPath();X.arc(-118,0,14,0,7);X.fill();
 X.fillStyle='#333';X.font='900 40px Heebo';X.direction='rtl';X.textAlign='center';X.textBaseline='middle';X.fillText(label,10,-38);
 X.fillStyle='#d63031';X.font='900 64px Heebo';X.direction='ltr';X.fillText(price,10,30);
 if(ice){X.fillStyle='rgba(160,225,255,.45)';rr(-175,-115,350,230,30);X.fill();X.strokeStyle='rgba(230,250,255,.9)';X.lineWidth=6;X.stroke();X.strokeStyle='rgba(255,255,255,.7)';X.lineWidth=5;X.beginPath();X.moveTo(-140,-90);X.lineTo(-90,-60);X.moveTo(110,70);X.lineTo(150,95);X.stroke()}
 X.restore()}
function upArrow(x,y,s,t){X.save();X.translate(x,y-((t*120)%60));X.scale(s,s);X.fillStyle='#ff3b3b';X.beginPath();X.moveTo(0,-70);X.lineTo(55,0);X.lineTo(20,0);X.lineTo(20,60);X.lineTo(-20,60);X.lineTo(-20,0);X.lineTo(-55,0);X.closePath();X.fill();X.restore()}
function iceCube(x,y,s,t){X.save();X.translate(x,y);X.scale(s,s);glow(0,0,330,'rgba(140,220,255,A)',.35+.1*Math.sin(t*4));
 X.fillStyle='rgba(150,220,255,.55)';rr(-230,-230,460,460,50);X.fill();X.strokeStyle='rgba(235,250,255,.95)';X.lineWidth=10;X.stroke();
 X.fillStyle='rgba(255,255,255,.35)';X.beginPath();X.moveTo(-200,-200);X.lineTo(-60,-200);X.lineTo(-200,-60);X.closePath();X.fill();X.restore()}
function cart(x,y,s,k){X.save();X.translate(x,y);X.scale(s,s);
 const items=[['#ffffff','חלב'],['#74b9ff','חיתולים'],['#fdcb6e','לחם'],['#e17055','עגבניות'],['#55efc4','ירקות']];
 items.forEach((it,i)=>{if(k*5<i+.3)return;const px=-150+i*75,py=-210-(i%2)*40;X.fillStyle=it[0];rr(px-36,py-60,72,120,12);X.fill()});
 X.strokeStyle='#dfe6e9';X.lineWidth=12;X.lineJoin='round';X.beginPath();X.moveTo(-300,-260);X.lineTo(-230,-260);X.lineTo(-190,-60);X.lineTo(200,-60);X.lineTo(240,-220);X.lineTo(-210,-220);X.stroke();
 for(let i=0;i<5;i++){X.beginPath();X.moveTo(-150+i*85,-215);X.lineTo(-140+i*80,-65);X.stroke()}
 X.fillStyle='#2d3436';[-150,160].forEach(w=>{X.beginPath();X.arc(w,-20,26,0,7);X.fill()});X.restore()}
function stroller(x,y,s,t){X.save();X.translate(x,y);X.scale(s,s);X.fillStyle='#a29bfe';X.beginPath();X.arc(0,-150,110,Math.PI,0);X.lineTo(110,-150);X.lineTo(-110,-150);X.fill();X.fillStyle='#6c5ce7';X.beginPath();X.moveTo(0,-150);X.arc(0,-150,110,Math.PI,Math.PI*1.5);X.closePath();X.fill();
 X.fillStyle='#f6d1b0';X.beginPath();X.arc(40,-180,34,0,7);X.fill();X.strokeStyle='#2d3436';X.lineWidth=10;X.beginPath();X.moveTo(110,-150);X.lineTo(170,-240);X.stroke();
 X.fillStyle='#2d3436';[-70,70].forEach(w=>{X.beginPath();X.arc(w,-25,26,0,7);X.fill()});X.restore()}
function tinyRoom(t){roomBg(['#c9b79c','#a89377'],['#6d5a45','#4a3d2f']);
 // cramped walls closing in
 X.fillStyle='rgba(40,30,20,.55)';X.fillRect(0,0,150,H);X.fillRect(W-150,0,150,H);
 X.fillStyle='#fff';rr(380,420,320,300,12);X.fill();X.fillStyle='#7f9fb8';X.fillRect(400,440,280,260);X.strokeStyle='#fff';X.lineWidth=10;X.beginPath();X.moveTo(540,440);X.lineTo(540,700);X.stroke();
 X.fillStyle='#8d6e63';rr(170,1250,320,160,30);X.fill();X.fillStyle='#5d4037';X.fillRect(190,1400,20,90);X.fillRect(450,1400,20,90);
 X.strokeStyle='rgba(0,0,0,.35)';X.lineWidth=6;X.beginPath();X.moveTo(260,400);X.lineTo(300,520);X.lineTo(270,620);X.stroke()}
function clockFreeze(txt,x,y,s,t,red){X.save();X.translate(x,y);X.scale(s,s);X.fillStyle='rgba(6,16,30,.92)';rr(-300,-100,600,200,36);X.fill();X.strokeStyle=red?'#ff5a5a':'#8fe3ff';X.lineWidth=8;X.stroke();
 X.fillStyle=red?'#ff5a5a':'#8fe3ff';X.font='900 130px Heebo';X.direction='ltr';X.textAlign='center';X.textBaseline='middle';X.fillText(txt,0,10);X.restore()}

SC.cover=(t,d)=>{iceBg(t);snow(t,50);
 iceCube(540,1150,1.0,t);priceTag(540,1150,1.3,'מחיר קפוא','2026',-.06,false);
 priceTag(175,970,.8,'חשמל','↑',-.2,false);upArrow(175,850,.75,t);priceTag(905,970,.8,'דלק','↑',.18,false);upArrow(905,850,.75,t);
 ME(860,2000,1.6,'shock',t,{armL:2.4,armR:-.4});GF(220,2000,1.5,'worried',t,{armL:.6,armR:-2.4});
 coverTitle('בעולם הזה,','מקפיאים מחיר אחד',360,'#8fe3ff',t);
 pill('בחצות — הכל מתייקר 😳',540,670,58,'rgba(0,0,0,.82)','#fff','#8fe3ff')};
SC.freeze=(t,d)=>{iceBg(t);snow(t,40);const k=E(d/.5);
 const tags=[['חשמל','₪↑'],['דלק','₪↑'],['אוטובוס','₪↑'],['ארנונה','₪↑']];
 tags.forEach((g,i)=>{const x=200+(i%2)*680,y=600+Math.floor(i/2)*330-Math.min(d,3)*40;priceTag(x,y,.8,g[0],g[1],(i%2?.12:-.12),false);upArrow(x,y-150,.6,t)});
 const k2=E((d-.6)/.4);iceCube(540,1060,1.0*k2+.001,t);if(k2>0){priceTag(540,1060,1.25*k2,'מחיר אחד','קפוא',-.05,true)}
 pill('כל אחד מקפיא אחד',540,300,58,'rgba(0,0,0,.8)','#8fe3ff');
 stampT('לתמיד',540,1430,E((d-3.0)/.3),'#8fe3ff',110,-.08)};
SC.couple=(t,d)=>{X.fillStyle='#0c1424';X.fillRect(0,0,W,H);glow(540,700,700,'rgba(255,90,90,A)',.18+.08*Math.sin(t*8));
 const sec=Math.max(1,10-Math.floor(d*1.0));clockFreeze('23:59:'+(50+10-sec),540,560,1.1,t,true);
 ME(720,GY+260,1.35,'worried',t,{sweat:true,look:-1});GF(360,GY+260,1.35,'worried',t,{look:1});
 fadeIn(d,1.2,()=>pill('נשארו עשר שניות ⏱️',540,300,58,'rgba(0,0,0,.82)','#fff','#ff5a5a'))};
SC.rent=(t,d)=>{X.fillStyle='#0c1424';X.fillRect(0,0,W,H);glow(540,900,700,'rgba(255,200,90,A)',.18);
 house(760,1080,2.0,'#e8d7b0');GF(330,GY+260,1.45,'angry',t,{armR:-2.6,armL:.3});
 bubble('"שכר דירה!"',420,560,80,E((d-.7)/.3),-80);
 if(d>2.0){const k=E((d-2.0)/.35);X.save();X.globalAlpha=k;priceTag(760,1330,1.1*(k<1?BK(k):1),'שכר דירה','₪4,000',.06,true);X.restore()}
 fadeIn(d,2.6,()=>pill('לכל החיים ❄️',760,300,58,'rgba(0,0,0,.8)','#8fe3ff'))};
SC.tiny=(t,d)=>{tinyRoom(t);ME(760,GY+250,1.3,'worried',t,{look:-1});
 pill('רק הדירה הזאת',540,280,60,'rgba(0,0,0,.8)','#fff');
 fadeIn(d,2.1,()=>stampT('2 חדרים',540,880,E((d-2.1)/.3),'#ff7675',100,-.1));
 if(d>3.5){const k=E((d-3.5)/.4);stroller(L(-200,360,k),GY+20,1.1,t);fadeIn(d,3.9,()=>pill('בעוד חודשיים: תינוק 👶',540,1150,58,'#fff','#111'))}};
SC.market=(t,d)=>{X.fillStyle='#10202e';X.fillRect(0,0,W,H);
 for(let r=0;r<2;r++){X.fillStyle='#2c3e50';X.fillRect(0,380+r*260,W,24);SEED=20+r;for(let i=0;i<14;i++){X.fillStyle=SHIRTS[Math.floor(R()*10)];rr(20+i*76,300+r*260,60,80,8);X.fill()}}
 ME(330,GY+260,1.45,'angry',t,{armR:-2.6});cart(760,GY+40,1.1,E((d-1.8)/1.2));
 bubble('"הסופר!"',380,1040,80,E(d/.3),-60);
 fadeIn(d,1.9,()=>{tag('חיתולים',800,820,54,'#74b9ff');tag('חלב',540,820,54,'#fff');tag('אוכל',280,820,54,'#fdcb6e')});
 stampT('כל יום',790,1020,E((d-4.1)/.3),'#ffd34d',100,-.08)};
SC.msg=(t,d)=>{X.fillStyle='#07101c';X.fillRect(0,0,W,H);glow(540,980,650,'rgba(255,80,80,A)',.15+.1*Math.sin(t*6));
 phoneScreen(()=>{hdr('הודעה חדשה','#8b1e1e');const k=E((d-1.9)/.35);
  if(k>0){X.save();X.globalAlpha=k;X.fillStyle='#fff';rr(-200,-300,400,300,28);X.fill();X.fillStyle='#111';X.font='900 46px Heebo';X.direction='rtl';X.textAlign='center';X.textBaseline='middle';
   X.fillText('מה שלא תקפיאו',0,-230);X.fillStyle='#d63031';X.font='900 110px Heebo';X.direction='ltr';X.fillText('×2',0,-120);X.restore()}
  if(d>4.1){X.save();X.globalAlpha=E((d-4.1)/.3);X.fillStyle='#d63031';rr(-170,60,340,110,26);X.fill();X.fillStyle='#fff';X.font='900 56px Heebo';X.direction='rtl';X.textAlign='center';X.textBaseline='middle';X.fillText('רק לכם',0,118);X.restore()}
 },t,d<1.9,1.15)};
SC.double=(t,d)=>{X.fillStyle='#0b0f1c';X.fillRect(0,0,W,H);glow(540,900,700,'rgba(255,90,90,A)',.12);
 pill('מה שלא תקפיאו — יוכפל',540,300,58,'rgba(0,0,0,.8)','#fff','#ff5a5a');
 const k1=E((d-.2)/1.0),k2=E((d-1.7)/1.0);
 bar(620,1300,260,800,'#e17055','🏠 דירה',k1>.5?'₪8,000':'₪4,000',L(.5,1,k1));
 bar(200,1300,260,800,'#00b894','🛒 סופר',k2>.5?'₪8,000':'₪4,000',L(.5,1,k2));
 if(d>3.0)stampT('בחודש',540,1520,E((d-3.0)/.3),'#ff5a5a',80,-.06)};
SC.cry=(t,d)=>{X.fillStyle='#0c1424';X.fillRect(0,0,W,H);glow(540,900,700,'rgba(140,200,255,A)',.15);
 GF(330,GY+260,1.5,'worried',t,{armL:2.6,armR:-2.6});ME(760,GY+260,1.5,'shock',t,{sweat:true,look:-1});
 [300,360].forEach((x,i)=>{X.fillStyle='#8fd6ff';X.beginPath();X.ellipse(x,GY-300+((t*80+i*30)%90),9,15,0,0,7);X.fill()});
 fadeIn(d,.1,()=>pill('היא בוכה',330,420,58,'rgba(0,0,0,.8)','#8fd6ff'));fadeIn(d,1.1,()=>pill('אתה רועד',760,560,58,'rgba(0,0,0,.8)','#fff'))};
SC.count=(t,d)=>{iceBg(t);snow(t,40);const nums=[[0,'5'],[1.05,'4'],[1.82,'3']];let n='5',s0=0;nums.forEach(([s,v])=>{if(d>=s){n=v;s0=s}});
 const k=E((d-s0)/.25);X.save();X.translate(540,900);X.scale(L(1.8,1,k),L(1.8,1,k));glow(0,0,380,'rgba(255,90,90,A)',.4);X.font='900 520px Heebo';X.textAlign='center';X.textBaseline='middle';X.lineWidth=30;X.strokeStyle='#000';X.strokeText(n,0,20);X.fillStyle='#ff5a5a';X.fillText(n,0,20);X.restore();
 clockFreeze('23:59:5'+(5+Math.min(2,Math.floor(d/0.9))),540,1400,.8,t,true)};
SC.choice=(t,d)=>choiceScene(['להקפיא','שכר דירה'],['להקפיא','סל הקניות'],t,d,3.5);
SC.tag=(t,d)=>tagScene(['תייגו את החבר','שמתלונן על','המחירים כל יום'],t,d);
SC.follow=(t,d)=>followScene(['עקבו לעוד','סיפורים מהעולם הזה'],t,d);
