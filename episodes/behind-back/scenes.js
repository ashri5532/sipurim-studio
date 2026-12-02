const SC={};
// ===== behind-back — בעולם הזה: מעל הראש של כל אחד רואים כמה פעמים הוא דיבר עליך מאחורי הגב =====
const rays=(c1,c2,cy,col)=>{const g=X.createLinearGradient(0,0,0,H);g.addColorStop(0,c1);g.addColorStop(1,c2);X.fillStyle=g;X.fillRect(0,0,W,H);for(let i=0;i<24;i++){if(i%2)continue;X.fillStyle=col;X.beginPath();X.moveTo(540,cy);const a=i/24*Math.PI*2,b=(i+1)/24*Math.PI*2;X.lineTo(540+Math.cos(a)*2500,cy+Math.sin(a)*2500);X.lineTo(540+Math.cos(b)*2500,cy+Math.sin(b)*2500);X.closePath();X.fill()}};
function fadeIn(d,s,fn){if(d<s)return;X.save();X.globalAlpha=E((d-s)/.35);fn();X.restore()}
const ncol=n=>n<=5?'#2ecc71':n<=60?'#f1c40f':n<1000?'#ff4d4d':'#ff7ad9';
function hexA(c){const r=parseInt(c.slice(1,3),16),g=parseInt(c.slice(3,5),16),b=parseInt(c.slice(5,7),16);return `rgba(${r},${g},${b},A)`}
const fmt=n=>n>=1000?n.toLocaleString('en-US'):String(n);
// floating "talk count" badge above a head; k = pop-in, n = number
function cnt(x,y,s,n,k,t,col){if(k<=0)return;const c=col||ncol(n);X.save();X.translate(x,y+Math.sin((t||0)*3+x)*8);const sc=s*(k<1?BK(k):1);X.scale(sc,sc);
 glow(0,0,160,hexA(c),.45);const txt=typeof n==='number'?fmt(n):n;X.font='900 84px Heebo';const w=Math.max(220,X.measureText(txt).width+90);
 X.fillStyle='rgba(8,10,20,.92)';rr(-w/2,-62,w,124,30);X.fill();X.strokeStyle=c;X.lineWidth=8;X.stroke();
 X.textAlign='center';X.textBaseline='middle';X.fillStyle=c;X.font='900 84px Heebo';X.direction='ltr';X.fillText(txt,0,6);
 X.beginPath();X.moveTo(-16,62);X.lineTo(16,62);X.lineTo(0,86);X.closePath();X.fill();X.restore()}
const cntUp=(n,k)=>Math.round(n*EIO(k));
function bubble(x,y,w,h,lines,col,tail){X.save();X.fillStyle='#fff';rr(x-w/2,y-h/2,w,h,46);X.fill();X.beginPath();X.moveTo(x+(tail||0)-30,y+h/2-4);X.lineTo(x+(tail||0)+10,y+h/2+80);X.lineTo(x+(tail||0)+40,y+h/2-4);X.fill();
 X.fillStyle=col||'#222';X.font='900 60px Heebo';X.direction='rtl';X.textAlign='center';X.textBaseline='middle';lines.forEach((l,i)=>X.fillText(l,x,y-(lines.length-1)*36+i*72));X.restore()}
const ME=(x,y,s,ex,t,o)=>person(x,y,s,Object.assign({shirt:'#2e86de',skin:'#f2c29a',hair:'#2b1d14',ex:ex},o||{}),t);
const MOM=(x,y,s,ex,t,o)=>person(x,y,s,Object.assign({shirt:'#e84393',pants:'#5b2c6f',skin:'#e8b98f',hair:'#6b4a2b',long:true,ex:ex},o||{}),t);
const FR=(x,y,s,ex,t,o)=>person(x,y,s,Object.assign({shirt:'#e67e22',pants:'#34495e',skin:'#d9a07a',hair:'#111',ex:ex},o||{}),t);
const BOSS=(x,y,s,ex,t,o)=>person(x,y,s,Object.assign({shirt:'#ecf0f1',pants:'#2c3e50',skin:'#f6d1b0',hair:'#888',bald:true,tie:'#c0392b',ex:ex},o||{}),t);
function phoneHand(){X.fillStyle='#16161c';rr(-22,110,44,80,10);X.fill()}
function room(c1,c2){const g=X.createLinearGradient(0,0,0,H);g.addColorStop(0,c1);g.addColorStop(.78,c2);g.addColorStop(.78,'#2a1f18');g.addColorStop(1,'#140f0b');X.fillStyle=g;X.fillRect(0,0,W,H)}
function door(x,y,open){X.fillStyle='#4a3424';X.fillRect(x-130,y-560,260,560);X.fillStyle='#fff3c4';X.fillRect(x-115,y-545,230,545);X.save();X.translate(x-115,y-545);X.scale(1-open*.75,1);X.fillStyle='#8a6d4a';X.fillRect(0,0,230,545);X.fillStyle='#d4af37';X.beginPath();X.arc(200,290,12,0,7);X.fill();X.restore()}
function optCard(x,y,num,txt,col,sc){X.save();X.translate(x,y);X.scale(sc,sc);X.fillStyle=col;rr(-235,-200,470,400,40);X.fill();X.fillStyle='#fff';X.font='900 140px Heebo';X.textAlign='center';X.textBaseline='middle';X.fillText(num,0,-80);X.font='900 50px Heebo';X.direction='rtl';txt.forEach((l,i)=>X.fillText(l,0,50+i*62));X.restore()}

// ===== scenes =====
SC.cover=(t,d)=>{rays('#2a0636','#0a0210',1200,'rgba(255,122,217,.09)');
 ME(540,2030,2.0,'shock',t,{armL:2.6,armR:-2.6,sweat:true});
 cnt(540,1040,1.3,300,1,t);cnt(190,1290,.75,9000,1,t);cnt(890,1290,.75,0,1,t);
 pill('בעולם הזה...',540,280,46,'rgba(0,0,0,.65)','#ff7ad9','#ff7ad9');
 X.save();const p=1+.03*Math.sin(t*6);X.translate(540,470);X.scale(p,p);X.font='900 116px Heebo';X.direction='rtl';X.textAlign='center';X.textBaseline='middle';X.lineJoin='round';X.lineWidth=24;X.strokeStyle='#000';
 X.strokeText('מעל הראש רואים',0,0);X.fillStyle='#fff';X.fillText('מעל הראש רואים',0,0);X.strokeText('מי דיבר עליך',0,145);X.fillStyle='#ffd34d';X.fillText('מי דיבר עליך',0,145);X.restore();
 pill('מאחורי הגב 😨',540,830,64,'rgba(0,0,0,.8)','#ff6b6b','#ff6b6b')};
SC.whisper=(t,d)=>{sky('#87c5ea','#d9eef8');city(t,true);
 ME(760,GY+300,1.3,'neutral',t,{look:1});
 person(260,GY+300,1.2,Object.assign(crowdP(4),{ex:'smile',armR:-1.2}),t);person(420,GY+300,1.2,Object.assign(crowdP(7),{ex:'neutral',flip:true}),t);
 if(Math.floor(d*3)%2===0){X.save();X.fillStyle='rgba(255,255,255,.9)';X.font='900 60px Heebo';X.textAlign='center';X.fillText('psst...',330,GY-280);X.restore()}
 cnt(260,GY-330,.8,cntUp(12,(d-.6)/1.5),E((d-.6)/.35),t);cnt(420,GY-330,.8,cntUp(5,(d-1)/1.2),E((d-1)/.35),t);
 bigText(['כמה פעמים','דיברו עליך'],330,108,'#fff');
 if(d>2.2)tag('מאחורי הגב',540,620,56,'#ff6b6b')};
SC.people=(t,d)=>{sky('#f6b26b','#ffe8c2');city(t,true);
 shop(220,GY+40,1.4);person(220,GY+310,1.1,Object.assign(crowdP(2),{ex:'smile'}),t);cnt(220,GY-280,.8,0,E((d-.2)/.35),t);
 house(540,GY-40,1.2);person(540,GY+310,1.1,Object.assign(crowdP(3),{ex:'neutral'}),t);cnt(540,GY-280,.8,3,E((d-3.5)/.35),t);
 BOSS(860,GY+310,1.15,'angry',t);cnt(860,GY-300,.85,cntUp(47,(d-5.5)/.9),E((d-5.5)/.35),t);
 fadeIn(d,0,()=>tag('המוכר',220,GY-430,44,'#fff'));fadeIn(d,2.6,()=>tag('השכן',540,GY-430,44,'#fff'));fadeIn(d,4.4,()=>tag('הבוס',860,GY-450,44,'#fff'))};
SC.trust=(t,d)=>{X.fillStyle='#0e1220';X.fillRect(0,0,W,H);glow(540,1100,700,'rgba(255,80,80,A)',.15);
 SEED=5;for(let i=0;i<8;i++){const x=110+i*125,y=GY+60+(i%2)*60;X.save();X.globalAlpha=.55;person(x,y,.8,Object.assign(crowdP(i),{ex:'neutral',flip:i%2===0}),t);X.restore();cnt(x,y-430,.45,Math.floor(R()*90)+1,E((d-.1*i)/.3),t)}
 ME(540,GY+330,1.5,'worried',t,{sweat:true});bigText(['לא סומך','על אף אחד'],380,120,'#ff6b6b')};
SC.mom=(t,d)=>{room('#5a3b52','#7a5468');door(800,1500,E(d/.8));
 ME(300,1880,1.35,d<3.0?'neutral':'shock',t,{look:1});
 const mx=L(800,690,E(d/1));MOM(mx,1880,1.4,'smile',t);
 cnt(mx,1880-1.4*404-130,1.05,cntUp(9000,(d-2.9)/1.2),E((d-2.9)/.35),t);
 fadeIn(d,.2,()=>pill('אמא נכנסת',540,300,58,'rgba(0,0,0,.75)','#fff'));
 if(d>3.9)fadeIn(d,3.9,()=>bigText(['9,000?!'],560,150,'#ff7ad9'))};
SC.phone=(t,d)=>{room('#5a3b52','#7a5468');glow(540,900,700,'rgba(255,170,220,A)',.25);
 MOM(540,2050,2.0,'smile',t,{armR:-2.7,itemR:phoneHand});cnt(860,1050,.8,9000,1,t);
 fadeIn(d,2.1,()=>bubble(470,560,820,300,['"הבן שלי?','הוא הכי מוכשר שיש"'],'#c0392b',60));
 fadeIn(d,3.4,()=>{X.save();X.translate(190,1000+Math.sin(t*4)*10);X.fillStyle='#ff4d7a';X.beginPath();X.moveTo(0,40);X.bezierCurveTo(-90,-20,-50,-90,0,-45);X.bezierCurveTo(50,-90,90,-20,0,40);X.fill();X.restore()})};
SC.rule=(t,d)=>{rays('#101830','#05070f',900,'rgba(255,255,255,.04)');
 cnt(540,620,1.4,'???',1,t,'#ffd34d');
 fadeIn(d,.2,()=>bigText(['המספר לא אומר','מה אמרו'],950,96,'#fff'));
 fadeIn(d,2.3,()=>bigText(['רק כמה.'],1240,150,'#ffd34d'));
 fadeIn(d,.6,()=>{tag('טוב?',300,1450,64,'#7dffb0');tag('רע?',780,1450,64,'#ff6b6b')})};
SC.friend=(t,d)=>{sky('#87c5ea','#d9eef8');city(t,true);
 ME(300,GY+330,1.35,'smile',t,{look:1,armR:-1.8});
 const fx=L(1300,760,E(d/1.2));FR(fx,GY+330,1.35,'smile',t,{walk:d<1.2,armL:1.8});
 cnt(fx,GY+330-1.35*404-120,1.0,cntUp(200,(d-3.7)/.9),E((d-3.7)/.35),t);
 pill('החבר הכי טוב שלך',540,280,58,'rgba(0,0,0,.75)','#fff')};
SC.look=(t,d)=>{sky('#5d6d7e','#aab7b8');city(t,true);
 ME(300,GY+330,1.35,d<2.0?'neutral':'worried',t,{look:1});FR(760,GY+330,1.35,d<4.1?'neutral':'shock',t,{look:-1});
 cnt(760,GY+330-1.35*404-120,1.0,200,1,t);
 if(d<2.0)fadeIn(d,.2,()=>bubble(330,560,520,200,['רגע, מה...'],'#222',-60));
 if(d>2.0){X.save();X.strokeStyle='rgba(255,255,255,.6)';X.setLineDash([14,12]);X.lineWidth=6;X.beginPath();X.moveTo(740,GY+330-1.35*372);X.lineTo(330,GY+330-1.35*404-160);X.stroke();X.restore();
  X.save();X.globalAlpha=E((d-2.0)/.4);X.setLineDash([16,12]);X.strokeStyle='#fff';X.lineWidth=6;rr(300-130,GY+330-1.35*404-182,260,124,30);X.stroke();X.fillStyle='#fff';X.font='900 84px Heebo';X.textAlign='center';X.textBaseline='middle';X.fillText('?',300,GY+330-1.35*404-118);X.restore()}
 if(d>4.1)bigText(['הפנים שלו','משתנות'],330,110,'#fff')};
SC.mine=(t,d)=>{rays('#3a0610','#0c0204',1250,'rgba(255,77,77,.1)');
 ME(540,2080,2.1,'shock',t,{sweat:true});
 cnt(540,980,L(1.2,1.6,E(d/.6)),cntUp(300,(d-.3)/1.3),E(d/.3),t,'#ff4d4d');
 bigText(['מעליך כתוב:'],380,104,'#fff');
 if(d>1.6)fadeIn(d,1.6,()=>pill('דיברת עליו יותר 😳',540,620,56,'rgba(0,0,0,.8)','#ffd34d','#ffd34d'))};
SC.choice=(t,d)=>{rays('#2a0636','#0a0210',900,'rgba(255,122,217,.06)');const k=E(d/.4);X.save();X.globalAlpha=k;pill('מה אתה עושה?',540,280,52,'#ffd34d','#111');
 const p=1+.04*Math.sin(t*6);optCard(785,830,'1',['מספר לו','מה אמרת עליו'],'#c0392b',d>.4&&d<3.0?p:.9);optCard(295,830,'2',['שואל קודם','מה הוא אמר עליך'],'#2e5bbf',d>3.0?2-p:.9);
 bigText(['כתבו 1 או 2','בתגובות 👇'],1270,80,'#ffd34d');X.restore()};
SC.tag=(t,d)=>{rays('#2a0636','#0a0210',900,'rgba(255,122,217,.06)');const k=E(d/.35);X.save();X.globalAlpha=k;
 bigText(['תייגו את החבר','שהמספר שלו','הכי גבוה 👇'],560,92,'#fff');cnt(540,1150,1,'???',1,t,'#ff7ad9');X.restore()};
SC.follow=(t,d)=>{rays('#2a0636','#0a0210',900,'rgba(255,122,217,.06)');const k=E(d/.35);X.save();X.globalAlpha=k;const p=1+.06*Math.sin(d*7);X.save();X.translate(540,880);X.scale(p,p);X.fillStyle='#fe2c55';rr(-330,-90,660,180,90);X.fill();X.fillStyle='#fff';X.font='900 84px Heebo';X.direction='rtl';X.textAlign='center';X.textBaseline='middle';X.fillText('+ עקבו',0,6);X.restore();bigText(['כל יום','סיפור חדש'],1110,72,'#fff');X.restore()};
