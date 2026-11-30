const SC={};
// ===== props (three-choices — "מה היית עושה?" 3 בחירות מהירות) =====
const rays=(c1,c2,cy,col)=>{const g=X.createLinearGradient(0,0,0,H);g.addColorStop(0,c1);g.addColorStop(1,c2);X.fillStyle=g;X.fillRect(0,0,W,H);for(let i=0;i<24;i++){if(i%2)continue;X.fillStyle=col;X.beginPath();X.moveTo(540,cy);const a=i/24*Math.PI*2,b=(i+1)/24*Math.PI*2;X.lineTo(540+Math.cos(a)*2500,cy+Math.sin(a)*2500);X.lineTo(540+Math.cos(b)*2500,cy+Math.sin(b)*2500);X.closePath();X.fill()}};
function fadeIn(d,s,fn){if(d<s)return;X.save();X.globalAlpha=E((d-s)/.35);fn();X.restore()}
function stampT(txt,x,y,k,col,sz,rot){if(k<=0)return;X.save();X.translate(x,y);X.rotate(rot??-.18);X.scale(L(1.7,1,k),L(1.7,1,k));X.globalAlpha=cl(k*1.5);X.font=`900 ${sz||100}px Heebo`;X.direction='rtl';X.textAlign='center';X.textBaseline='middle';const w=X.measureText(txt).width+60;X.strokeStyle=col;X.lineWidth=14;rr(-w/2,-(sz||100)*.85,w,(sz||100)*1.7,20);X.stroke();X.fillStyle=col;X.fillText(txt,0,4);X.restore()}
function optCard(x,y,num,txt,col,sc,em){X.save();X.translate(x,y);X.scale(sc,sc);X.fillStyle='rgba(0,0,0,.35)';rr(-222,-176,460,400,40);X.fill();X.fillStyle=col;rr(-230,-190,460,400,40);X.fill();X.fillStyle='#fff';X.font='900 130px Heebo';X.textAlign='center';X.textBaseline='middle';X.fillText(num,0,-90);if(em){X.font='90px Heebo';X.fillText(em,0,30)}X.font='900 52px Heebo';X.direction='rtl';txt.forEach((l,i)=>X.fillText(l,0,(em?130:60)+i*62));X.restore()}
// round badge "בחירה X/3"
function stepBadge(n,y,col){pill(`בחירה ${n} מתוך 3`,540,y,52,col||'#ffd34d','#111')}
// countdown 10 → 0 over dur seconds
function countdown(x,y,d,dur){const left=Math.max(0,Math.ceil(10-d/dur*10));const urg=left<=3;X.save();X.translate(x,y);const p=1+.08*Math.max(0,1-((d/dur*10)%1)*3);X.scale(p,p);X.fillStyle='rgba(10,14,28,.92)';X.beginPath();X.arc(0,0,92,0,7);X.fill();
 X.strokeStyle=urg?'#ff4d4d':'#ffd34d';X.lineWidth=14;X.beginPath();X.arc(0,0,78,-Math.PI/2,-Math.PI/2+Math.PI*2*(left/10));X.stroke();X.fillStyle=urg?'#ff4d4d':'#fff';X.font='900 86px Heebo';X.direction='ltr';X.textAlign='center';X.textBaseline='middle';X.fillText(String(left),0,6);X.restore()}
function wallet(x,y,s,open){X.save();X.translate(x,y);X.scale(s,s);X.fillStyle='#5a3418';rr(-200,-120,400,240,30);X.fill();X.fillStyle='#7a4a24';rr(-200,-120,400,90+70*(1-open),30);X.fill();X.strokeStyle='#c08a4a';X.lineWidth=6;X.setLineDash([16,12]);rr(-182,-102,364,204,22);X.stroke();X.setLineDash([]);X.fillStyle='#d4af37';X.beginPath();X.arc(150,-30+60*(1-open),22,0,7);X.fill();X.restore()}
function bigBill(x,y,s,rot){X.save();X.translate(x,y);X.rotate(rot||0);X.scale(s,s);X.fillStyle='#3fa36b';rr(-150,-72,300,144,14);X.fill();X.strokeStyle='#22764a';X.lineWidth=6;rr(-134,-56,268,112,10);X.stroke();X.fillStyle='#fff';X.font='900 64px Heebo';X.direction='ltr';X.textAlign='center';X.textBaseline='middle';X.fillText('₪1000',0,4);X.restore()}
function minus(x,y,d,s0){if(d<s0)return;const u=cl((d-s0)/1.4);X.save();X.globalAlpha=1-u*.6;X.font='900 76px Heebo';X.direction='ltr';X.textAlign='center';X.textBaseline='middle';X.lineJoin='round';X.lineWidth=14;X.strokeStyle='#000';const yy=y-u*90;X.strokeText('-₪1000',x,yy);X.fillStyle='#ff4d4d';X.fillText('-₪1000',x,yy);X.restore()}
function thought(x,y,w,h,draw,a){X.save();X.globalAlpha=a??1;X.fillStyle='#fff';X.beginPath();X.ellipse(x,y,w/2,h/2,0,0,7);X.fill();[[x+w*.18,y+h*.62,22],[x+w*.26,y+h*.85,13]].forEach(([cx,cy,r])=>{X.beginPath();X.arc(cx,cy,r,0,7);X.fill()});X.save();X.beginPath();X.ellipse(x,y,w/2-16,h/2-12,0,0,7);X.clip();X.translate(x,y);draw();X.restore();X.restore()}
function tTxt(txt,sz,col){X.fillStyle=col||'#222';X.font=`900 ${sz||46}px Heebo`;X.direction='rtl';X.textAlign='center';X.textBaseline='middle';X.fillText(txt,0,4)}
function polaroid(x,y,s,rot,a,draw){X.save();X.globalAlpha=a;X.translate(x,y);X.rotate(rot);X.scale(s,s);X.fillStyle='rgba(0,0,0,.35)';X.fillRect(-122,-132,250,290);X.fillStyle='#fafafa';X.fillRect(-130,-140,260,300);X.fillStyle='#8fc1e8';X.fillRect(-112,-122,224,200);X.save();X.beginPath();X.rect(-112,-122,224,200);X.clip();draw();X.restore();X.restore()}
const ME=(x,y,s,ex,t,o)=>person(x,y,s,Object.assign({shirt:'#2e86de',skin:'#f2c29a',hair:'#2b1d14',ex:ex},o||{}),t);
const FR=(x,y,s,ex,t,o)=>person(x,y,s,Object.assign({shirt:'#e67e22',pants:'#34495e',skin:'#d9a07a',hair:'#111',ex:ex},o||{}),t);
const MOM=(x,y,s,ex,t,o)=>person(x,y,s,Object.assign({shirt:'#8e44ad',pants:'#3d2b4f',skin:'#e8b98f',hair:'#4a2c1a',long:true,ex:ex},o||{}),t);
const BG1=()=>rays('#0b2a1c','#02100a',960,'rgba(63,163,107,.09)'); // choice 1 green
const BG2=()=>rays('#1b0f3d','#07031a',960,'rgba(160,120,255,.09)'); // choice 2 purple
const BG3=()=>rays('#3d0a0a','#140202',960,'rgba(255,80,80,.10)'); // choice 3 red
function voteScene(t,d,bg,n,c1,c2,e1,e2,col1,col2,t1,t2,dur){bg();stepBadge(n,250,n===3?'#ff6b6b':'#ffd34d');countdown(540,470,d,dur);
 const p=1+.05*Math.sin(t*7);const k1=E((d-t1)/.3),k2=E((d-t2)/.3);
 if(d>t1-.2){X.save();X.globalAlpha=cl(k1*1.5);optCard(785,930,'1',c1,col1,(d<t2?p:.92)*L(.6,1,k1),e1);X.restore()}
 if(d>t2-.2){X.save();X.globalAlpha=cl(k2*1.5);optCard(295,930,'2',c2,col2,(d>t2?p:.92)*L(.6,1,k2),e2);X.restore()}}

// ===== scenes =====
SC.cover=(t,d)=>{rays('#3d0a0a','#0a0202',1180,'rgba(255,211,77,.10)');
 const cards=[[800,'1','#3fa36b',-.12],[540,'2','#7b4fd6',0],[280,'3','#d63031',.12]];
 cards.forEach(([x,n,c,r],i)=>{X.save();X.translate(x,1060+Math.sin(t*3+i)*10);X.rotate(r);X.fillStyle='rgba(0,0,0,.4)';rr(-100,-120,210,250,30);X.fill();X.fillStyle=c;rr(-110,-130,220,250,30);X.fill();X.strokeStyle='#fff';X.lineWidth=8;rr(-110,-130,220,250,30);X.stroke();X.fillStyle='#fff';X.font='900 160px Heebo';X.textAlign='center';X.textBaseline='middle';X.fillText(n,0,0);X.restore()});
 ME(540,1960,1.55,'shock',t,{armL:.5,armR:-.5,sweat:true});
 pill('מה היית עושה? 🤔',540,280,50,'rgba(0,0,0,.7)','#ffd34d','#ffd34d');
 X.save();const p=1+.03*Math.sin(t*6);X.translate(540,500);X.scale(p,p);X.font='900 150px Heebo';X.direction='rtl';X.textAlign='center';X.textBaseline='middle';X.lineJoin='round';X.lineWidth=26;X.strokeStyle='#000';
 X.strokeText('3 בחירות',0,0);X.fillStyle='#fff';X.fillText('3 בחירות',0,0);X.font='900 92px Heebo';X.lineWidth=20;X.strokeText('10 שניות לכל אחת',0,150);X.fillStyle='#ffd34d';X.fillText('10 שניות לכל אחת',0,150);X.restore();
 pill('רוב האנשים נופלים בשלישית 😳',540,790,50,'rgba(0,0,0,.85)','#ff8f8f','#ff8f8f')};
SC.rules=(t,d)=>{X.fillStyle='#0d1220';X.fillRect(0,0,W,H);glow(540,800,700,'rgba(255,211,77,A)',.12);
 X.save();X.translate(540,760);X.scale(2.2,2.2);X.translate(-540,-760);countdown(540,760,d,4.2);X.restore();
 bigText(['אל תחשוב.'],330,110,'#fff');fadeIn(d,.9,()=>bigText(['תענה.'],470,120,'#ffd34d'));
 ME(540,1960,1.5,d<1.8?'worried':'shock',t,{sweat:true});
 if(d>1.8)fadeIn(d,1.8,()=>stampT('השלישית הכי קשה',540,1180,E((d-1.8)/.35),'#ff4d4d',70,-.1))};
SC.wallet=(t,d)=>{BG1();stepBadge(1,250);
 bigText(['מצאת ארנק'],430,110,'#fff');
 const op=E((d-1.6)/.6);wallet(540,1000,1.5,op);
 if(d>2.6){const n=Math.min(5,Math.floor((d-2.6)*4)+1);for(let i=0;i<n;i++)bigBill(540+(i-2)*40,830-i*30-E((d-2.6-i*.25)/.4)*60,.95,(i-2)*.08)}
 if(d>2.6)fadeIn(d,2.6,()=>pill('☀️ כל בוקר: ₪1000',540,1360,60,'rgba(0,0,0,.8)','#7dff9f','#7dff9f'));
 ME(540,1980,1.15,d>2.6?'smile':'neutral',t)};
SC.lose=(t,d)=>{sky('#6b7a90','#c9d3e0');city(t,true);shop(780,GY+30,1.3);
 ME(780,GY+330,1.05,'smile',t,{armR:-.9,itemR:()=>bigBill(0,150,.5,0)});
 const ppl=[[300,1],[160,4],[460,6]];ppl.forEach(([x,i],k)=>{const hit=d>1.4+k*1.1;person(x,GY+330,.95,Object.assign(crowdP(i),{ex:hit?'shock':'neutral'}),t);minus(x,GY-160,d,1.4+k*1.1)});
 pill('אבל...',540,280,60,'rgba(0,0,0,.75)','#fff');
 fadeIn(d,.8,()=>bigText(['אתה מוציא —','מישהו אחר מאבד'],460,84,'#fff'))};
SC.mom1=(t,d)=>{X.fillStyle='#1a0d10';X.fillRect(0,0,W,H);glow(540,1000,700,'rgba(255,90,90,A)',.18);
 house(540,1200,1.8,'#c9b48a');MOM(540,1960,1.75,'shock',t,{armL:.6,armR:-.6});minus(540,820,d,.25);
 bigText(['גם אמא שלך'],330,120,'#ff8f8f')};
SC.vote1=(t,d)=>{voteScene(t,d,BG1,1,['לוקח'],['זורק לים'],'💰','🌊','#2f8f5b','#2e5bbf',.0,1.9,4.1)};
SC.mind=(t,d)=>{BG2();stepBadge(2,250,'#c9a7ff');
 bigText(['ליום אחד','שומע מחשבות'],430,100,'#fff');
 const ppl=[[220,2],[540,5],[860,8]];ppl.forEach(([x,i],k)=>{person(x,1960,1.05,Object.assign(crowdP(i),{ex:'neutral'}),t);
  fadeIn(d,1.2+k*.5,()=>thought(x,1060,280,170,()=>tTxt(['רעב 🍕','משעמם','מה השעה?'][k],44)))});
 fadeIn(d,.6,()=>{X.font='120px Heebo';X.textAlign='center';X.textBaseline='middle';X.fillText('🧠',540,720)})};
SC.friend=(t,d)=>{BG2();ME(300,1960,1.5,'worried',t,{look:1});FR(780,1960,1.5,'smile',t,{look:-1});
 pill('החבר הכי טוב שלך',780,1080,46,'rgba(0,0,0,.8)','#fff');
 thought(700,620,520,300,()=>{const blur=Math.max(0,1-(d-1.4)/1.2);if(blur>0){X.globalAlpha=1;tTxt('?????',80,'#999')}else tTxt('מה הוא באמת חושב...',40,'#7b4fd6')});
 bigText(['מה הוא באמת','חושב עליך?'],300,90,'#fff')};
SC.hears=(t,d)=>{BG2();ME(300,1960,1.5,'shock',t,{look:1,sweat:true});FR(780,1960,1.5,'shock',t,{look:-1});
 thought(330,820,420,240,()=>tTxt(d<.9?'...':'רגע, הוא שומע?!',40,'#c0392b'),E(d/.3));
 bigText(['אבל גם הוא','שומע את שלך'],320,96,'#ffd34d')};
SC.vote2=(t,d)=>{voteScene(t,d,BG2,2,['מקשיב'],['לא רוצה','לדעת'],'👂','🎧','#7b4fd6','#2c3e50',.0,1.8,4.1)};
SC.last=(t,d)=>{BG3();const sh=d>1.3?Math.sin(t*60)*6*cl(1-(d-1.3)/.6):0;X.save();X.translate(sh,0);
 pill('בחירה 3 מתוך 3',540,250,52,'#ff6b6b','#111');bigText(['בחירה','אחרונה'],560,150,'#fff');
 fadeIn(d,1.3,()=>stampT('הכי קשה',540,960,E((d-1.3)/.3),'#ff4d4d',110,-.12));
 ME(540,1980,1.3,'worried',t,{sweat:true});X.restore()};
SC.million=(t,d)=>{rays('#3d2e00','#120c00',900,'rgba(255,211,77,.1)');
 phoneBig(540,900,1.15,()=>{X.fillStyle='#0f1b2e';X.fillRect(-300,-500,600,1000);X.fillStyle='#fff';X.font='700 40px Heebo';X.direction='rtl';X.textAlign='center';X.textBaseline='middle';X.fillText('יתרה בחשבון',0,-260);
  const v=Math.round(1000000*E(d/2.0));X.fillStyle='#7dff9f';X.font='900 84px Heebo';X.direction='ltr';X.fillText('₪'+v.toLocaleString('en-US'),0,-150);
  if(d>1.9){X.fillStyle='#1f3a2a';rr(-190,-40,380,90,20);X.fill();X.fillStyle='#7dff9f';X.font='900 40px Heebo';X.direction='rtl';X.fillText('✓ התקבלה העברה',0,6)}},t,d<2&&d>.2);
 if(d>2.6)fadeIn(d,2.6,()=>stampT('עכשיו',540,1560,E((d-2.6)/.3),'#ffd34d',100,-.1))};
SC.forget=(t,d)=>{BG3();
 const ph=[[260,520,-.15],[540,470,.05],[820,520,.16]];
 ph.forEach(([x,y,r],i)=>{const fa=d<4.4?1:cl(1-(d-4.4-i*.4)/.6);polaroid(x,y,.95,r,fa,()=>{person(-45,95,.42,{shirt:'#2e86de',ex:'smile'},t);person(45,95,.42,{shirt:'#e67e22',skin:'#d9a07a',hair:'#111',ex:'smile'},t);X.font='44px Heebo';X.textAlign='center';X.fillText(['🎂','⚽','🏖️'][i],80,-80)})});
 ME(300,1960,1.45,d<2.6?'worried':'shock',t,{look:1,armR:-.9});FR(780,1960,1.45,d<2.6?'smile':'neutral',t,{look:-1});
 if(d>2.2)fadeIn(d,2.2,()=>{X.fillStyle='#fff';rr(500,940,540,140,30);X.fill();X.beginPath();X.moveTo(760,1078);X.lineTo(800,1130);X.lineTo(820,1078);X.fill();X.fillStyle='#111';X.font='900 60px Heebo';X.direction='rtl';X.textAlign='center';X.textBaseline='middle';X.fillText('סליחה, מי אתה?',770,1012)});
 if(d>4.3)fadeIn(d,4.3,()=>bigText(['כל הזיכרונות.'],880,84,'#ff8f8f'));if(d>5.6)fadeIn(d,5.6,()=>stampT('הכל',540,1290,E((d-5.6)/.3),'#ff4d4d',110,-.1))};
SC.vote3=(t,d)=>{voteScene(t,d,BG3,3,['המיליון'],['החבר'],'💰','🤝','#c79a00','#c0392b',.0,1.9,4.0)};
SC.comment=(t,d)=>{rays('#0a1f3d','#02060f',900,'rgba(127,211,255,.07)');const k=E(d/.35);X.save();X.globalAlpha=k;
 bigText(['כתבו בתגובות','את 3 התשובות 👇'],380,96,'#fff');
 const ex=['1','2','2'],cols=['#2f8f5b','#7b4fd6','#c0392b'];ex.forEach((n,i)=>{const s=E((d-.6-i*.4)/.3);if(s<=0)return;const x=[760,540,320][i];X.save();X.translate(x,880);X.scale(s,s);X.fillStyle=cols[i];rr(-90,-110,180,220,30);X.fill();X.fillStyle='#fff';X.font='900 140px Heebo';X.textAlign='center';X.textBaseline='middle';X.fillText(n,0,6);X.restore()});
 fadeIn(d,1.9,()=>pill('לדוגמה: 1 2 2',540,1120,54,'rgba(0,0,0,.8)','#ffd34d','#ffd34d'));X.restore()};
SC.tag=(t,d)=>{rays('#0a1f3d','#02060f',900,'rgba(127,211,255,.07)');const k=E(d/.35);X.save();X.globalAlpha=k;
 bigText(['תייגו את החבר','שלא הייתם מוכרים','גם במיליון 🤝'],520,88,'#fff');
 ME(330,1960,1.35,'smile',t,{armR:-1.2});FR(750,1960,1.35,'smile',t,{armL:1.2});X.restore()};
SC.follow=(t,d)=>{rays('#0a1f3d','#02060f',900,'rgba(127,211,255,.07)');const k=E(d/.35);X.save();X.globalAlpha=k;const p=1+.06*Math.sin(d*7);X.save();X.translate(540,880);X.scale(p,p);X.fillStyle='#fe2c55';rr(-330,-90,660,180,90);X.fill();X.fillStyle='#fff';X.font='900 84px Heebo';X.direction='rtl';X.textAlign='center';X.textBaseline='middle';X.fillText('+ עקבו',0,6);X.restore();bigText(['לעוד בחירות','שאין להן תשובה'],1110,66,'#fff');X.restore()};
