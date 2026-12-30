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
// ===== nye-party: מה היית עושה? מסיבת סילבסטר, שלוש דקות לחצות, שלוש החלטות =====
// palette: party purple + gold, disco lights, countdown clock
const GOLD='#ffc93c',PINK='#ff4fa3',VIO='#9b5cff';
function partyBg(t,dark){const g=X.createLinearGradient(0,0,0,H);g.addColorStop(0,dark?'#12041f':'#2a0845');g.addColorStop(.78,dark?'#2a0a3d':'#5b1a86');g.addColorStop(.78,'#1a0726');g.addColorStop(1,'#0c0314');X.fillStyle=g;X.fillRect(-200,-200,W+400,H+400);
 // sweeping light beams
 X.save();X.globalCompositeOperation='lighter';[[180,'rgba(255,79,163,A)',0],[900,'rgba(255,201,60,A)',2],[540,'rgba(120,200,255,A)',4]].forEach(([x,c,ph])=>{const a=Math.sin(t*1.3+ph)*.5;X.save();X.translate(x,120);X.rotate(a);const gg=X.createLinearGradient(0,0,0,1500);gg.addColorStop(0,c.replace('A',.35));gg.addColorStop(1,c.replace('A',0));X.fillStyle=gg;X.beginPath();X.moveTo(-20,0);X.lineTo(20,0);X.lineTo(260,1500);X.lineTo(-260,1500);X.closePath();X.fill();X.restore()});X.restore();
 // string lights
 for(let r=0;r<2;r++){X.strokeStyle='rgba(255,255,255,.25)';X.lineWidth=3;X.beginPath();for(let x=-20;x<=1100;x+=20){const y=170+r*90+Math.sin(x/1100*Math.PI)*70;x===-20?X.moveTo(x,y):X.lineTo(x,y)}X.stroke();
  for(let i=0;i<14;i++){const x=i*80+r*40,y=170+r*90+Math.sin(x/1100*Math.PI)*70+10;const on=Math.sin(t*4+i*1.7+r)>-.3;const c=[GOLD,PINK,VIO,'#5ef2ff'][(i+r)%4];if(on)glow(x,y,34,c.length>7?c:hexA(c),.5);X.fillStyle=on?c:'#3a2a4a';X.beginPath();X.arc(x,y,10,0,7);X.fill()}}
 // floor sheen
 X.fillStyle='rgba(255,201,60,.08)';X.fillRect(-200,GY,W+400,8);confetti(t,40)}
function hexA(c){const n=parseInt(c.slice(1),16);return `rgba(${n>>16&255},${n>>8&255},${n&255},A)`}
function confetti(t,n){SEED=77;for(let i=0;i<n;i++){const x=R()*W,sp=60+R()*90,y=((R()*H+t*sp)%(H+100))-50,c=[GOLD,PINK,VIO,'#5ef2ff','#fff'][i%5];X.save();X.translate(x+Math.sin(t*2+i)*20,y);X.rotate(t*3+i);X.fillStyle=c;X.fillRect(-7,-4,14,8);X.restore()}}
function discoBall(x,y,s,t){X.save();X.translate(x,y);X.scale(s,s);X.strokeStyle='#999';X.lineWidth=4;X.beginPath();X.moveTo(0,-200);X.lineTo(0,-70);X.stroke();glow(0,0,200,'rgba(255,255,255,A)',.25);X.fillStyle='#cfd3e0';X.beginPath();X.arc(0,0,70,0,7);X.fill();
 for(let i=0;i<7;i++)for(let j=0;j<7;j++){const on=Math.sin(t*6+i*2+j*3)>.4;X.fillStyle=on?'#fff':'rgba(120,120,160,.6)';X.fillRect(-56+i*16,-56+j*16,12,12)}X.restore()}
function partyHat(x,y,s,col){X.save();X.translate(x,y);X.scale(s,s);X.fillStyle=col||PINK;X.beginPath();X.moveTo(-42,-418);X.lineTo(42,-418);X.lineTo(6,-540);X.closePath();X.fill();X.strokeStyle='#fff';X.lineWidth=7;X.beginPath();X.moveTo(-26,-470);X.lineTo(26,-460);X.stroke();X.fillStyle=GOLD;X.beginPath();X.arc(6,-544,16,0,7);X.fill();X.restore()}
const FRIEND=(x,y,s,ex,t,o)=>{person(x,y,s,Object.assign({shirt:'#f39c12',pants:'#2c2c54',skin:'#d9a07a',hair:'#111',ex:ex},o||{}),t)};
const EXG=(x,y,s,ex,t,o)=>person(x,y,s,Object.assign({shirt:'#e84393',pants:'#2d3436',skin:'#f2c29a',hair:'#6b2b14',long:true,ex:ex},o||{}),t);
const PARTNER=(x,y,s,ex,t,o)=>person(x,y,s,Object.assign({shirt:'#16a085',pants:'#34495e',skin:'#f6d1b0',hair:'#2b1d14',long:true,ex:ex},o||{}),t);
function crowd(t,y,s){[[120,0],[330,1],[760,2],[960,3]].forEach(([x,i])=>{const p=crowdP(i+4);person(x,y,s,Object.assign(p,{ex:'smile',bob:true,armL:2.5+Math.sin(t*6+i)*.3,armR:-2.5-Math.sin(t*6+i)*.3}),t*1.3+i);partyHat(x,y+Math.sin((t*1.3+i)*6+x)*4*s,s,[GOLD,VIO,'#5ef2ff',PINK][i])})}
// countdown to midnight (VO time t → seconds left)
function secsLeft(t){if(t<4.9)return 180;if(t<16.81)return L(180,120,(t-4.9)/11.91);if(t<19.65)return 120;if(t<29.24)return L(120,60,(t-19.65)/9.59);if(t<31.85)return 60;if(t<38.49)return L(60,10,(t-31.85)/6.64);if(t<39.43)return 10;if(t<40.29)return 9;if(t<46.56)return 8;return 8}
function nyeClock(x,y,s,t,lab){const sl=Math.ceil(secsLeft(t)-.001);const m=Math.floor(sl/60),ss=sl%60;const txt=`${String(m).padStart(2,'0')}:${String(ss).padStart(2,'0')}`;const urg=sl<=60;
 X.save();X.translate(x,y);X.scale(s,s);glow(0,0,260,urg?'rgba(255,70,90,A)':'rgba(255,201,60,A)',.35);X.fillStyle='rgba(18,4,31,.92)';rr(-230,-95,460,190,36);X.fill();X.strokeStyle=urg?'#ff4d6d':GOLD;X.lineWidth=8;X.stroke();
 X.fillStyle=urg?'#ff4d6d':GOLD;X.font='900 120px Heebo';X.direction='ltr';X.textAlign='center';X.textBaseline='middle';X.fillText(txt,0,8);
 if(lab!==false){X.font='900 44px Heebo';X.direction='rtl';X.fillStyle='#fff';X.fillText('עד חצות',0,142)}X.restore()}
function stepB(n,y){pill(`החלטה ${n} מתוך 3`,540,y,54,n===3?'#ff4d6d':GOLD,'#111')}
function optE(x,y,num,txt,col,em,sc){X.save();X.translate(x,y);X.scale(sc,sc);X.fillStyle='rgba(0,0,0,.4)';rr(-222,-176,460,420,40);X.fill();X.fillStyle=col;rr(-230,-190,460,420,40);X.fill();X.strokeStyle='rgba(255,255,255,.5)';X.lineWidth=5;X.stroke();
 X.fillStyle='#fff';X.font='900 130px Heebo';X.textAlign='center';X.textBaseline='middle';X.direction='ltr';X.fillText(num,0,-95);X.font='90px Heebo';X.fillText(em,0,25);X.font='900 50px Heebo';X.direction='rtl';txt.forEach((l,i)=>X.fillText(l,0,125+i*60));X.restore()}
function voteN(t,d,n,o1,o2,e1,e2,t2,q){partyBg(t,true);stepB(n,300);nyeClock(540,520,.75,t,false);bigText(q,770,62,'#fff');
 const p=1+.05*Math.sin(t*7);const a1=E(d/.35),a2=E((d-t2+.3)/.35);
 X.save();X.globalAlpha=a1;optE(785,1180,'1',o1,'#c78a00',e1,d<t2?p:.9);X.restore();
 X.save();X.globalAlpha=Math.max(.25,a2);optE(295,1180,'2',o2,'#8e2de2',e2,d>=t2?p:.9);X.restore()}
function fireworks(t,n){for(let i=0;i<n;i++){const ph=(t*.6+i*.37)%1,cx=150+((i*397)%800),cy=300+((i*263)%600),c=[GOLD,PINK,'#5ef2ff',VIO][i%4];X.save();X.globalAlpha=1-ph;for(let k=0;k<14;k++){const a=k/14*Math.PI*2,r=ph*170;X.fillStyle=c;X.beginPath();X.arc(cx+Math.cos(a)*r,cy+Math.sin(a)*r,7,0,7);X.fill()}X.restore()}}

SC.cover=(t,d)=>{raysBg('rgba(255,201,60,.12)','#2a0845',540,1100,t);confetti(t,50);discoBall(870,330,.9,t);
 nyeClock(540,950,.95,t,false);
 ME(300,2050,1.75,'shock',t,{armL:2.5,armR:-.5});partyHat(300,2050,1.75,PINK);
 FRIEND(860,2050,1.5,'smile',t,{armR:-2.6,bob:true});partyHat(860,2050+Math.sin(t*6+860)*4*1.5,1.5,GOLD);
 coverTitle('מסיבת סילבסטר.','3 דקות לחצות',380,GOLD,t);
 pill('3 החלטות. מה היית עושה? 😳',540,700,58,'rgba(0,0,0,.82)','#fff',GOLD)};
SC.three=(t,d)=>{partyBg(t,true);bigText(['שלוש החלטות'],420,110,GOLD);
 [[810,'1',0],[540,'2',.3],[270,'3',.6]].forEach(([x,n,s])=>{const k=E((d-s)/.3);if(k<=0)return;X.save();X.translate(x,900);X.scale(k<1?BK(k):1,k<1?BK(k):1);X.fillStyle=n==='3'?'#ff4d6d':VIO;rr(-115,-160,230,320,30);X.fill();X.fillStyle='#fff';X.font='900 150px Heebo';X.textAlign='center';X.textBaseline='middle';X.fillText(n,0,-20);X.font='900 70px Heebo';X.fillText('?',0,100);X.restore()});
 nyeClock(540,1330,.8,t)};
SC.d1=(t,d)=>{partyBg(t);discoBall(540,330,.8,t);crowd(t,GY+200,1.05);stepB(1,560);nyeClock(540,800,.85,t)};
SC.ex=(t,d)=>{partyBg(t);doorD(200,GY,1.15,'#6a3a8c',.85);
 const k=E(d/1.4);EXG(L(150,330,k),GY+230,1.15,'neutral',t,{walk:k<1,look:1});
 FRIEND(860,GY+230,1.2,'smile',t,{bob:true,armL:2.6+Math.sin(t*6)*.3,armR:-2.6-Math.sin(t*6)*.3,flip:true});partyHat(860,GY+230+Math.sin(t*6+860)*4*1.2,1.2,GOLD);
 ME(590,GY+330,1.35,'shock',t,{look:-1});partyHat(590,GY+330,1.35,PINK);
 fadeIn(d,.2,()=>pill('האקסית שלו נכנסה 😬',540,560,58,'rgba(0,0,0,.82)','#fff',PINK));
 if(d>3.4)fadeIn(d,3.4,()=>pill('והוא עוד לא ראה 🙈',540,720,58,GOLD,'#111'));nyeClock(880,880,.5,t,false)};
SC.vote1=(t,d)=>voteN(t,d,1,['מזהיר','אותו'],['שותק,','שייהנה'],'📢','🤐',2.16,['האקסית שלו כאן.','מה אתה עושה?']);
SC.d2=(t,d)=>{partyBg(t);discoBall(540,330,.8,t);crowd(t,GY+200,1.05);stepB(2,560);nyeClock(540,800,.85,t);if(d>1.2)fadeIn(d,1.2,()=>bigText(['שתי דקות'],1040,90,GOLD))};
SC.phone=(t,d)=>{partyBg(t,true);
 FRIEND(820,GY+260,1.25,'smile',t,{bob:true,armL:2.5,armR:-2.5,flip:true});partyHat(820,GY+260+Math.sin(t*6+820)*5,1.25,GOLD);
 const k=E((d-1.2)/.5);// phone slides behind her back
 const px=L(480,330,k),py=L(1420,1470,k);
 if(k>=.6){X.save();X.translate(px,py);X.rotate(.3);X.fillStyle='#111';rr(-40,-70,80,140,14);X.fill();X.restore()}
 PARTNER(400,GY+260,1.3,k>.5?'worried':'neutral',t,{look:1,armR:L(-.9,.5,k),sweat:k>.5});
 if(k<.6){glow(px,py,140,'rgba(120,220,255,A)',.6);X.save();X.translate(px,py);X.rotate(-.2);X.fillStyle='#111';rr(-40,-70,80,140,14);X.fill();X.fillStyle='#7fdcff';rr(-32,-60,64,110,10);X.fill();X.fillStyle='#fff';X.font='40px Heebo';X.textAlign='center';X.textBaseline='middle';X.fillText('💬',0,-6);X.restore()}
 fadeIn(d,.2,()=>pill('בת הזוג שלו מסתירה את הטלפון',540,520,52,'rgba(0,0,0,.82)','#fff','#5ef2ff'));
 if(d>2.95)stampT('מהר מדי 👀',540,800,E((d-2.95)/.3),'#5ef2ff',96,-.08);nyeClock(880,1010,.45,t,false)};
SC.vote2=(t,d)=>voteN(t,d,2,['אומר','לו'],['לא','מתערב'],'🗣️','🙊',1.81,['הטלפון המוסתר.','מה אתה עושה?']);
SC.last=(t,d)=>{partyBg(t,true);X.fillStyle='rgba(120,0,30,.25)';X.fillRect(0,0,W,H);const sh=d>2.65?Math.sin(t*60)*7*cl(1-(d-2.65)/.6):0;X.save();X.translate(sh,0);
 stepB(3,440);nyeClock(540,860,1.3,t);if(d>1.4)fadeIn(d,1.4,()=>bigText(['דקה לחצות'],1210,90,'#fff'));
 if(d>2.65)stampT('הכי קשה',540,1420,E((d-2.65)/.3),'#ff4d6d',120,-.1);X.restore()};
SC.whisper=(t,d)=>{partyBg(t,true);
 const k=E(d/.8);ME(770,GY+330,1.5,'worried',t,{look:-1,sweat:d>1.5});partyHat(770,GY+330,1.5,PINK);
 FRIEND(L(60,370,k),GY+330,1.5,'worried',t,{look:1,armR:-1.3,walk:k<1});
 for(let i=0;i<3;i++){const r=(d*120+i*40)%120;X.strokeStyle=`rgba(255,201,60,${1-r/120})`;X.lineWidth=7;X.beginPath();X.arc(610,GY+330-372*1.5,30+r,-.5,.5);X.stroke()}
 fadeIn(d,.3,()=>pill('לוחש לך באוזן... 🤫',540,560,62,'rgba(0,0,0,.82)','#fff',GOLD))};
SC.loan=(t,d)=>{partyBg(t,true);FRIEND(540,GY+380,1.7,'worried',t,{armR:-.9,sweat:true});
 bubble(['"תלווה לי','10,000 ₪ הלילה"'],540,620,80,E(d/.35),0,'#fff','#111');
 if(d>2.3)stampT('אל תשאל למה.',540,1000,E((d-2.3)/.3),'#ff4d6d',90,-.08)};
SC.count=(t,d)=>{partyBg(t,true);crowd(t,GY+200,1.0);fireworks(t,3);const n=t<39.43?10:t<40.29?9:8;const s0=t<39.43?38.49:t<40.29?39.43:40.29;const k=E((t-s0)/.25);
 X.save();X.translate(540,820);X.scale(L(1.6,1,k),L(1.6,1,k));X.globalAlpha=k;X.font='900 420px Heebo';X.direction='ltr';X.textAlign='center';X.textBaseline='middle';X.lineJoin='round';X.lineWidth=28;X.strokeStyle='#000';X.strokeText(n,0,0);X.fillStyle=GOLD;X.fillText(n,0,0);X.restore();
 pill('החבר עדיין מחכה לתשובה',540,330,52,'rgba(0,0,0,.82)','#fff','#ff4d6d')};
SC.vote3=(t,d)=>voteN(t,d,3,['מלווה','בלי לשאול'],['קודם','שיגיד למה'],'💸','❓',2.6,['הלוואה בלי הסבר.','מה אתה עושה?']);
SC.comment=(t,d)=>{partyBg(t,true);const k=E(d/.35);X.save();X.globalAlpha=k;bigText(['כתבו בתגובות','את 3 התשובות'],520,92,'#fff');
 pill('למשל:',540,860,56,'rgba(0,0,0,.8)',GOLD);const p=1+.04*Math.sin(d*7);X.save();X.translate(540,1110);X.scale(p,p);X.fillStyle='rgba(18,4,31,.92)';rr(-300,-130,600,260,40);X.fill();X.strokeStyle=GOLD;X.lineWidth=10;X.stroke();
 X.fillStyle=GOLD;X.font='900 200px Heebo';X.direction='ltr';X.textAlign='center';X.textBaseline='middle';X.fillText('121',0,10);X.restore();
 bigText(['👇'],1390,90,'#fff');X.restore()};
SC.tag=(t,d)=>tagScene(['תייגו את החבר','שהייתם מלווים לו','בלי לשאול 👇'],t,d);
SC.follow=(t,d)=>{partyBg(t,true);fireworks(t,5);const k=E(d/.35);X.save();X.globalAlpha=k;
 X.save();X.translate(540,470);const pz=k<1?BK(k):1;X.scale(pz,pz);X.font='900 200px Heebo';X.direction='ltr';X.textAlign='center';X.textBaseline='middle';X.lineJoin='round';X.lineWidth=24;X.strokeStyle='#000';X.strokeText('2027',0,0);X.fillStyle=GOLD;X.fillText('2027',0,0);X.restore();
 bigText(['עקבו לעוד','החלטות בלי תשובה'],740,72,'#fff');
 const p=1+.06*Math.sin(d*7);X.save();X.translate(540,1050);X.scale(p,p);X.fillStyle='#fe2c55';rr(-320,-90,640,180,90);X.fill();X.fillStyle='#fff';X.font='900 84px Heebo';X.direction='rtl';X.textAlign='center';X.textBaseline='middle';X.fillText('+ עקבו',0,6);X.restore();
 host(540,1600,1.0,{pose:'wave',ex:'smile'},t);X.restore()};
