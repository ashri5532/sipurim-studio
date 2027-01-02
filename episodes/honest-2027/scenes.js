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

// ===== honest-2027: מה היית עושה? המחירים עלו — שלוש החלטות של יושר =====
// palette: supermarket mint + price-tag yellow + alarm red, office blue for the last dilemma
const MINT='#2ed3a0',YEL='#ffd34d',RED='#ff4d5e',BLUE='#4da3ff',INK='#0b1020';
const CASH=(x,y,s,ex,t,o)=>person(x,y,s,Object.assign({shirt:'#e74c3c',pants:'#2c3e50',skin:'#e8b98f',hair:'#2b1d14',long:true,ex:ex},o||{}),t);
const LAND=(x,y,s,ex,t,o)=>person(x,y,s,Object.assign({shirt:'#7f8c8d',pants:'#3d3d3d',skin:'#e0ac86',hair:'#888',bald:true,ex:ex},o||{}),t);
const FR=(x,y,s,ex,t,o)=>person(x,y,s,Object.assign({shirt:'#f39c12',pants:'#2c2c54',skin:'#d9a07a',hair:'#111',ex:ex},o||{}),t);
const WORK=(i)=>Object.assign(crowdP(i+2),{ex:'smile'});
function upArrow(x,y,s,col){X.save();X.translate(x,y);X.scale(s,s);X.fillStyle=col||RED;X.beginPath();X.moveTo(0,-60);X.lineTo(50,0);X.lineTo(20,0);X.lineTo(20,60);X.lineTo(-20,60);X.lineTo(-20,0);X.lineTo(-50,0);X.closePath();X.fill();X.restore()}
function storeBg(t){const g=X.createLinearGradient(0,0,0,H);g.addColorStop(0,'#dff3ea');g.addColorStop(.78,'#b9dccd');g.addColorStop(.78,'#cfd6d3');g.addColorStop(1,'#a9b3af');X.fillStyle=g;X.fillRect(-200,-200,W+400,H+400);
 X.fillStyle='rgba(255,255,255,.6)';for(let i=0;i<4;i++)rr(60+i*260,90,200,24,12),X.fill();
 SEED=23;const cols=['#e74c3c','#3498db','#f1c40f','#9b59b6','#1abc9c','#e67e22','#ecf0f1'];
 [520,820,1120].forEach((sy,r)=>{X.fillStyle='#8aa49a';X.fillRect(-20,sy,W+40,22);for(let x=10;x<W;x+=78){const h=90+R()*70;X.fillStyle=cols[Math.floor(R()*cols.length)];rr(x,sy-h,62,h,8);X.fill();X.fillStyle='rgba(255,255,255,.35)';X.fillRect(x+8,sy-h+16,46,14)}
  for(let x=60;x<W;x+=240){X.fillStyle=YEL;rr(x,sy+22,110,46,6);X.fill();X.fillStyle=RED;X.font='900 30px Heebo';X.direction='ltr';X.textAlign='center';X.textBaseline='middle';X.fillText('▲ ₪',x+55,sy+46)}})}
function officeBg(t,dark){const g=X.createLinearGradient(0,0,0,H);g.addColorStop(0,dark?'#0e1a33':'#1d3b66');g.addColorStop(.78,dark?'#16284a':'#2f5a8f');g.addColorStop(.78,'#1a2233');g.addColorStop(1,'#0d121d');X.fillStyle=g;X.fillRect(-200,-200,W+400,H+400);
 X.fillStyle='rgba(160,210,255,.12)';[[80,300],[420,300],[760,300]].forEach(([x,y])=>{X.fillRect(x,y,260,420)});X.strokeStyle='rgba(255,255,255,.15)';X.lineWidth=6;[[80,300],[420,300],[760,300]].forEach(([x,y])=>X.strokeRect(x,y,260,420))}
function register(x,y,s,total,t){X.save();X.translate(x,y);X.scale(s,s);
 X.fillStyle='#555';X.fillRect(150,-420,16,200);X.fillStyle=INK;rr(40,-520,240,120,16);X.fill();X.strokeStyle=MINT;X.lineWidth=5;X.stroke();X.fillStyle=MINT;X.font='900 56px Heebo';X.direction='ltr';X.textAlign='center';X.textBaseline='middle';X.fillText(total,160,-458);
 X.fillStyle='#34495e';rr(-420,-230,840,230,20);X.fill();X.fillStyle='#1b1b1b';rr(-400,-250,560,40,14);X.fill();X.fillStyle='#95a5a6';rr(200,-300,180,80,10);X.fill();X.restore()}
function receipt(x,y,s,k,lines,hi){if(k<=0)return;X.save();X.globalAlpha=cl(k*1.5);X.translate(x,y);const sc=s*(k<1?BK(k):1);X.scale(sc,sc);X.rotate(.04);
 const h=90+lines.length*78;X.fillStyle='rgba(0,0,0,.25)';X.fillRect(-180+10,-h/2+12,360,h);X.fillStyle='#fffdf5';X.beginPath();X.moveTo(-180,-h/2);X.lineTo(180,-h/2);for(let i=0;i<=12;i++)X.lineTo(180-i*30,h/2+(i%2?0:-16));X.closePath();X.fill();
 X.font='900 54px Heebo';X.textBaseline='middle';X.textAlign='center';lines.forEach((l,i)=>{X.direction=/[א-ת]/.test(l)?'rtl':'ltr';X.fillStyle=i===hi?RED:'#222';X.fillText(l,0,-h/2+78+i*78)});X.restore()}
function bag(x,y,s,col){X.save();X.translate(x,y);X.scale(s,s);X.fillStyle=col||'#f5f5f5';X.beginPath();X.moveTo(-60,-140);X.lineTo(60,-140);X.lineTo(75,0);X.lineTo(-75,0);X.closePath();X.fill();X.strokeStyle=col||'#f5f5f5';X.lineWidth=10;X.beginPath();X.arc(0,-140,34,Math.PI,0);X.stroke();X.fillStyle='#2ecc71';X.fillRect(-30,-170,14,40);X.fillStyle='#e67e22';X.beginPath();X.arc(20,-150,20,0,7);X.fill();X.restore()}
function cart(x,y,s){X.save();X.translate(x,y);X.scale(s,s);X.strokeStyle='#7f8c8d';X.lineWidth=12;X.lineJoin='round';X.beginPath();X.moveTo(-170,-260);X.lineTo(-130,-260);X.lineTo(-90,-60);X.lineTo(140,-60);X.lineTo(170,-220);X.lineTo(-110,-220);X.stroke();
 X.lineWidth=5;for(let i=0;i<5;i++){X.beginPath();X.moveTo(-100+i*55,-215);X.lineTo(-80+i*50,-65);X.stroke()}X.fillStyle='#333';[-70,120].forEach(w=>{X.beginPath();X.arc(w,-25,22,0,7);X.fill()});
 bag(20,-210,.9,'#fff');X.restore()}
function stepB(n,y){pill(`החלטה ${n} מתוך 3`,540,y,54,n===3?RED:YEL,'#111')}
function optE(x,y,num,txt,col,em,sc){X.save();X.translate(x,y);X.scale(sc,sc);X.fillStyle='rgba(0,0,0,.4)';rr(-222,-176,460,420,40);X.fill();X.fillStyle=col;rr(-230,-190,460,420,40);X.fill();X.strokeStyle='rgba(255,255,255,.5)';X.lineWidth=5;X.stroke();
 X.fillStyle='#fff';X.font='900 130px Heebo';X.textAlign='center';X.textBaseline='middle';X.direction='ltr';X.fillText(num,0,-95);X.font='90px Heebo';X.fillText(em,0,25);X.font='900 50px Heebo';X.direction='rtl';txt.forEach((l,i)=>X.fillText(l,0,125+i*60));X.restore()}
function voteN(t,d,n,o1,o2,e1,e2,t2,q,bg){if(bg==='office')officeBg(t,true);else{raysBg('rgba(46,211,160,.08)','#0b1a1f',540,900,t)}stepB(n,300);bigText(q,520,66,'#fff');
 const p=1+.05*Math.sin(t*7);const a1=E(d/.35),a2=E((d-t2+.3)/.35);
 X.save();X.globalAlpha=a1;optE(785,1050,'1',o1,'#14a44d',e1,d<t2?p:.9);X.restore();
 X.save();X.globalAlpha=Math.max(.25,a2);optE(295,1050,'2',o2,'#d63031',e2,d>=t2?p:.9);X.restore()}
function laptop(x,y,s,ok,t){X.save();X.translate(x,y);X.scale(s,s);X.fillStyle='#2d3436';rr(-200,-260,400,250,16);X.fill();X.fillStyle=ok?'#0f3d2a':'#3d0f14';rr(-184,-244,368,218,10);X.fill();X.fillStyle='#636e72';rr(-240,-14,480,24,8);X.fill();
 X.fillStyle=ok?MINT:RED;X.font='900 120px Heebo';X.direction='ltr';X.textAlign='center';X.textBaseline='middle';X.fillText(ok?'✓':'✗',0,-140);X.restore()}
function chair(x,y,s,big){X.save();X.translate(x,y);X.scale(s,s);X.fillStyle=big?'#2c2c2c':'#5d6d7e';rr(-90,big?-420:-300,180,big?300:180,26);X.fill();X.fillRect(-100,-140,200,40);X.fillStyle='#333';X.fillRect(-10,-100,20,80);X.fillRect(-80,-20,160,14);X.restore()}

SC.cover=(t,d)=>{raysBg('rgba(255,211,77,.10)','#0f3a30',540,1150,t);
 [[190,1060,-.15],[890,1000,.2]].forEach(([x,y,r],i)=>{X.save();X.translate(x,y+Math.sin(t*3+i)*10);X.rotate(r);X.fillStyle=YEL;rr(-110,-60,220,120,14);X.fill();X.fillStyle=RED;X.font='900 60px Heebo';X.direction='ltr';X.textAlign='center';X.textBaseline='middle';X.fillText(i?'▲ ₪':'▲ ₪',0,4);X.restore()});
 cart(830,1600,1.05);
 ME(430,1640,1.35,'shock',t,{sweat:true,armR:-2.3,itemR:()=>{X.save();X.translate(0,150);X.rotate(3.14);receipt(0,0,.55,1,['300 ₪-'],0);X.restore()},armL:.4});
 X.save();const p=1+.02*Math.sin(t*6);X.translate(540,0);X.scale(p,p);X.translate(-540,0);X.font='900 112px Heebo';X.direction='rtl';X.textAlign='center';X.textBaseline='middle';X.lineJoin='round';X.lineWidth=26;X.strokeStyle='#000';
 [['המחירים עלו.',330,'#fff'],['עכשיו נראה כמה',470,'#fff'],['אתה באמת ישר.',610,YEL]].forEach(([s,y,c])=>{X.strokeText(s,540,y);X.fillStyle=c;X.fillText(s,540,y)});X.restore();
 pill('3 החלטות. מה היית עושה? 😳',540,790,54,'rgba(0,0,0,.85)','#fff',MINT)};
SC.three=(t,d)=>{raysBg('rgba(46,211,160,.08)','#0b1a1f',540,900,t);bigText(['שלוש החלטות'],420,110,YEL);
 [[810,'1',0],[540,'2',.25],[270,'3',.5]].forEach(([x,n,s])=>{const k=E((d-s)/.3);if(k<=0)return;X.save();X.translate(x,900);X.scale(k<1?BK(k):1,k<1?BK(k):1);X.fillStyle=n==='3'?RED:'#138a66';rr(-115,-160,230,320,30);X.fill();X.fillStyle='#fff';X.font='900 150px Heebo';X.textAlign='center';X.textBaseline='middle';X.fillText(n,0,-20);X.font='900 70px Heebo';X.fillText('?',0,100);X.restore()});
 if(d>.9)stampT('מהר ⚡',540,1300,E((d-.9)/.3),YEL,110,-.08)};
SC.d1=(t,d)=>{storeBg(t);register(540,1500,1.0,'₪ 847',t);stepB(1,300);fadeIn(d,.2,()=>pill('בסופר 🛒',540,720,90,MINT,'#111'))};
SC.cashier=(t,d)=>{storeBg(t);CASH(700,1330,1.15,'smile',t,{armR:-.8});register(540,1520,1.0,d<2.0?'₪ 847':'₪ 547',t);
 fadeIn(d,.1,()=>pill('הקופאית טעתה',540,300,62,'rgba(0,0,0,.85)','#fff',MINT));
 receipt(300,900,1.0,E((d-1.9)/.35),['קבלה','₪ 547','300 ₪ פחות'],2);
 fadeIn(d,2.6,()=>pill('טעות בקופה ❌',620,540,62,RED,'#fff'))};
SC.parking=(t,d)=>{sky('#7ec8ff','#d8f0ff');shop(540,1100,2.6);X.fillStyle='#4a4f57';X.fillRect(-200,1100,W+400,H);X.fillStyle='#fff';for(let i=0;i<5;i++)X.fillRect(80+i*220,1180,14,240);
 car(820,1480,2.0,'#c0392b');const k=E(d/1.4);ME(L(380,560,k),1620,1.15,'neutral',t,{walk:k<1,armL:.2,armR:-.2,itemL:()=>bag(0,190,.7),itemR:()=>bag(0,190,.7,'#e8f6ff')});
 fadeIn(d,.1,()=>pill('ואתה כבר בחניה 🚗',540,300,62,'rgba(0,0,0,.85)','#fff',MINT))};
SC.vote1=(t,d)=>voteN(t,d,1,['חוזר','ומחזיר'],['ממשיך','ללכת'],'🔙','🚶',2.5,['300 ₪ בטעות.','מה אתה עושה?']);
SC.d2=(t,d)=>{sky('#ffb27a','#ffe2c4');city(t,true);stepB(2,300);fadeIn(d,.2,()=>bigText(['הדירה שלך 🏠'],700,100,'#fff'))};
SC.landlord=(t,d)=>{roomBg(['#f3e2c7','#e2c9a3'],['#8d6e4f','#6b5139'],'rgba(255,230,180,A)');
 LAND(300,1600,1.25,'smile',t,{armR:-.6});
 noteCard(['חוזה 2027','שכר דירה:','כמו שנה שעברה'],680,900,1.05,.05,E((d-.3)/.35));
 fadeIn(d,.1,()=>pill('בעל הבית שכח להעלות 🤭',540,300,58,'rgba(0,0,0,.85)','#fff',YEL));
 if(d>2.0)stampT('אותו מחיר',680,1230,E((d-2.0)/.3),'#14a44d',70,-.06)};
SC.prices=(t,d)=>{raysBg('rgba(255,77,94,.07)','#150b12',540,900,t);
 fadeIn(d,.05,()=>pill('כולם משלמים יותר',540,300,62,'rgba(0,0,0,.85)','#fff',RED));
 const items=[['חשמל',RED,.85],['מים',RED,.7],['דלק',RED,.8],['אתה','#14a44d',.3]];
 items.forEach(([lab,col,h],i)=>{const k=i<3?E((d-.15-i*.2)/.6):1;const x=790-i*240;bar(x,1380,160,h*600,col,lab,i<3?'▲':'=',i<3?k:1);if(i<3&&k>.9)upArrow(x+80,1380-h*600-130,.7)});
 if(d>1.7)stampT('רק אתה לא 🤫',540,500,E((d-1.7)/.3),YEL,80,-.06)};
SC.vote2=(t,d)=>voteN(t,d,2,['מזכיר','לו'],['שותק'],'📞','🤐',1.98,['בעל הבית שכח.','מה אתה עושה?']);
SC.last=(t,d)=>{officeBg(t,true);X.fillStyle='rgba(120,0,30,.3)';X.fillRect(0,0,W,H);const sh=d>1.0?Math.sin(t*60)*7*cl(1-(d-1.0)/.6):0;X.save();X.translate(sh,0);
 stepB(3,420);bigText(['החלטה','אחרונה'],760,130,'#fff');if(d>1.35)stampT('הכי קשה',540,1250,E((d-1.35)/.3),RED,120,-.1);X.restore()};
SC.job=(t,d)=>{officeBg(t);doorD(540,1500,1.1,'#34495e',0);X.fillStyle='#fff';rr(430,780,220,70,12);X.fill();X.fillStyle=INK;X.font='900 40px Heebo';X.direction='rtl';X.textAlign='center';X.textBaseline='middle';X.fillText('ראיון עבודה',540,816);
 chair(220,1560,1.0);chair(860,1560,1.0);ME(220,1560,1.05,'worried',t,{look:1});FR(860,1560,1.05,'smile',t,{look:-1});
 tag('אתה',220,980,46,BLUE);tag('החבר הכי טוב',860,980,46,'#f39c12');
 fadeIn(d,.1,()=>pill('משרה אחת. שניכם ניגשתם',540,300,56,'rgba(0,0,0,.85)','#fff',BLUE))};
SC.cover_up=(t,d)=>{officeBg(t);const ok=d>1.3;laptop(540,1020,1.5,ok,t);
 FR(860,1620,1.05,ok?'smile':'shock',t,{sweat:!ok,look:-1});ME(230,1620,1.05,'worried',t,{look:1,armR:-1.2});
 fadeIn(d,.1,()=>pill('הוא טעה. אתה כיסית 🤫',540,300,58,'rgba(0,0,0,.85)','#fff',BLUE));
 if(d>1.3)stampT('הוא קיבל את העבודה',540,520,E((d-1.3)/.3),MINT,64,-.05)};
SC.boss=(t,d)=>{officeBg(t);X.fillStyle='#5a3b24';rr(160,1200,760,60,12);X.fill();X.fillRect(200,1260,40,300);X.fillRect(840,1260,40,300);
 chair(540,1200,1.2,true);FR(540,1230,1.05,'smile',t,{tie:'#c0392b',armL:.5,armR:-.5});
 X.fillStyle='#d4af37';rr(400,1120,280,70,10);X.fill();X.fillStyle=INK;X.font='900 44px Heebo';X.direction='rtl';X.textAlign='center';X.textBaseline='middle';X.fillText('מנהל',540,1157);
 ME(150,1640,.9,'worried',t,{look:1});
 fadeIn(d,.1,()=>pill('עכשיו הוא הבוס שלך 👔',540,300,60,'rgba(0,0,0,.85)','#fff',YEL))};
SC.allme=(t,d)=>{officeBg(t);[[120,0],[330,1],[760,2],[960,3]].forEach(([x,i])=>{const clap=Math.sin(t*14+i)*.25;person(x,1640,.85,Object.assign(WORK(i),{armL:-.8+clap,armR:.8-clap}),t)});
 FR(540,1600,1.25,'smile',t,{tie:'#c0392b',armR:-2.6,armL:.9});ME(120,1100,.6,'shock',t,{sweat:true});tag('אתה',120,1160,40,BLUE);
 fadeIn(d,.1,()=>pill('ומול כולם...',540,300,62,'rgba(0,0,0,.85)','#fff',YEL));
 bubble('"הכל אני."',540,620,100,E((d-1.6)/.3),0,'#fff','#111');
 if(d>1.8){X.save();X.globalAlpha=cl((d-1.8)/.3);['👏','👏','👏'].forEach((e,i)=>{X.font='80px Heebo';X.textAlign='center';X.fillText(e,200+i*340,900-((d*60+i*30)%60))});X.restore()}};
SC.vote3=(t,d)=>voteN(t,d,3,['אומר את האמת','מול כולם'],['שומר את זה','לעצמך לנצח'],'🗣️','🔒',2.83,['הוא לקח את הקרדיט.','מה אתה עושה?'],'office');
SC.comment=(t,d)=>{raysBg('rgba(46,211,160,.08)','#0b1a1f',540,900,t);const k=E(d/.35);X.save();X.globalAlpha=k;bigText(['כתבו בתגובות','3 ספרות'],480,96,'#fff');
 pill('למשל:',540,820,56,'rgba(0,0,0,.8)',YEL);const p=1+.04*Math.sin(d*7);X.save();X.translate(540,1080);X.scale(p,p);X.fillStyle='rgba(8,20,24,.92)';rr(-300,-130,600,260,40);X.fill();X.strokeStyle=YEL;X.lineWidth=10;X.stroke();
 X.fillStyle=YEL;X.font='900 200px Heebo';X.direction='ltr';X.textAlign='center';X.textBaseline='middle';X.fillText('121',0,10);X.restore();
 bigText(['👇'],1360,90,'#fff');X.restore()};
SC.tag=(t,d)=>tagScene(['תייגו את החבר','שהיה שומר','את ה-300 ₪ 🤑'],t,d);
SC.follow=(t,d)=>followScene(['עקבו לעוד','החלטות בלי תשובה'],t,d);
