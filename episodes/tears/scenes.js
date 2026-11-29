const SC={};
// ===== props (tears — בעולם הזה: כל דמעה הופכת למטבע של עשרה שקלים) =====
const rays=(c1,c2,cy,col)=>{const g=X.createLinearGradient(0,0,0,H);g.addColorStop(0,c1);g.addColorStop(1,c2);X.fillStyle=g;X.fillRect(0,0,W,H);for(let i=0;i<24;i++){if(i%2)continue;X.fillStyle=col;X.beginPath();X.moveTo(540,cy);const a=i/24*Math.PI*2,b=(i+1)/24*Math.PI*2;X.lineTo(540+Math.cos(a)*2500,cy+Math.sin(a)*2500);X.lineTo(540+Math.cos(b)*2500,cy+Math.sin(b)*2500);X.closePath();X.fill()}};
function fadeIn(d,s,fn){if(d<s)return;X.save();X.globalAlpha=E((d-s)/.35);fn();X.restore()}
function stampT(txt,x,y,k,col,sz,rot){if(k<=0)return;X.save();X.translate(x,y);X.rotate(rot??-.18);X.scale(L(1.7,1,k),L(1.7,1,k));X.globalAlpha=cl(k*1.5);X.font=`900 ${sz||100}px Heebo`;X.direction='rtl';X.textAlign='center';X.textBaseline='middle';const w=X.measureText(txt).width+60;X.strokeStyle=col;X.lineWidth=14;rr(-w/2,-(sz||100)*.85,w,(sz||100)*1.7,20);X.stroke();X.fillStyle=col;X.fillText(txt,0,4);X.restore()}
// gold coin with 10₪
function coin(x,y,s,spin){X.save();X.translate(x,y);X.scale(s*Math.max(.15,Math.abs(Math.cos(spin||0))),s);
 X.fillStyle='#b8860b';X.beginPath();X.arc(0,6,60,0,7);X.fill();X.fillStyle='#ffd34d';X.beginPath();X.arc(0,0,60,0,7);X.fill();X.strokeStyle='#e0a800';X.lineWidth=6;X.beginPath();X.arc(0,0,46,0,7);X.stroke();
 X.fillStyle='#8a5a00';X.font='900 46px Heebo';X.direction='ltr';X.textAlign='center';X.textBaseline='middle';X.fillText('10₪',0,3);X.restore()}
function drop(x,y,s){X.save();X.translate(x,y);X.scale(s,s);X.fillStyle='#7fd3ff';X.beginPath();X.moveTo(0,-26);X.quadraticCurveTo(18,0,14,10);X.arc(0,10,14,0,Math.PI);X.quadraticCurveTo(-18,0,0,-26);X.fill();X.fillStyle='rgba(255,255,255,.8)';X.beginPath();X.arc(-5,6,4,0,7);X.fill();X.restore()}
// tears from a person's eyes: drop slides down cheek, falls, becomes coin at floorY
function crying(px,py,s,t,floorY,rate,off){const n=4;for(let e=0;e<2;e++)for(let i=0;i<n;i++){const ph=((t*rate+i/n+e*.37+(off||0))%1);const ex=px+(e?20:-20)*s+(e?8:-8)*s,ey=py-372*s+14*s;
 if(ph<.35){drop(ex,ey+ph/.35*60*s,s*.9)}else{const u=(ph-.35)/.65;const yy=L(ey+60*s,floorY,u*u);if(u<.55)drop(ex,yy,s*.9);else coin(ex,yy,.55,t*8+i)}}}
function coinStack(x,y,n,s){for(let i=0;i<n;i++)coin(x+((i*37)%11-5),y-i*14*s,s,0)}
function jar(x,y,s,fill,t){X.save();X.translate(x,y);X.scale(s,s);X.fillStyle='rgba(190,230,255,.25)';rr(-120,-300,240,300,40);X.fill();X.strokeStyle='rgba(220,240,255,.8)';X.lineWidth=8;rr(-120,-300,240,300,40);X.stroke();
 X.save();rr(-112,-292,224,284,34);X.clip();const top=-292+284*(1-fill);SEED=3;for(let r=0;r<16;r++)for(let c=0;c<5;c++){const yy=-30-r*28;if(yy<top)continue;coin(-90+c*45+(r%2)*20,yy,.4,0)}X.restore();
 X.fillStyle='#8a6d4a';rr(-100,-330,200,40,12);X.fill();X.restore()}
const ME=(x,y,s,ex,t,o)=>person(x,y,s,Object.assign({shirt:'#2e86de',skin:'#f2c29a',hair:'#2b1d14',ex:ex},o||{}),t);
const MOM=(x,y,s,ex,t,o)=>person(x,y,s,Object.assign({shirt:'#8e44ad',pants:'#3d2b4f',skin:'#e8b98f',hair:'#4a2c1a',long:true,ex:ex},o||{}),t);
const RICH=(x,y,s,ex,t,o)=>person(x,y,s,Object.assign({shirt:'#d4af37',pants:'#222',skin:'#d9a07a',hair:'#111',tie:true,ex:ex},o||{}),t);
function kitchenBg(lit){X.fillStyle='#0c0f1a';X.fillRect(0,0,W,H);glow(540,1150,lit?760:500,'rgba(255,210,140,A)',lit?.32:.18);
 X.fillStyle='#1a1f2e';X.fillRect(0,1500,W,420);X.fillStyle='#3a2a1e';rr(170,1300,740,40,12);X.fill();X.fillStyle='#2a1e15';X.fillRect(220,1340,30,260);X.fillRect(830,1340,30,260);
 X.fillStyle='#555';X.fillRect(536,0,8,110);X.fillStyle='#ffe9b0';X.beginPath();X.moveTo(490,110);X.lineTo(590,110);X.lineTo(650,200);X.lineTo(430,200);X.closePath();X.fill();
 X.fillStyle='#1f3a5a';rr(780,420,220,300,10);X.fill();X.fillStyle='#e8f1ff';X.beginPath();X.arc(890,520,40,0,7);X.fill()}
function note(x,y,s,rot,lines){X.save();X.translate(x,y);X.rotate(rot||0);X.scale(s,s);X.fillStyle='rgba(0,0,0,.3)';X.fillRect(-300,-190,620,400);X.fillStyle='#fff8dc';X.fillRect(-310,-200,620,400);X.strokeStyle='#e0cfa0';X.lineWidth=3;for(let i=0;i<5;i++){X.beginPath();X.moveTo(-280,-110+i*70);X.lineTo(280,-110+i*70);X.stroke()}
 X.fillStyle='#1b3a8a';X.font='700 italic 58px Heebo';X.direction='rtl';X.textAlign='center';X.textBaseline='middle';lines.forEach((l,i)=>{if(l)X.fillText(l,0,-110+i*80)});X.restore()}
function icon(x,y,em,lab){X.save();X.fillStyle='rgba(255,255,255,.12)';X.beginPath();X.arc(x,y,120,0,7);X.fill();X.font='120px Heebo';X.textAlign='center';X.textBaseline='middle';X.fillText(em,x,y);X.fillStyle='#fff';X.font='900 50px Heebo';X.direction='rtl';X.fillText(lab,x,y+180);X.restore()}
function optCard(x,y,num,txt,col,sc){X.save();X.translate(x,y);X.scale(sc,sc);X.fillStyle=col;rr(-230,-190,460,380,40);X.fill();X.fillStyle='#fff';X.font='900 140px Heebo';X.textAlign='center';X.textBaseline='middle';X.fillText(num,0,-70);X.font='900 50px Heebo';X.direction='rtl';txt.forEach((l,i)=>X.fillText(l,0,60+i*62));X.restore()}
function screen(x,y,w,h,draw){X.save();X.fillStyle='#111';rr(x-w/2-20,y-h/2-20,w+40,h+40,16);X.fill();X.beginPath();X.rect(x-w/2,y-h/2,w,h);X.clip();draw();X.restore()}

// ===== scenes =====
SC.cover=(t,d)=>{rays('#0a1f3d','#02060f',1250,'rgba(127,211,255,.09)');
 for(let i=0;i<7;i++){coinStack(90+i*150,1560,3+(i*5)%4,.7)}
 ME(540,1900,2.0,'worried',t,{armL:.3,armR:-.3});crying(540,1900,2.0,t,1560,.7);
 pill('בעולם הזה...',540,280,46,'rgba(0,0,0,.65)','#7fd3ff','#7fd3ff');
 X.save();const p=1+.03*Math.sin(t*6);X.translate(540,470);X.scale(p,p);X.font='900 124px Heebo';X.direction='rtl';X.textAlign='center';X.textBaseline='middle';X.lineJoin='round';X.lineWidth=24;X.strokeStyle='#000';
 X.strokeText('כל דמעה',0,0);X.fillStyle='#fff';X.fillText('כל דמעה',0,0);X.strokeText('שווה 10 ₪',0,150);X.fillStyle='#ffd34d';X.fillText('שווה 10 ₪',0,150);X.restore();
 pill('ואמא בוכה כל לילה 😢',540,790,58,'rgba(0,0,0,.8)','#ff8fa3','#ff8fa3')};
SC.prices=(t,d)=>{sky('#6b7a90','#c9d3e0');city(t,true);
 shop(540,GY+40,1.5);
 const items=[['🥛','חלב ↑'],['🍞','לחם ↑'],['🏠','שכ"ד ↑']];items.forEach(([em,p],i)=>fadeIn(d,.2+i*.35,()=>{X.fillStyle='rgba(255,255,255,.9)';X.beginPath();X.arc(240+i*300,620,85,0,7);X.fill();X.font='90px Heebo';X.textAlign='center';X.textBaseline='middle';X.fillText(em,240+i*300,620);tag(p,240+i*300,740,46,'#ff6b6b')}));
 bigText(['הכל התייקר'],380,110,'#fff');
 if(d>2.0){for(let i=0;i<3;i++){const x=220+i*320;person(x,GY+330,1.0,Object.assign(crowdP(i+2),{ex:'worried'}),t);crying(x,GY+330,1.0,t,GY+360,.9,i*.3)}
  fadeIn(d,2.0,()=>pill('בוכים בשביל לחיות',540,900,58,'rgba(0,0,0,.8)','#7fd3ff','#7fd3ff'))}};
SC.cinema=(t,d)=>{X.fillStyle='#120a14';X.fillRect(0,0,W,H);
 screen(540,560,860,420,()=>{X.fillStyle='#22304a';X.fillRect(0,0,W,H);for(let i=0;i<30;i++){SEED=i+9;X.fillStyle='rgba(160,200,255,.5)';X.fillRect(R()*W,((R()*800+t*400)%600)+340,3,30)}
  person(540,880,.8,{shirt:'#555',hair:'#222',ex:'worried'},t);X.fillStyle='#fff';X.font='900 52px Heebo';X.direction='rtl';X.textAlign='center';X.fillText('סרט עצוב מאוד 3',540,420)});
 for(let i=0;i<4;i++){const x=170+i*250;person(x,1950,1.05,Object.assign(crowdP(i+4),{ex:'worried'}),t);crying(x,1950,1.05,t,1830,1,i*.25)}
 X.fillStyle='#5a0f1e';for(let i=0;i<5;i++)rr(60+i*200,1720,180,240,20),X.fill();
 fadeIn(d,.3,()=>stampT('רק סרטים עצובים',540,1000,E((d-.3)/.4),'#ffd34d',62,-.08))};
SC.bank=(t,d)=>{sky('#9fb8cf','#e6eef5');city(t,true);bank(540,GY+40,1.3);
 const sh=L(0,-260,E(d/2));for(let i=0;i<5;i++){const x=980-i*190+sh*0;person(x,GY+340,.95,Object.assign(crowdP(i+1),{ex:'worried'}),t);crying(x,GY+340,.95,t,GY+370,.8,i*.2)}
 pill('🏦 תור לבכות ←',540,300,58,'rgba(0,0,0,.75)','#fff');
 fadeIn(d,1.0,()=>{X.fillStyle='#fff';rr(160,520,760,150,30);X.fill();X.fillStyle='#c0392b';X.font='900 54px Heebo';X.direction='rtl';X.textAlign='center';X.textBaseline='middle';X.fillText('הפקדת דמעות: קופה 3',540,598)})};
SC.rich=(t,d)=>{rays('#3d2e00','#120c00',1200,'rgba(255,211,77,.1)');
 for(let k=0;k<6;k++)coinStack(160+k*150,1800,8+((k*5)%7),.8);
 RICH(540,1750,1.8,'worried',t,{armL:.4,armR:-.4});crying(540,1750,1.8,t,1700,1.4);
 bigText(['מי שבוכה בקלות','עשיר'],360,100,'#ffd34d');
 fadeIn(d,1.2,()=>tag('💰 מיליונר הדמעות',540,620,52,'#fff'))};
SC.you=(t,d)=>{X.fillStyle='#0d1220';X.fillRect(0,0,W,H);glow(540,1100,600,'rgba(127,211,255,A)',.12);
 ME(540,2050,2.1,d<1.0?'neutral':'worried',t,{armL:.1,armR:-.1});
 if(d<1.0)bigText(['ואתה?'],420,140,'#fff');
 else{bigText(['בחיים לא בכית'],380,110,'#fff');
  fadeIn(d,1.0,()=>{X.fillStyle='rgba(0,0,0,.75)';rr(240,560,600,170,40);X.fill();X.fillStyle='#7fd3ff';X.font='900 80px Heebo';X.direction='ltr';X.textAlign='center';X.textBaseline='middle';X.fillText('💧 0',540,648)})}
 if(d>2.6)fadeIn(d,2.6,()=>stampT('אפילו לא פעם אחת',540,880,E((d-2.6)/.35),'#ff6b6b',60,-.1))};
SC.home=(t,d)=>{sky('#ffd9a8','#fff3e0');house(540,GY+60,1.6);
 bigText(['אבל בבית','תמיד יש כסף'],330,100,'#3a2a1e');
 const it=[[810,'🏠','שכר דירה',1.9],[540,'🍗','אוכל',2.6],[270,'🎁','חנוכה',3.4]];
 it.forEach(([x,em,lab,s])=>fadeIn(d,s,()=>{X.save();X.fillStyle='rgba(0,0,0,.55)';X.beginPath();X.arc(x,780,120,0,7);X.fill();X.font='110px Heebo';X.textAlign='center';X.textBaseline='middle';X.fillText(em,x,780);X.fillStyle='#fff';X.font='900 48px Heebo';X.direction='rtl';rr(x-130,925,260,70,35);X.fillStyle='rgba(0,0,0,.7)';X.fill();X.fillStyle='#fff';X.fillText(lab,x,962);X.restore();coin(x+90,690,.45,t*4)}));
 if(d>3.6){X.save();X.fillStyle='#2b6cb0';rr(380,1180,320,60,10);X.fill();for(let i=0;i<9;i++){const on=i<=Math.min(8,Math.floor((d-3.6)*6));X.fillStyle='#ecf0f1';X.fillRect(400+i*34,1120,16,60);if(on){X.fillStyle='#ffb020';X.beginPath();X.ellipse(408+i*34,1104,8,14+2*Math.sin(t*12+i),0,0,7);X.fill()}}X.restore()}};
SC.night=(t,d)=>{X.fillStyle='#05070e';X.fillRect(0,0,W,H);stars(t);
 X.fillStyle='#111726';X.fillRect(0,300,W,1620);X.fillStyle='#ffcf7a';const op=E(d/1.5);X.save();X.globalAlpha=.25+.6*op;X.beginPath();X.moveTo(700,600);X.lineTo(900,600);X.lineTo(1080,1920);X.lineTo(520,1920);X.closePath();X.fill();X.restore();
 X.fillStyle='#ffe3a8';X.fillRect(700,600,200,560);X.fillStyle='#0a0d18';X.fillRect(700,600,40,560);
 ME(L(180,380,E(d/2.2)),1950,1.5,'worried',t,{walk:d<2.2,look:1});
 pill('לילה אחד...',540,300,58,'rgba(0,0,0,.75)','#fff');
 if(d>2.0)fadeIn(d,2.0,()=>{tag('...שמע משהו מהמטבח',540,520,50,'#ffcf7a')})};
SC.mom=(t,d)=>{kitchenBg(true);
 jar(330,1300,1.3,L(.4,.85,E(d/3)),t);
 MOM(720,1950,1.75,'worried',t,{armL:.9,armR:-.2});if(d>3.8)crying(720,1950,1.75,t,1310,.8);
 pill('אמא. לבד. 2 בלילה.',540,280,54,'rgba(0,0,0,.75)','#fff');
 if(d>3.8)bigText(['והיא בוכה'],520,110,'#7fd3ff')};
SC.note=(t,d)=>{kitchenBg(true);X.fillStyle='rgba(0,0,0,.45)';X.fillRect(0,0,W,H);
 const k=E(d/.5);note(540,950,L(.6,1.25,k),-.05,['',d>2.6?'עוד 30 לילות':'',d>4.0?'ויש לו שנה':'',d>4.0?'של לימודים ❤️':'']);
 pill('פתק בכתב שלה',540,300,58,'rgba(0,0,0,.75)','#ffe9b0','#ffe9b0')};
SC.foryou=(t,d)=>{kitchenBg(true);jar(300,1300,1.3,.9,t);MOM(720,1950,1.75,'worried',t,{armL:.9,armR:-.2});crying(720,1950,1.75,t,1310,1);
 bigText(['היא בוכה','בשבילך'],330,110,'#fff');
 fadeIn(d,1.4,()=>tag('כל לילה',540,700,56,'#7fd3ff'));fadeIn(d,2.4,()=>stampT('כבר שנים',540,860,E((d-2.4)/.35),'#ff6b6b',70,-.1))};
SC.tear=(t,d)=>{X.fillStyle='#070912';X.fillRect(0,0,W,H);glow(540,900,700,'rgba(255,210,140,A)',.18);
 const z=L(2.4,3.2,E(d/3));const py=900+372*z;ME(540,py,z,'worried',t,{armL:.1,armR:-.1});
 const ex=540-20*z-8*z,ey=py-372*z+14*z;
 if(d<3.1){const u=cl(d/2.8);drop(ex,ey+u*110*z,z*.9)}
 else{const u=cl((d-3.1)/.6);const yy=L(ey+110*z,1480,u*u);if(u<.6)drop(ex,yy,z*.9);else coin(ex,yy,1.1,0);
  if(d>4.6){glow(ex,1480,260,'rgba(255,211,77,A)',.5*cl(1-(d-4.6)/1));bigText(['טינג.'],380,150,'#ffd34d')}}
 if(d<3.1)pill('משהו חם על הלחי...',540,300,56,'rgba(0,0,0,.75)','#fff')};
SC.turn=(t,d)=>{kitchenBg(true);coin(540,1500,.9,0);glow(540,1500,180,'rgba(255,211,77,A)',.35);
 ME(260,1950,1.7,'shock',t,{look:1});MOM(800,1950,1.7,d<1.9?'worried':'shock',t,{flip:d>1.9,look:-1});
 bigText(['הדמעה הראשונה','שלך'],330,100,'#ffd34d');
 if(d>1.9)fadeIn(d,1.9,()=>pill('אמא מסתובבת 😳',540,700,58,'rgba(0,0,0,.8)','#fff','#fff'))};
SC.choice=(t,d)=>{rays('#0a1f3d','#02060f',900,'rgba(127,211,255,.07)');const k=E(d/.4);X.save();X.globalAlpha=k;pill('מה אתה עושה?',540,280,52,'#ffd34d','#111');
 const p=1+.04*Math.sin(t*6);optCard(780,820,'1',['אומר לה להפסיק','גם בלי כסף'],'#c0392b',d>1.3&&d<5.3?p:.9);optCard(300,820,'2',['שותק ומהיום','בוכה במקומה'],'#2e5bbf',d>5.3?2-p:.9);
 bigText(['כתבו 1 או 2','בתגובות 👇'],1270,80,'#ffd34d');
 if(d>9.0)fadeIn(d,9.0,()=>pill('הרוב קובע אם יהיה פרק 2',540,1490,50,'rgba(0,0,0,.8)','#fff','#fff'));X.restore()};
SC.tag=(t,d)=>{rays('#0a1f3d','#02060f',900,'rgba(127,211,255,.07)');const k=E(d/.35);X.save();X.globalAlpha=k;bigText(['תייגו את החבר','שהיה מתעשר','בעולם הזה 😭💰'],640,86,'#fff');X.restore()};
SC.follow=(t,d)=>{rays('#0a1f3d','#02060f',900,'rgba(127,211,255,.07)');const k=E(d/.35);X.save();X.globalAlpha=k;const p=1+.06*Math.sin(d*7);X.save();X.translate(540,880);X.scale(p,p);X.fillStyle='#fe2c55';rr(-330,-90,660,180,90);X.fill();X.fillStyle='#fff';X.font='900 84px Heebo';X.direction='rtl';X.textAlign='center';X.textBaseline='middle';X.fillText('+ עקבו',0,6);X.restore();bigText(['כדי לא לפספס','את פרק 2'],1110,62,'#fff');X.restore()};
