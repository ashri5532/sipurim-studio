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

// ===== diapers-cop: ערב סילבסטר, שוטר, נער עם שקית חיתולים — והמנהל הוא אבא שלו =====
// palette: warm night, red/blue police lights (not noir blue)
function flash(t,a){const on=Math.sin(t*9)>0;glow(on?160:920,320,760,on?'rgba(255,40,70,A)':'rgba(50,110,255,A)',a??.28);glow(on?920:160,320,500,on?'rgba(50,110,255,A)':'rgba(255,40,70,A)',(a??.28)*.4)}
function nightBg(t){const g=X.createLinearGradient(0,0,0,H);g.addColorStop(0,'#1d0d24');g.addColorStop(.7,'#120818');g.addColorStop(1,'#07050b');X.fillStyle=g;X.fillRect(-200,-200,W+400,H+400)}
function fireworks(t,n,y0){for(let i=0;i<(n||4);i++){SEED=40+i;const cx=120+R()*840,cy=(y0||200)+R()*420,per=1.7+R()*.8,ph=R()*per,col=['#ffd34d','#ff5a7a','#7fd4ff','#b4ff7a'][i%4];
 const f=((t+ph)%per)/per;const r=40+220*E(f);X.save();X.globalAlpha=cl(1-f*1.1);X.fillStyle=col;for(let k=0;k<18;k++){const a=k/18*Math.PI*2;X.beginPath();X.arc(cx+Math.cos(a)*r,cy+Math.sin(a)*r+f*f*40,6,0,7);X.fill()}X.restore()}}
function policeCar(x,y,s,t,flip){X.save();X.translate(x,y);X.scale((flip?-1:1)*s,s);
 const on=Math.sin(t*9)>0;glow(-40,-250,260,'rgba(255,40,70,A)',on?.55:.15);glow(40,-250,260,'rgba(50,110,255,A)',on?.15:.55);
 X.fillStyle='rgba(0,0,0,.35)';X.beginPath();X.ellipse(0,0,290,26,0,0,7);X.fill();
 X.fillStyle='#f2f4f8';rr(-270,-160,540,125,44);X.fill();X.beginPath();X.moveTo(-150,-158);X.lineTo(-95,-235);X.lineTo(105,-235);X.lineTo(170,-158);X.closePath();X.fill();
 X.fillStyle='#1d2a44';X.beginPath();X.moveTo(-128,-162);X.lineTo(-86,-222);X.lineTo(0,-222);X.lineTo(0,-162);X.closePath();X.fill();X.beginPath();X.moveTo(14,-162);X.lineTo(14,-222);X.lineTo(98,-222);X.lineTo(146,-162);X.closePath();X.fill();
 X.fillStyle='#1f4fd1';X.fillRect(-270,-112,540,30);X.fillStyle='#e8f0ff';X.save();X.scale(flip?-1:1,1);X.font='900 34px Heebo';X.direction='rtl';X.textAlign='center';X.textBaseline='middle';X.fillText('משטרה',0,-96);X.restore();
 X.fillStyle=on?'#ff2d55':'#6a1020';rr(-70,-262,68,28,8);X.fill();X.fillStyle=on?'#1a2c80':'#3a7bff';rr(2,-262,68,28,8);X.fill();
 X.fillStyle='#ffe9a8';rr(240,-140,30,26,8);X.fill();X.fillStyle='#ff3b3b';rr(-270,-140,22,26,6);X.fill();
 X.fillStyle='#111';[-160,160].forEach(w=>{X.beginPath();X.arc(w,-34,44,0,7);X.fill();X.fillStyle='#777';X.beginPath();X.arc(w,-34,18,0,7);X.fill();X.fillStyle='#111'});X.restore()}
function superMarket(x,y,s,t,doorOpen){X.save();X.translate(x,y);X.scale(s,s);
 X.fillStyle='#2e2540';X.fillRect(-420,-720,840,720);X.fillStyle='#b8262f';X.fillRect(-440,-720,880,140);
 X.fillStyle='#fff';X.font='900 96px Heebo';X.direction='rtl';X.textAlign='center';X.textBaseline='middle';X.fillText('סופר השכונה',0,-648);
 [-1,1].forEach(sd=>{X.fillStyle='rgba(255,214,140,.85)';X.fillRect(sd>0?150:-390,-520,240,360);X.fillStyle='rgba(120,70,40,.55)';for(let r=0;r<3;r++)X.fillRect(sd>0?150:-390,-430+r*110,240,10);
  SEED=sd>0?7:8;for(let r=0;r<3;r++)for(let i=0;i<6;i++){X.fillStyle=SHIRTS[Math.floor(R()*10)];X.fillRect((sd>0?160:-380)+i*38,-472+r*110,28,42)}});
 X.fillStyle='rgba(190,230,255,.45)';const o=(doorOpen||0)*100;X.fillRect(-120-o,-440,120,440);X.fillRect(o,-440,120,440);X.fillStyle='rgba(255,240,200,.25)';X.fillRect(-120,-440,240,440);
 X.strokeStyle='#ccd';X.lineWidth=6;X.strokeRect(-120,-440,240,440);
 X.fillStyle='#0a0a12';X.fillRect(-440,0,880,14);X.restore()}
function capOn(x,y,s,flip){X.save();X.translate(x,y);X.scale((flip?-1:1)*s,s);X.fillStyle='#14213d';X.beginPath();X.ellipse(0,-414,62,34,0,Math.PI,0);X.fill();rr(-66,-422,132,20,8);X.fill();X.fillStyle='#0b1428';rr(-8,-412,86,14,7);X.fill();
 X.fillStyle='#ffd34d';X.beginPath();X.arc(0,-436,10,0,7);X.fill();X.beginPath();X.arc(-26,-262,11,0,7);X.fill();X.restore()}
const COP=(x,y,s,ex,t,o)=>{o=o||{};person(x,y,s,Object.assign({shirt:'#22407a',pants:'#14213d',skin:'#e0ac80',hair:'#2b1d14',ex:ex},o),t);capOn(x,y,s,o.flip)};
const TEEN=(x,y,s,ex,t,o)=>person(x,y,s,Object.assign({shirt:'#6b6f7c',pants:'#2d3142',skin:'#d9a07a',hair:'#111',ex:ex},o||{}),t);
function MGR(x,y,s,ex,t,o){o=o||{};person(x,y,s,Object.assign({shirt:'#f1f1f1',pants:'#33333d',skin:o.skin||'#f2c29a',hair:'#5a4a3a',tie:'#b8262f',ex:ex},o),t);
 X.save();X.translate(x,y);X.scale(s,s);X.fillStyle='#b8262f';rr(14,-270,34,18,4);X.fill();X.restore()}
function diaperBag(x,y,s,k){X.save();X.translate(x,y);X.scale(s,s);
 if(k>0){const a=E(k);X.save();X.translate(-70,-230+30*(1-a));X.rotate(-.25);X.fillStyle='#c98a3c';rr(-60,-50,120,90,40);X.fill();X.strokeStyle='#8a5a22';X.lineWidth=5;for(let i=-1;i<2;i++){X.beginPath();X.moveTo(i*30-8,-40);X.lineTo(i*30+8,-10);X.stroke()}X.restore()}
 if(k>1){const a=E(k-1);X.save();X.translate(10,-250+30*(1-a));X.fillStyle='#fff';X.fillRect(-36,-80,72,120);X.beginPath();X.moveTo(-36,-80);X.lineTo(0,-115);X.lineTo(36,-80);X.fill();X.fillStyle='#2e86de';X.fillRect(-36,-30,72,30);X.fillStyle='#fff';X.font='900 24px Heebo';X.direction='rtl';X.textAlign='center';X.textBaseline='middle';X.fillText('חלב',0,-15);X.restore()}
 if(k>2){const a=E(k-2);X.save();X.translate(85,-250+40*(1-a));X.rotate(.15);X.fillStyle='#8fd0ff';rr(-70,-110,140,170,18);X.fill();X.fillStyle='#fff';X.beginPath();X.arc(0,-50,32,0,7);X.fill();X.fillStyle='#f6d1b0';X.beginPath();X.arc(0,-50,24,0,7);X.fill();X.fillStyle='#111';X.beginPath();X.arc(-8,-54,3.5,0,7);X.arc(8,-54,3.5,0,7);X.fill();
  X.fillStyle='#1f4fd1';X.font='900 28px Heebo';X.direction='rtl';X.textAlign='center';X.textBaseline='middle';X.fillText('חיתולים',0,14);X.restore()}
 X.fillStyle='rgba(245,245,250,.93)';X.beginPath();X.moveTo(-150,-170);X.lineTo(150,-170);X.lineTo(125,0);X.lineTo(-125,0);X.closePath();X.fill();
 X.strokeStyle='rgba(245,245,250,.93)';X.lineWidth=16;X.beginPath();X.arc(-75,-170,45,Math.PI,0);X.stroke();X.beginPath();X.arc(75,-170,45,Math.PI,0);X.stroke();
 X.strokeStyle='rgba(0,0,0,.12)';X.lineWidth=4;X.beginPath();X.moveTo(-60,-150);X.lineTo(-40,-20);X.moveTo(50,-140);X.lineTo(70,-30);X.stroke();X.restore()}
function shelvesBg(t){X.fillStyle='#241c33';X.fillRect(0,0,W,H);for(let r=0;r<4;r++){const y=420+r*240;X.fillStyle='#3d3150';X.fillRect(0,y,W,22);SEED=60+r;for(let i=0;i<15;i++){X.fillStyle=SHIRTS[Math.floor(R()*10)];X.globalAlpha=.75;rr(12+i*72,y-120,56,118,8);X.fill()}X.globalAlpha=1}
 X.fillStyle='#3a2e2a';X.fillRect(0,GY,W,H-GY);glow(540,200,600,'rgba(255,230,180,A)',.12)}
function smallPhone(x,y,s){X.save();X.translate(x,y);X.scale(s,s);X.fillStyle='#111';rr(-22,-40,44,80,8);X.fill();X.fillStyle='#7fd4ff';rr(-16,-32,32,58,4);X.fill();X.restore()}
function apartment(t){roomBg(['#3b2a36','#2a1f2a'],['#4a3628','#2d2119']);
 X.fillStyle='#1a1020';rr(620,330,340,380,10);X.fill();X.save();rr(640,350,300,340,6);X.clip();X.fillStyle='#0d0716';X.fillRect(640,350,300,340);fireworks(t,2,380);X.restore();X.strokeStyle='#6d5560';X.lineWidth=12;X.strokeRect(640,350,300,340);X.beginPath();X.moveTo(790,350);X.lineTo(790,690);X.stroke();
 X.fillStyle='#7a6a8a';rr(80,1330,460,120,30);X.fill();X.fillStyle='#e8e0f0';rr(100,1300,150,60,25);X.fill();
 X.strokeStyle='#ffd34d';X.lineWidth=4;X.beginPath();X.moveTo(300,0);X.lineTo(300,250);X.stroke();X.fillStyle='#ffe9a8';X.beginPath();X.arc(300,270,26,0,7);X.fill();glow(300,280,380,'rgba(255,220,140,A)',.22)}
function teddy(x,y,s){X.save();X.translate(x,y);X.scale(s,s);X.fillStyle='#a0703c';X.beginPath();X.arc(0,-50,50,0,7);X.fill();X.beginPath();X.arc(0,-130,38,0,7);X.fill();X.beginPath();X.arc(-30,-160,14,0,7);X.arc(30,-160,14,0,7);X.fill();X.fillStyle='#111';X.beginPath();X.arc(-12,-135,4,0,7);X.arc(12,-135,4,0,7);X.fill();X.restore()}
function fridge(x,y,s,t,open){X.save();X.translate(x,y);X.scale(s,s);X.fillStyle='#d7dde3';rr(-230,-900,460,900,30);X.fill();
 const o=E(open);X.fillStyle='#f4fbff';rr(-205,-875,410,850,18);X.fill();glow(0,-820,420,'rgba(220,240,255,A)',.6*o);
 X.fillStyle='#c9d6e0';for(let i=0;i<4;i++)X.fillRect(-205,-660+i*190,410,12);X.fillStyle='#fff7d0';X.beginPath();X.arc(0,-850,16,0,7);X.fill();
 X.fillStyle='#bfc8d0';X.save();X.translate(205,-890);X.scale(1-o*.82,1);X.fillRect(0,0,410,880);X.restore();
 X.fillStyle='#e8eef3';X.beginPath();X.moveTo(230,-900);X.lineTo(230+260*o,-860);X.lineTo(230+260*o,-40);X.lineTo(230,0);X.closePath();X.fill();X.restore()}
function corridor(t){const g=X.createLinearGradient(0,0,0,H);g.addColorStop(0,'#2f3a40');g.addColorStop(.78,'#222b30');g.addColorStop(.78,'#4a4a52');g.addColorStop(1,'#2a2a30');X.fillStyle=g;X.fillRect(0,0,W,H);
 for(let i=0;i<5;i++){X.fillStyle='rgba(220,255,240,.55)';X.fillRect(120+i*200,120,120,20)}glow(540,140,700,'rgba(200,255,230,A)',.12);
 X.fillStyle='#3d4a52';[150,930].forEach(x=>{rr(x-90,700,180,800,8);X.fill()})}
function mop(x,y,s){X.save();X.translate(x,y);X.scale(s,s);X.strokeStyle='#c9a46a';X.lineWidth=12;X.beginPath();X.moveTo(0,0);X.lineTo(40,-560);X.stroke();X.fillStyle='#e8e8e8';rr(-70,-10,140,40,14);X.fill();
 X.fillStyle='#f1c40f';rr(110,-120,150,130,18);X.fill();X.restore()}
function photoFrame(x,y,s,t,tear){X.save();X.translate(x,y);X.scale(s,s);X.rotate(-.05);X.fillStyle='rgba(0,0,0,.4)';rr(-330,-260,680,540,10);X.fill();X.fillStyle='#f3e6cf';rr(-340,-280,680,540,10);X.fill();X.fillStyle='#c9b68c';X.fillRect(-310,-250,620,420);
 X.save();X.beginPath();X.rect(-310,-250,620,420);X.clip();
 person(-180,170,.75,{shirt:'#d35400',skin:'#e8b98f',hair:'#5a3b24',long:true,ex:'smile'},0);person(-20,170,.45,{shirt:'#2e86de',skin:'#d9a07a',hair:'#111',ex:'smile'},0);
 const off=tear*40;X.save();X.translate(off,off*.4);X.rotate(tear*.08);person(170,170,.8,{shirt:'#f1f1f1',skin:'#f2c29a',hair:'#5a4a3a',tie:'#b8262f',ex:'smile'},0);X.restore();X.restore();
 if(tear>0){X.strokeStyle='#120818';X.lineWidth=14;X.beginPath();X.moveTo(70,-280);X.lineTo(40,-150);X.lineTo(90,-40);X.lineTo(50,90);X.lineTo(80,260);X.stroke()}X.restore()}
function optCard2(x,y,num,txt,col,sc){X.save();X.translate(x,y);X.scale(sc,sc);X.fillStyle=col;rr(-235,-200,470,400,40);X.fill();X.fillStyle='#fff';X.font='900 130px Heebo';X.textAlign='center';X.textBaseline='middle';X.fillText(num,0,-105);X.font='900 50px Heebo';X.direction='rtl';txt.forEach((l,i)=>X.fillText(l,0,15+i*60));X.restore()}
function myChoice(o1,o2,t,d,t2){raysBg('rgba(255,70,90,.06)','#140a1c',540,900,t);flash(t,.18);const k=E(d/.4);X.save();X.globalAlpha=k;pill('מה אתה עושה?',540,300,60,'#ffd34d','#111');
 const p=1+.04*Math.sin(t*6);optCard2(785,840,'1',o1,'#1f4fd1',d>1.1?p:.92);optCard2(295,840,'2',o2,'#d63031',d>(t2||3.5)?2-p:.92);
 bigText(['כתבו 1 או 2','בתגובות 👇'],1250,78,'#ffd34d');X.restore()}

SC.cover=(t,d)=>{raysBg('rgba(255,60,80,.13)','#12081c',540,1150,t);flash(t,.3);
 policeCar(560,1010,1.25,t);
 COP(790,1660,1.45,'angry',t,{armL:1.25,armR:-.2});TEEN(330,1660,1.35,'shock',t,{sweat:true,look:1});diaperBag(430,1610,1.0,3);
 coverTitle('השוטר תפס אותו','עם שקית חיתולים',380,'#ff6b6b',t);
 pill('ערב סילבסטר 🎆',540,630,60,'rgba(0,0,0,.8)','#fff','#7fd4ff')};
SC.night=(t,d)=>{nightBg(t);fireworks(t,4,180);city(t);superMarket(540,1500,.95,t,0);policeCar(L(-300,760,E(d/1.6)),1640,.9,t);
 pill('ערב סילבסטר',540,300,62,'rgba(0,0,0,.8)','#ffd34d');
 fadeIn(d,1.4,()=>pill('אתה השוטר 👮',540,440,62,'#1f4fd1','#fff'))};
SC.call=(t,d)=>{shelvesBg(t);MGR(560,GY+250,1.6,'angry',t,{armR:-2.7});
 X.save();X.translate(560,GY+250);X.scale(1.6,1.6);smallPhone(80,-380,1);X.restore();
 pill('📞 מנהל הסופר מתקשר',540,300,58,'rgba(0,0,0,.82)','#fff');
 bubble('"גנב ביציאה!"',520,560,90,E((d-1.9)/.3),60,'#fff','#b8262f');if(d>1.9)flash(t,.22)};
SC.stop=(t,d)=>{nightBg(t);superMarket(540,1600,1.25,t,1);flash(t,.3);
 TEEN(L(540,380,E(d/1.0)),GY+300,1.4,'shock',t,{walk:d<1,sweat:true});diaperBag(L(615,455,E(d/1.0)),GY+150,.8,3);
 COP(800,GY+300,1.5,'angry',t,{armR:-2.4,flip:true});
 fadeIn(d,.1,()=>bubble('עצור!',820,560,80,E(d/.3),-40,'#1f4fd1','#fff'));
 stampT('בן 15',300,520,E((d-1.2)/.3),'#ff6b6b',100,-.1)};
SC.bag=(t,d)=>{raysBg('rgba(255,210,140,.07)','#1a0d1f',540,900,t);
 pill('בשקית:',540,300,64,'rgba(0,0,0,.8)','#fff');diaperBag(540,1380,2.2,cl(d-.9)+cl(d-1.6)+cl((d-2.05)*2.5));
 fadeIn(d,1.05,()=>tag('לחם',260,620,60,'#ffd34d'));fadeIn(d,1.7,()=>tag('חלב',540,560,60,'#fff'));fadeIn(d,2.3,()=>tag('חיתולים',820,620,60,'#8fd0ff'))};
SC.sister=(t,d)=>{nightBg(t);flash(t,.15);TEEN(540,GY+700,2.4,'worried',t,{look:-.5});
 bubble(['"זה לאחותי','הקטנה"'],540,470,90,E((d-.1)/.3),-40);
 fadeIn(d,1.7,()=>pill('הוא לוחש',540,1350,60,'rgba(0,0,0,.8)','#ffd34d'))};
SC.drive=(t,d)=>{nightBg(t);fireworks(t,3,220);X.save();X.translate(-((t*500)%1200),0);city(t);X.translate(1200,0);city(t);X.restore();
 X.fillStyle='#1a1622';X.fillRect(0,GY,W,H-GY);X.fillStyle='#e8d27a';for(let i=0;i<6;i++)X.fillRect(((i*220-t*900)%1320+1320)%1320-120,GY+150,120,14);
 policeCar(540,GY+120,1.5,t);X.strokeStyle='rgba(255,255,255,.25)';X.lineWidth=6;for(let i=0;i<5;i++){X.beginPath();X.moveTo(20,GY-60+i*30);X.lineTo(120,GY-60+i*30);X.stroke()}
 pill('מסיע אותו הביתה 🚓',540,300,60,'rgba(0,0,0,.8)','#fff','#ff5a7a')};
SC.home=(t,d)=>{apartment(t);teddy(350,GY+40,.8);kid(560,GY+150,1.7,'worried',t,{look:-1});
 pill('דירה קטנה',540,300,62,'rgba(0,0,0,.8)','#fff');
 fadeIn(d,1.2,()=>pill('ילדה בת שלוש',540,430,58,'#e84393','#fff'));
 stampT('לבד',780,980,E((d-2.4)/.3),'#ff6b6b',120,.1)};
SC.fridge=(t,d)=>{X.fillStyle='#1d1420';X.fillRect(0,0,W,H);glow(540,900,700,'rgba(220,240,255,A)',.15);fridge(470,1480,1.15,t,d/.6);
 stampT('ריק',540,860,E((d-.6)/.25),'#ff6b6b',140,-.12)};
SC.mom=(t,d)=>{corridor(t);MOMP(460,GY+250,1.5,'worried',t,{sweat:true,armR:-.6});mop(600,GY+250,1.1);
 clockBadge('02:40',540,560,.9);pill('אמא — משמרת כפולה',540,300,58,'rgba(0,0,0,.82)','#fff');
 fadeIn(d,2.0,()=>stampT('כל הלילה',540,800,E((d-2.0)/.3),'#ffd34d',90,-.06))};
SC.back=(t,d)=>{nightBg(t);fireworks(t,3,160);superMarket(540,1450,1.05,t,0);policeCar(330,1640,1.0,t);
 COP(820,1700,1.25,'neutral',t,{itemR:()=>{X.fillStyle='#e8d9b0';rr(-30,120,60,80,6);X.fill();X.fillStyle='#8a5a22';X.fillRect(-30,120,60,12)}});
 pill('חוזר לסגור את התיק 📁',540,300,58,'rgba(0,0,0,.82)','#fff')};
SC.mgr=(t,d)=>{nightBg(t);superMarket(540,1650,1.4,t,1);flash(t,.2);
 MGR(L(540,620,E(d/1.6)),GY+320,1.5,'neutral',t,{walk:d<1.6,itemR:()=>{X.fillStyle='#fff';rr(-40,120,80,100,6);X.fill();X.fillStyle='#999';for(let i=0;i<4;i++)X.fillRect(-28,140+i*18,56,5)}});
 pill('המנהל יוצא לחתום על התלונה',540,300,54,'rgba(0,0,0,.82)','#fff')};
SC.pale=(t,d)=>{nightBg(t);flash(t,.35);const k=E((d-1.2)/.8);
 const sk='rgb('+Math.round(L(242,232,k))+','+Math.round(L(194,228,k))+','+Math.round(L(154,220,k))+')';
 MGR(600,GY+760,2.5,d>1.0?'shock':'neutral',t,{skin:sk,sweat:d>1.4});
 policeCar(260,1150,.9,t,true); pill('הוא רואה את הנער',540,300,60,'rgba(0,0,0,.82)','#fff');
 fadeIn(d,1.3,()=>pill('ומחוויר...',540,430,62,'#fff','#111'))};
SC.dad=(t,d)=>{raysBg('rgba(255,60,80,.12)','#12081c',540,900,t);flash(t,.25);
 TEEN(300,GY+260,1.55,'worried',t,{look:1});MGR(790,GY+260,1.6,'shock',t,{skin:'#e8e4dc',look:-1});
 bubble(['"זה אבא','שלי"'],330,560,100,E((d-1.3)/.3),-20,'#fff','#b8262f');
 fadeIn(d,.1,()=>pill('הנער לוחש',540,300,58,'rgba(0,0,0,.8)','#ffd34d'))};
SC.photo=(t,d)=>{X.fillStyle='#160c18';X.fillRect(0,0,W,H);glow(540,900,700,'rgba(255,200,140,A)',.14);photoFrame(540,960,1.25,t,E((d-.8)/.8));
 pill('עזב אותם',540,320,62,'rgba(0,0,0,.82)','#fff');fadeIn(d,1.3,()=>stampT('לפני 7 שנים',540,1450,E((d-1.3)/.3),'#ff6b6b',96,-.06))};
SC.called=(t,d)=>{X.fillStyle='#12081c';X.fillRect(0,0,W,H);flash(t,.3);
 phoneScreen(()=>{hdr('שיחות אחרונות','#b8262f');X.font='900 46px Heebo';X.direction='rtl';X.textAlign='right';X.textBaseline='middle';
  [['משטרה  100','22:51',1],['ספק לחם','18:10',0],['ספק חלב','14:02',0]].forEach((r,i)=>{const y=-260+i*130;X.fillStyle=r[2]?'rgba(255,80,90,.25)':'rgba(255,255,255,.05)';rr(-210,y-55,420,110,16);X.fill();X.fillStyle=r[2]?'#ff8a8a':'#e9edef';X.textAlign='right';X.fillText(r[0],190,y);X.fillStyle='#9aa';X.textAlign='left';X.font='700 36px Heebo';X.fillText(r[1],-190,y);X.font='900 46px Heebo'});
 },t,false,1.15);
 stampT('הוא הזמין משטרה',540,1480,E((d-.8)/.3),'#ff6b6b',84,-.06)};
SC.choice=(t,d)=>{myChoice(['פותח תיק','החוק הוא','החוק'],['מעמת את','המנהל ומוותר','על התיק'],t,d,5.6);
 fadeIn(d,8.3,()=>pill('הרוב בתגובות קובע',540,1490,62,'#fff','#111'))};
SC.tag=(t,d)=>tagScene(['תייגו את החבר','שהיה מוותר','על התיק'],t,d);
SC.follow=(t,d)=>followScene(['עקבו לעוד','סיפורים מהרחוב'],t,d);
