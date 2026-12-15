const SC={};
// ===== parking — "מצאת חנייה ברוטשילד... מיליון שקל לפנות אותה" =====
function hand(t,a){X.translate(Math.sin(t*1.7)*a+Math.sin(t*3.9)*a*.4,Math.cos(t*1.3)*a*.8+Math.sin(t*2.7)*a*.3)}
function shake(k,t){if(k<=0)return;X.translate(Math.sin(t*61)*18*k,Math.cos(t*47)*14*k)}
function grain(t,a){SEED=1+Math.floor(t*30)%97;X.fillStyle=`rgba(255,255,255,${a||.04})`;for(let i=0;i<380;i++)X.fillRect(R()*W,R()*H,2,2);X.fillStyle=`rgba(0,0,0,${(a||.04)*1.6})`;for(let i=0;i<380;i++)X.fillRect(R()*W,R()*H,2,2)}
function txt(s,x,y,sz,col,o){o=o||{};X.save();X.font=`${o.w||900} ${sz}px Heebo`;X.direction=o.ltr?'ltr':'rtl';X.textAlign=o.al||'center';X.textBaseline='middle';X.lineJoin='round';X.lineWidth=o.lw||16;X.strokeStyle=o.sc||'rgba(0,0,0,.85)';X.strokeText(s,x,y);X.fillStyle=col;X.fillText(s,x,y);X.restore()}
function popIn(d,s,fn,dur){if(d<s)return;const k=BK((d-s)/(dur||.35));X.save();fn(k);X.restore()}
function stampT(s,x,y,k,col,sz,rot){if(k<=0)return;X.save();X.translate(x,y);X.rotate(rot??-.08);const sc=L(1.8,1,E(k));X.scale(sc,sc);X.globalAlpha=cl(k*1.6);X.font=`900 ${sz||110}px Heebo`;X.direction='rtl';X.textAlign='center';X.textBaseline='middle';const w=X.measureText(s).width+70;X.fillStyle='rgba(0,0,0,.65)';rr(-w/2,-(sz||110)*.85,w,(sz||110)*1.7,22);X.fill();X.strokeStyle=col;X.lineWidth=14;X.stroke();X.fillStyle=col;X.fillText(s,0,6);X.restore()}
function money(s,x,y,sz,col){txt(s,x,y,sz,col||'#7CFF6B',{ltr:true,sc:'rgba(0,30,0,.9)',lw:20})}
// ---------- HERO: muscular, handsome ----------
const SK='#c98d63',SKD='#a8704b',HR='#1a120c';
function heroHead(x,y,s,o,t){o=o||{};X.save();X.translate(x,y);X.scale(s,s);
 // neck
 X.fillStyle=SKD;rr(-34,40,68,70,20);X.fill();
 // jaw/face
 X.fillStyle=SK;X.beginPath();X.moveTo(-70,-30);X.quadraticCurveTo(-74,60,-40,92);X.quadraticCurveTo(0,118,40,92);X.quadraticCurveTo(74,60,70,-30);X.quadraticCurveTo(70,-110,0,-112);X.quadraticCurveTo(-70,-110,-70,-30);X.fill();
 // ears
 X.fillStyle=SKD;X.beginPath();X.ellipse(-72,0,14,24,0,0,7);X.ellipse(72,0,14,24,0,0,7);X.fill();
 // stubble
 X.fillStyle='rgba(40,25,15,.28)';X.beginPath();X.moveTo(-62,30);X.quadraticCurveTo(-58,80,-36,96);X.quadraticCurveTo(0,120,36,96);X.quadraticCurveTo(58,80,62,30);X.quadraticCurveTo(30,58,0,56);X.quadraticCurveTo(-30,58,-62,30);X.fill();
 // hair: fade + quiff
 X.fillStyle=HR;X.beginPath();X.moveTo(-72,-20);X.quadraticCurveTo(-80,-118,-10,-138);X.quadraticCurveTo(70,-150,86,-90);X.quadraticCurveTo(80,-60,72,-22);X.quadraticCurveTo(66,-70,20,-78);X.quadraticCurveTo(-30,-84,-58,-60);X.quadraticCurveTo(-66,-40,-72,-20);X.fill();
 X.fillStyle='rgba(26,18,12,.45)';X.fillRect(-74,-40,10,40);X.fillRect(64,-40,10,40);
 // brows
 const ex=o.ex||'cool';X.strokeStyle=HR;X.lineWidth=10;X.lineCap='round';X.beginPath();
 if(ex==='shock'||ex==='worried'){X.moveTo(-50,-46);X.lineTo(-16,-54);X.moveTo(50,-46);X.lineTo(16,-54)}else if(ex==='angry'){X.moveTo(-50,-52);X.lineTo(-14,-40);X.moveTo(50,-52);X.lineTo(14,-40)}else{X.moveTo(-50,-44);X.lineTo(-14,-46);X.moveTo(50,-44);X.lineTo(14,-46)}X.stroke();
 // eyes
 const ey=ex==='shock'?14:9,lk=(o.look||0)*6;[-32,32].forEach(e=>{X.fillStyle='#fff';X.beginPath();X.ellipse(e,-20,15,ey,0,0,7);X.fill();X.fillStyle='#3b2412';X.beginPath();X.arc(e+lk,-19,7,0,7);X.fill();X.fillStyle='#000';X.beginPath();X.arc(e+lk,-19,3.5,0,7);X.fill()});
 // nose
 X.strokeStyle=SKD;X.lineWidth=6;X.beginPath();X.moveTo(0,-10);X.lineTo(-8,26);X.lineTo(8,30);X.stroke();
 // mouth
 X.strokeStyle='#5a2a1a';X.lineWidth=7;X.beginPath();
 if(ex==='cool'){X.moveTo(-26,58);X.quadraticCurveTo(4,70,30,50)}else if(ex==='smile'){X.moveTo(-30,52);X.quadraticCurveTo(0,80,30,52)}else if(ex==='shock'){X.fillStyle='#3a1010';X.ellipse(0,62,14,18,0,0,7);X.fill()}else{X.moveTo(-22,64);X.quadraticCurveTo(0,54,22,64)}X.stroke();
 if(o.sweat){X.fillStyle='#8fd6ff';X.beginPath();X.ellipse(64,-60+((t||0)*50%40),8,13,0,0,7);X.fill();X.beginPath();X.ellipse(-60,-30+((t||0)*40%30),6,10,0,0,7);X.fill()}
 X.restore()}
// torso + arms (tank top) ; x,y = waist center
function heroBody(x,y,s,o,t){o=o||{};X.save();X.translate(x,y);X.scale(s,s);const top=o.top||'#f4f4f4';
 // arms behind/sides with big biceps
 const arm=(sd,rot,item)=>{X.save();X.translate(sd*150,-330);X.rotate(rot);X.fillStyle=SK;
  X.beginPath();X.ellipse(0,40,52,70,0,0,7);X.fill(); // delt/bicep
  X.fillStyle=SKD;X.beginPath();X.ellipse(sd*-8,70,34,46,0,0,7);X.globalAlpha=.25;X.fill();X.globalAlpha=1;X.fillStyle=SK;
  rr(-34,70,68,150,34);X.fill(); // forearm
  X.beginPath();X.arc(0,226,34,0,7);X.fill();if(item){X.save();X.translate(0,-30);item();X.restore()}X.restore()};
 arm(-1,o.armL??.18,o.itemL);arm(1,o.armR??-.18,o.itemR);
 // V torso
 X.fillStyle=SK;X.beginPath();X.moveTo(-170,-360);X.quadraticCurveTo(0,-400,170,-360);X.lineTo(110,0);X.lineTo(-110,0);X.closePath();X.fill();
 // tank top
 X.fillStyle=top;X.beginPath();X.moveTo(-108,-372);X.quadraticCurveTo(-60,-300,0,-298);X.quadraticCurveTo(60,-300,108,-372);X.lineTo(136,-330);X.lineTo(104,0);X.lineTo(-104,0);X.lineTo(-136,-330);X.closePath();X.fill();
 // pecs/abs shading on shirt
 X.strokeStyle='rgba(0,0,0,.12)';X.lineWidth=6;X.beginPath();X.moveTo(-90,-230);X.quadraticCurveTo(-40,-200,0,-226);X.quadraticCurveTo(40,-200,90,-230);X.moveTo(0,-220);X.lineTo(0,-40);X.moveTo(-50,-150);X.lineTo(50,-150);X.moveTo(-46,-90);X.lineTo(46,-90);X.stroke();
 // gold chain
 X.strokeStyle='#ffcf4a';X.lineWidth=7;X.beginPath();X.moveTo(-50,-392);X.quadraticCurveTo(0,-320,50,-392);X.stroke();
 X.restore()}
function hero(x,y,s,o,t){heroBody(x,y,s,o,t);heroHead(x,y-460*s,s*1.05,o,t)}
// ---------- SUIT MAN ----------
function suit(x,y,s,o,t){o=o||{};X.save();X.translate(x,y);X.scale(s,s);
 X.fillStyle='#0d0d12';rr(-120,-380,240,380,50);X.fill();
 X.fillStyle='#fff';X.beginPath();X.moveTo(-34,-372);X.lineTo(0,-260);X.lineTo(34,-372);X.closePath();X.fill();
 X.fillStyle='#8b0000';X.beginPath();X.moveTo(-10,-360);X.lineTo(10,-360);X.lineTo(16,-270);X.lineTo(0,-250);X.lineTo(-16,-270);X.closePath();X.fill();
 X.strokeStyle='#22222c';X.lineWidth=8;X.beginPath();X.moveTo(-40,-372);X.lineTo(-10,-200);X.moveTo(40,-372);X.lineTo(10,-200);X.stroke();
 const arm=(sd,rot,item)=>{X.save();X.translate(sd*110,-350);X.rotate(rot);X.fillStyle='#0d0d12';rr(-32,0,64,230,30);X.fill();X.fillStyle='#fff';rr(-30,214,60,18,6);X.fill();X.fillStyle='#e8c19a';X.beginPath();X.arc(0,250,28,0,7);X.fill();if(item)item();X.restore()};
 arm(-1,o.armL??.08,o.itemL);arm(1,o.armR??-.08,o.itemR);
 // head
 X.fillStyle='#e8c19a';rr(-26,-420,52,50,14);X.fill();X.beginPath();X.ellipse(0,-490,74,86,0,0,7);X.fill();
 X.fillStyle='#d8d8d8';X.beginPath();X.ellipse(0,-548,78,46,0,Math.PI,0);X.fill();X.fillRect(-78,-552,16,50);X.fillRect(62,-552,16,50);
 // sunglasses
 X.fillStyle='#050505';rr(-62,-512,56,34,10);X.fill();rr(6,-512,56,34,10);X.fill();X.fillRect(-8,-502,16,6);X.fillStyle='rgba(255,255,255,.35)';X.fillRect(-52,-506,18,6);X.fillRect(16,-506,18,6);
 X.strokeStyle='#6b3a2a';X.lineWidth=6;X.beginPath();X.moveTo(-24,-440);X.lineTo(24,-440);X.stroke();
 X.restore()}
const BRIEF=()=>{X.save();X.translate(0,300);X.fillStyle='#1b1b1b';rr(-90,-10,180,130,14);X.fill();X.fillStyle='#c9a227';X.fillRect(-90,40,180,8);X.fillStyle='#333';rr(-30,-34,60,28,10);X.fill();X.restore()};
const WATCH=()=>{X.save();X.translate(0,214);X.fillStyle='#c9a227';rr(-34,-14,68,28,8);X.fill();X.fillStyle='#111';X.beginPath();X.arc(0,0,20,0,7);X.fill();X.restore()};
// ---------- WORLD ----------
function bauhaus(x,w,h,col,day){X.fillStyle=col;rr(x,GY-h,w,h,20);X.fill();
 for(let fy=GY-h+60;fy<GY-80;fy+=130){X.fillStyle='rgba(255,255,255,.85)';rr(x+20,fy+70,w-40,18,8);X.fill();// rounded balcony
  for(let fx=x+40;fx<x+w-60;fx+=90){const on=((fx*7+fy*3)%5)<2;X.fillStyle=on&&!day?'rgba(255,205,120,.9)':'rgba(40,55,80,.85)';X.fillRect(fx,fy,50,60)}}}
function palm(x,y,s,t){X.save();X.translate(x,y);X.scale(s,s);X.strokeStyle='#5a4030';X.lineWidth=26;X.beginPath();X.moveTo(0,0);X.quadraticCurveTo(20,-200,0,-420);X.stroke();
 X.fillStyle='#2f6b3a';for(let i=0;i<7;i++){X.save();X.translate(0,-420);X.rotate(-1.4+i*.47+Math.sin((t||0)*1.3+i)*.04);X.beginPath();X.ellipse(110,0,120,26,.25,0,7);X.fill();X.restore()}X.restore()}
function streetNight(t,o){o=o||{};const g=X.createLinearGradient(0,0,0,H);g.addColorStop(0,'#1a1040');g.addColorStop(.5,'#5b2a6e');g.addColorStop(.78,'#e0675a');X.fillStyle=g;X.fillRect(-300,-300,W+600,H+600);
 glow(820,520,420,'rgba(255,180,120,A)',.35);
 bauhaus(-80,420,900,'#efe4cf');bauhaus(360,380,760,'#e6d6bb');bauhaus(760,440,980,'#f1e8d6');
 X.fillStyle='rgba(30,10,40,.35)';X.fillRect(-300,0,W+600,GY);
 // sidewalk + road
 X.fillStyle='#8c8079';X.fillRect(-300,GY-30,W+600,60);X.fillStyle='#2c2a33';X.fillRect(-300,GY+30,W+600,H);
 X.fillStyle='#f2f2f2';for(let i=-1;i<7;i++)X.fillRect(i*190+40,1760,110,14);
 if(o.parked!==false){// other parked cars (unless empty street)
  if(!o.empty){coupe(-120,1690,.9,'#3d5a80');coupe(1180,1690,.9,'#9a8c98')}}
 palm(130,GY-10,1.1,t);palm(980,GY-10,1.0,t);
 [[300,1],[760,1]].forEach(([lx])=>{X.fillStyle='#22202a';X.fillRect(lx-6,GY-560,12,540);X.fillStyle='#ffe2a8';rr(lx-26,GY-580,52,26,10);X.fill();glow(lx,GY-560,240,'rgba(255,220,160,A)',.45)})}
function coupe(x,y,s,col,o){o=o||{};X.save();X.translate(x,y);X.scale(s,s);const c=col||'#d62828';
 X.fillStyle='rgba(0,0,0,.4)';X.beginPath();X.ellipse(0,6,300,26,0,0,7);X.fill();
 X.fillStyle=c;X.beginPath();X.moveTo(-290,-40);X.quadraticCurveTo(-290,-110,-200,-120);X.lineTo(-120,-130);X.quadraticCurveTo(-40,-215,80,-210);X.quadraticCurveTo(170,-200,230,-130);X.quadraticCurveTo(300,-120,300,-50);X.lineTo(290,-20);X.lineTo(-280,-20);X.closePath();X.fill();
 X.fillStyle='#bfe3f7';X.beginPath();X.moveTo(-90,-132);X.quadraticCurveTo(-30,-195,70,-196);X.quadraticCurveTo(150,-190,200,-132);X.closePath();X.fill();
 X.fillStyle=c;X.fillRect(40,-198,10,70);
 if(o.driver){X.save();X.beginPath();X.moveTo(-90,-132);X.quadraticCurveTo(-30,-195,70,-196);X.lineTo(40,-132);X.closePath();X.clip();host(-10,12,.42,{ex:o.ex||'cool',bob:false},o.t);X.restore()}
 X.fillStyle='rgba(255,255,255,.4)';X.beginPath();X.moveTo(-60,-138);X.lineTo(-20,-180);X.lineTo(0,-180);X.lineTo(-40,-138);X.fill();
 X.fillStyle='rgba(0,0,0,.25)';X.fillRect(-280,-62,570,8);
 X.fillStyle='#fff2b0';rr(262,-100,34,22,8);X.fill();glow(290,-90,160,'rgba(255,240,180,A)',o.lights?.6:.15);X.fillStyle='#ff3b3b';rr(-290,-96,22,20,6);X.fill();
 [-180,180].forEach(w=>{X.fillStyle='#111';X.beginPath();X.arc(w,-26,56,0,7);X.fill();X.fillStyle='#c0c4cc';X.beginPath();X.arc(w,-26,30,0,7);X.fill();X.strokeStyle='#7d8591';X.lineWidth=5;for(let a=0;a<5;a++){X.beginPath();X.moveTo(w,-26);X.lineTo(w+Math.cos(a*1.26)*28,-26+Math.sin(a*1.26)*28);X.stroke()}});
 X.restore()}
function shekelStack(x,y,s,n,t){X.save();X.translate(x,y);X.scale(s,s);SEED=9;for(let i=0;i<n;i++){const r=Math.floor(i/6),c=i%6;billS(-250+c*100,-r*22,(R()-.5)*.08)}X.restore()}
function billS(x,y,rot){X.save();X.translate(x,y);X.rotate(rot);X.fillStyle='#e0a83a';rr(-50,-24,100,48,6);X.fill();X.strokeStyle='#a97416';X.lineWidth=3;rr(-44,-18,88,36,4);X.stroke();X.fillStyle='#7a4c0c';X.font='900 22px Heebo';X.textAlign='center';X.textBaseline='middle';X.direction='ltr';X.fillText('200₪',0,2);X.restore()}
function caseOpen(x,y,s,k,t){X.save();X.translate(x,y);X.scale(s,s);
 X.fillStyle='#141414';rr(-330,-20,660,300,26);X.fill();X.fillStyle='#2a2a2a';rr(-310,0,620,260,18);X.fill();
 X.save();X.beginPath();rr(-310,0,620,260,18);X.clip();for(let r=0;r<5;r++)for(let c=0;c<6;c++)billS(-250+c*100,30+r*48,0);X.restore();
 glow(0,120,420,'rgba(255,210,90,A)',.45*k);
 X.save();X.translate(0,-20);X.scale(1,-L(.05,1,k));X.fillStyle='#1b1b1b';rr(-330,0,660,300,26);X.fill();X.fillStyle='#c9a227';X.fillRect(-330,140,660,10);X.restore();
 X.restore()}
function manhole(x,y,s,t){X.save();X.translate(x,y);X.scale(s,s*.45);
 X.fillStyle='#1b1a1f';X.beginPath();X.arc(0,0,240,0,7);X.fill();X.fillStyle='#3a3840';X.beginPath();X.arc(0,0,220,0,7);X.fill();
 X.strokeStyle='#26242b';X.lineWidth=14;for(let i=-3;i<=3;i++){X.beginPath();X.moveTo(-200,i*56);X.lineTo(200,i*56);X.stroke()}
 X.restore();glow(x,y,260*s,'rgba(255,200,60,A)',.35+.15*Math.sin(t*4));
 // gold padlock
 X.save();X.translate(x,y-10*s);X.scale(s,s);X.strokeStyle='#ffd23f';X.lineWidth=18;X.beginPath();X.arc(0,-70,50,Math.PI,0);X.stroke();X.fillStyle='#ffcf2e';rr(-75,-70,150,120,18);X.fill();X.fillStyle='#b58900';X.beginPath();X.arc(0,-20,14,0,7);X.fill();X.fillRect(-6,-20,12,40);X.fillStyle='rgba(255,255,255,.4)';rr(-60,-60,30,90,10);X.fill();X.restore()}
// ================= SCENES =================
SC.cover=(t,d)=>{X.save();hand(t,3);streetNight(t,{});coupe(560,1690,1.35,'#d62828',{lights:true});X.restore();
 host(860,1600,1.05,{ex:'shock',pose:'shrug'},t);
 hero(260,1560,.82,{ex:'cool',itemR:BRIEF},t);
 X.fillStyle='rgba(8,6,20,.6)';X.fillRect(0,190,W,420);
 txt('מצאת חנייה בתל אביב',540,290,92,'#fff');
 txt('ומציעים לך',540,410,78,'#ffd166');
 popIn(d,.2,k=>{X.translate(540,535);X.scale(k,k);money('₪1,000,000',0,0,120)});
 grain(t)};
SC.found=(t,d)=>{X.save();hand(t,4);zoomCam(cl(d/3),1.0,1.12,560,1500);streetNight(t,{});const k=E(d/1.2);coupe(L(1300,560,k),1690,1.35,'#d62828',{lights:true,driver:true,ex:'smile',t});X.restore();
 popIn(d,1.0,k=>{X.translate(540,420);X.scale(k,k);pill('🅿️ רוטשילד · 19:00',0,0,62,'rgba(10,10,30,.85)','#7CFF6B','#7CFF6B')});grain(t)};
// inside the car: knock on window
function carInside(t,o){o=o||{};X.fillStyle='#0b0a10';X.fillRect(0,0,W,H);
 // window view
 X.save();X.beginPath();X.moveTo(0,180);X.lineTo(820,240);X.lineTo(900,1020);X.lineTo(0,1060);X.closePath();X.clip();X.save();X.translate(-200,-500);X.scale(1.2,1.2);streetNight(t,{empty:o.empty});X.restore();
 if(o.suit)o.suit();X.restore();
 X.strokeStyle='#18161f';X.lineWidth=40;X.beginPath();X.moveTo(0,180);X.lineTo(820,240);X.lineTo(900,1020);X.lineTo(0,1060);X.closePath();X.stroke();
 // dashboard + wheel
 X.fillStyle='#16141c';X.beginPath();X.moveTo(0,1060);X.lineTo(1080,980);X.lineTo(1080,1920);X.lineTo(0,1920);X.fill();
 X.fillStyle='#ff3b3b';X.globalAlpha=.6;rr(760,1040,180,14,6);X.fill();X.globalAlpha=1;}
SC.knock=(t,d)=>{X.save();shake(d>.4&&d<1.2?.35:0,t);carInside(t,{suit:()=>{hero(430,1180,1.0,{ex:'cool',armR:-2.3},t);if(d>.4)popIn(d,.4,k=>{X.translate(600,330);X.scale(k,k);txt('טוק טוק',0,0,90,'#fff')})}});
 host(830,2080,1.2,{ex:'shock',look:-1},t);X.restore();grain(t)};
SC.offer=(t,d)=>{X.save();hand(t,3);carInside(t,{suit:()=>{hero(430,1230,1.05,{ex:'cool',itemR:BRIEF},t)}});X.restore();
 host(840,2080,1.2,{ex:'cool',look:-1},t);
 popIn(d,.3,k=>{X.translate(540,1220);X.scale(k,k);money('₪100,000',0,0,140)});
 popIn(d,1.0,k=>{X.translate(540,1380);X.scale(k,k);pill('רק תפנה את החנייה',0,0,60,'rgba(0,0,0,.8)','#fff')});grain(t)};
SC.case=(t,d)=>{X.fillStyle='#07060c';X.fillRect(0,0,W,H);glow(540,1000,800,'rgba(255,200,80,A)',.25*E(d/.8));
 X.save();hand(t,3);caseOpen(540,1050,1.4,E(d/.7),t);X.restore();
 SEED=4;for(let i=0;i<18;i++){const fx=R()*W,sp=200+R()*300;X.save();X.globalAlpha=cl(d-.6);billS(fx,((R()*H+d*sp)%H),(R()-.5)+d)}X.restore&&0;X.globalAlpha=1;
 popIn(d,.6,k=>{X.translate(540,420);X.scale(k,k);txt('מלאה.',0,0,140,'#ffd166')});grain(t)};
SC.watch=(t,d)=>{X.fillStyle='#120a18';X.fillRect(0,0,W,H);X.save();hand(t,3);zoomCam(cl(d/3),1,1.2,540,900);hero(540,1720,1.7,{ex:'cool',armR:-2.0,itemR:WATCH},t);X.restore();
 popIn(d,.6,k=>{X.translate(540,1450);X.scale(k,k);money('₪500,000',0,0,150,'#7CFF6B')});
 popIn(d,.2,k=>{X.translate(540,300);X.scale(k,k);pill('אמרת לא',0,0,64,'rgba(0,0,0,.8)','#ff6b6b','#ff6b6b')});grain(t)};
SC.empty=(t,d)=>{X.save();hand(t,2);zoomCam(cl(d/4),1.15,1.0,540,1500);streetNight(t,{empty:true});coupe(560,1690,1.35,'#d62828',{lights:true,driver:true,ex:'shock',t});X.restore();
 X.fillStyle=`rgba(0,0,20,${.25+.1*Math.sin(t*3)})`;X.fillRect(0,0,W,H);
 popIn(d,.4,k=>{X.translate(540,420);X.scale(k,k);txt('הרחוב ריק.',0,0,120,'#fff')});
 popIn(d,1.4,k=>{X.translate(540,560);X.scale(k,k);txt('רק אתה.',0,0,96,'#ff6b6b')});grain(t,.06)};
SC.lock=(t,d)=>{const g=X.createLinearGradient(0,0,0,H);g.addColorStop(0,'#1a1040');g.addColorStop(.4,'#3a2050');X.fillStyle=g;X.fillRect(0,0,W,H);X.fillStyle='#2c2a33';X.fillRect(0,900,W,H);
 X.save();zoomCam(cl(d/3),1,1.2,640,1300);coupe(144,1290,2.2,'#d62828',{lights:true});manhole(780,1360,1.25,t);X.restore();
 popIn(d,.6,k=>{X.translate(540,330);X.scale(k,k);txt('מתחת לגלגל שלך',0,0,96,'#fff')});
 popIn(d,1.4,k=>{X.translate(540,470);X.scale(k,k);txt('מנעול מזהב.',0,0,110,'#ffd23f')});grain(t,.05)};
SC.ten=(t,d)=>{const left=Math.max(0,10-Math.floor(d*1.6));X.save();shake(.15,t);carInside(t,{suit:()=>{hero(470,1330,1.2,{ex:'angry',armR:-2.4},t)}});X.restore();
 X.fillStyle='rgba(120,0,0,.18)';X.fillRect(0,0,W,H);
 popIn(d,.2,k=>{X.translate(540,1230);X.scale(k,k);money('₪1,000,000',0,0,130)});
 clockBadge('00:'+String(left).padStart(2,'0'),540,380,1.2);
 host(840,2080,1.2,{ex:'shock',look:-1},t);grain(t)};
SC.choice=(t,d)=>{const g=X.createLinearGradient(0,0,0,H);g.addColorStop(0,'#14102a');g.addColorStop(1,'#05040c');X.fillStyle=g;X.fillRect(0,0,W,H);
 X.save();X.translate(540,1000);X.rotate(t*.05);for(let i=0;i<24;i+=2){X.fillStyle='rgba(124,255,107,.05)';X.beginPath();X.moveTo(0,0);X.arc(0,0,2400,i/24*Math.PI*2,(i+1)/24*Math.PI*2);X.closePath();X.fill()}X.restore();
 txt('מה אתה עושה?',540,300,120,'#fff');
 popIn(d,.4,k=>{X.translate(540,560);X.scale(k,k);pill('1 = לוקח את המיליון ונוסע 💰',0,0,58,'#1f8a3b','#fff')});
 popIn(d,1.6,k=>{X.translate(540,760);X.scale(k,k);pill('2 = נשאר ופותח את המנעול 🔒',0,0,58,'#b8860b','#fff')});
 host(540,1800,1.1,{ex:'shock',pose:'shrug'},t);grain(t)};
SC.tag=(t,d)=>{X.fillStyle='#0b0a14';X.fillRect(0,0,W,H);X.save();zoomCam(cl(d/4),1,1.08,540,1500);streetNight(t,{});coupe(560,1690,1.35,'#d62828',{lights:true});X.restore();
 X.fillStyle='rgba(8,6,20,.7)';X.fillRect(0,250,W,560);
 txt('הרוב בתגובות',540,350,90,'#fff');txt('קובע את פרק 2 👇',540,470,90,'#ffd166');
 popIn(d,1.2,k=>{X.translate(540,680);X.scale(k,k);pill('תייגו את החבר שהיה מוכר הכול בשביל חנייה',0,0,44,'#e63946','#fff')})};
