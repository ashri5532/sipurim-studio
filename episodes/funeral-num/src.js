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
