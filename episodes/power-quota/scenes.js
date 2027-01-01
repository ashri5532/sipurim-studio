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

// ===== power-quota: בעולם הזה, באחד בינואר כל בית מקבל מכסת שעות חשמל לכל השנה =====
// palette: warm amber (light = life) vs cold night blue (dark), electric yellow meter, alarm red
const AMB='#ffb347',VOLT='#ffe14d',COLD='#8fc4ff',RED='#ff5a5a',NIGHT='#081226';
const NB=(x,y,s,ex,t,o)=>{MOMP(x,y,s,'neutral',t,Object.assign({shirt:'#6c7a89',pants:'#2f3640'},o||{}));X.save();X.translate(x,y);X.scale(s,s);X.fillStyle='#e8b98f';X.fillRect(-20,-346,40,16);X.strokeStyle='#111';X.lineWidth=5;X.lineCap='round';X.beginPath();X.moveTo(-34,-392);X.lineTo(-10,-402);X.moveTo(34,-392);X.lineTo(10,-402);X.stroke();X.beginPath();X.arc(0,-322,13,Math.PI*1.2,Math.PI*1.8);X.stroke();X.restore()};
function snow(t,n,a){SEED=5;for(let i=0;i<(n||60);i++){const x=R()*W,sp=50+R()*80,y=(R()*H+t*sp)%H;X.fillStyle=`rgba(230,245,255,${(a||1)*(.3+R()*.5)})`;X.beginPath();X.arc(x+Math.sin(t+i)*14,y,2+R()*5,0,7);X.fill()}}
function nightBg(t){const g=X.createLinearGradient(0,0,0,H);g.addColorStop(0,'#030712');g.addColorStop(1,'#0c1a36');X.fillStyle=g;X.fillRect(-200,-200,W+400,H+400)}
function bolt(x,y,s,col){X.save();X.translate(x,y);X.scale(s,s);X.fillStyle=col||VOLT;X.beginPath();X.moveTo(12,-60);X.lineTo(-30,8);X.lineTo(-2,8);X.lineTo(-14,60);X.lineTo(30,-10);X.lineTo(2,-10);X.closePath();X.fill();X.restore()}
// electricity meter: k = fill 0..1, txt = big label
function meter(x,y,s,k,txt,t,o){o=o||{};X.save();X.translate(x,y);X.scale(s,s);const low=k<.25;const c=low?RED:VOLT;
 glow(0,0,380,low?'rgba(255,90,90,A)':'rgba(255,225,77,A)',.22+(low?.12*Math.sin(t*8):0));
 X.fillStyle='rgba(6,10,22,.94)';rr(-300,-170,600,340,40);X.fill();X.strokeStyle=c;X.lineWidth=8;X.stroke();
 if(o.label){X.fillStyle='rgba(255,255,255,.75)';X.font='900 44px Heebo';X.direction='rtl';X.textAlign='center';X.textBaseline='middle';X.fillText(o.label,0,-118)}
 // battery bar
 X.fillStyle='rgba(255,255,255,.1)';rr(-250,-70,460,90,18);X.fill();X.fillStyle='rgba(255,255,255,.25)';rr(215,-45,24,40,6);X.fill();
 const n=10;for(let i=0;i<n;i++){if(i>=Math.ceil(k*n-.001))continue;X.fillStyle=c;rr(-240+i*45.5,-60,38,70,8);X.fill()}
 bolt(-278,-25,.5,c);
 X.fillStyle=c;X.font='900 78px Heebo';X.direction='rtl';X.textAlign='center';X.textBaseline='middle';X.fillText(txt,0,95);X.restore()}
// one flat of a building cross-section
function flat(x,y,w,h,lit,t){X.save();if(lit){const g=X.createLinearGradient(0,y,0,y+h);g.addColorStop(0,'#f3c98b');g.addColorStop(1,'#d79a55');X.fillStyle=g}else{X.fillStyle='#101a30'}X.fillRect(x,y,w,h);
 // window
 const wx=x+w-220,wy=y+50;X.fillStyle=lit?'#2b3d63':'#0a1224';X.fillRect(wx,wy,150,150);X.strokeStyle=lit?'#fff3dc':'#24324f';X.lineWidth=8;X.strokeRect(wx,wy,150,150);X.beginPath();X.moveTo(wx+75,wy);X.lineTo(wx+75,wy+150);X.stroke();
 X.fillStyle='#e8f1ff';X.beginPath();X.arc(wx+115,wy+40,16,0,7);X.fill();
 if(lit){X.strokeStyle='#333';X.lineWidth=4;X.beginPath();X.moveTo(x+w*.4,y);X.lineTo(x+w*.4,y+60);X.stroke();X.fillStyle='#fff6c8';X.beginPath();X.arc(x+w*.4,y+78,22,0,7);X.fill();glow(x+w*.4,y+80,w*.55,'rgba(255,225,150,A)',.45)}
 else{X.fillStyle='rgba(140,190,255,.08)';X.beginPath();X.moveTo(wx,wy+150);X.lineTo(wx+150,wy+150);X.lineTo(wx-60,y+h);X.lineTo(wx-260,y+h);X.closePath();X.fill()}
 X.fillStyle=lit?'#8a5a34':'#0b1222';X.fillRect(x,y+h-24,w,24);X.restore()}
function building(t,topLit,botLit,drawTop,drawBot,y0){y0=y0||700;const x=110,w=860,h=420;
 X.fillStyle='#3a4050';X.fillRect(x-30,y0-60,w+60,2*h+110);X.fillStyle='#4a5060';X.beginPath();X.moveTo(x-60,y0-60);X.lineTo(540,y0-170);X.lineTo(x+w+60,y0-60);X.closePath();X.fill();
 flat(x,y0,w,h,topLit,t);flat(x,y0+h+30,w,h,botLit,t);
 X.save();X.beginPath();X.rect(x,y0,w,h);X.clip();if(drawTop)drawTop(x,y0,w,h);X.restore();
 X.save();X.beginPath();X.rect(x,y0+h+30,w,h);X.clip();if(drawBot)drawBot(x,y0+h+30,w,h);X.restore()}
// small house with warm or dark windows
function home(x,y,s,lit,t){X.save();X.translate(x,y);X.scale(s,s);if(lit)glow(0,-90,200,'rgba(255,200,110,A)',.3);X.fillStyle=lit?'#e8d7b0':'#2a3348';X.fillRect(-80,-120,160,120);X.fillStyle=lit?'#b5523b':'#3a2a30';X.beginPath();X.moveTo(-100,-118);X.lineTo(0,-200);X.lineTo(100,-118);X.closePath();X.fill();
 X.fillStyle=lit?'#5a3b24':'#151a28';X.fillRect(-20,-70,40,70);X.fillStyle=lit?'#ffd37a':'#0a0f1c';X.fillRect(-62,-95,30,30);X.fillRect(32,-95,30,30);X.restore()}
function candle(x,y,s,t){X.save();X.translate(x,y);X.scale(s,s);glow(0,-110,170,'rgba(255,190,90,A)',.5+.1*Math.sin(t*13+x));X.fillStyle='#f5ecd7';rr(-18,-90,36,90,6);X.fill();X.strokeStyle='#333';X.lineWidth=3;X.beginPath();X.moveTo(0,-90);X.lineTo(0,-102);X.stroke();
 const f=1+.12*Math.sin(t*17+x);X.fillStyle='#ffb347';X.beginPath();X.ellipse(0,-118,10*f,20*f,0,0,7);X.fill();X.fillStyle='#fff3b0';X.beginPath();X.ellipse(0,-114,5,10,0,0,7);X.fill();X.restore()}
function breadIcon(x,y,s){X.save();X.translate(x,y);X.scale(s,s);X.fillStyle='#d9943f';X.beginPath();X.ellipse(0,0,120,62,0,0,7);X.fill();X.fillStyle='#f0b860';X.beginPath();X.ellipse(0,-12,108,46,0,0,7);X.fill();X.strokeStyle='#b0702a';X.lineWidth=8;X.lineCap='round';[-50,0,50].forEach(a=>{X.beginPath();X.moveTo(a-18,-34);X.lineTo(a+18,8);X.stroke()});X.restore()}
function coatIcon(x,y,s){X.save();X.translate(x,y);X.scale(s,s);X.fillStyle='#8e44ad';X.beginPath();X.moveTo(-60,-110);X.lineTo(60,-110);X.lineTo(130,-60);X.lineTo(110,40);X.lineTo(75,30);X.lineTo(80,120);X.lineTo(-80,120);X.lineTo(-75,30);X.lineTo(-110,40);X.lineTo(-130,-60);X.closePath();X.fill();
 X.strokeStyle='#5e2a75';X.lineWidth=6;X.beginPath();X.moveTo(0,-100);X.lineTo(0,120);X.stroke();X.fillStyle='#f1c40f';[-50,0,50].forEach(yy=>{X.beginPath();X.arc(18,yy+30,8,0,7);X.fill()});X.fillStyle='#ecf0f1';rr(-64,-124,128,34,16);X.fill();X.restore()}
function tradeRow(y,k,hrs,draw,t){if(k<=0)return;X.save();X.globalAlpha=cl(k*1.5);X.translate(0,y);const s=k<1?L(.7,1,BK(k)):1;X.translate(540,0);X.scale(s,s);X.translate(-540,0);
 X.fillStyle='rgba(8,14,30,.9)';rr(90,-170,900,340,44);X.fill();X.strokeStyle=VOLT;X.lineWidth=6;X.stroke();
 // right side (first in RTL): hours
 bolt(925,-5,1.0);X.fillStyle=VOLT;X.font='900 84px Heebo';X.direction='rtl';X.textAlign='right';X.textBaseline='middle';X.fillText(hrs,870,0);
 X.fillStyle='#fff';X.font='900 110px Heebo';X.textAlign='center';X.fillText('=',480,0);draw(275,0);X.restore()}
function sleepHead(x,y,s,hair,coat,long){X.save();X.translate(x,y);X.scale(s,s);X.fillStyle=coat;rr(-70,30,140,60,24);X.fill();X.fillStyle='#f6d1b0';X.beginPath();X.ellipse(0,0,52,56,0,0,7);X.fill();
 X.fillStyle=hair;X.beginPath();X.ellipse(0,-26,56,36,0,Math.PI,0);X.fill();if(long){X.fillRect(-56,-28,16,60);X.fillRect(40,-28,16,60)}
 X.strokeStyle='#333';X.lineWidth=5;X.lineCap='round';X.beginPath();X.arc(-19,2,10,.15,Math.PI-.15);X.stroke();X.beginPath();X.arc(19,2,10,.15,Math.PI-.15);X.stroke();
 X.fillStyle='rgba(255,120,120,.35)';X.beginPath();X.arc(-32,20,9,0,7);X.arc(32,20,9,0,7);X.fill();X.restore()}
function kidsBed(cx,cy,s,t){X.save();X.translate(cx,cy);X.scale(s,s);
 X.fillStyle='#4a3424';rr(-330,-170,40,300,12);X.fill();rr(290,-60,40,190,12);X.fill();
 X.fillStyle='#2c3a5a';rr(-300,0,600,90,20);X.fill();
 X.fillStyle='#dfe8f7';rr(-285,-95,200,80,36);X.fill();
 sleepHead(-220,-70,.8,'#a0522d','#c0392b',true);sleepHead(-130,-60,.72,'#2b1d14','#16a085',false);
 X.fillStyle='#6d7fa6';X.beginPath();X.moveTo(-290,-20);X.quadraticCurveTo(0,-70,300,-10);X.lineTo(300,60);X.lineTo(-290,60);X.closePath();X.fill();
 X.strokeStyle='rgba(255,255,255,.15)';X.lineWidth=6;X.beginPath();X.moveTo(-60,-30);X.lineTo(-40,50);X.moveTo(120,-30);X.lineTo(140,50);X.stroke();
 X.fillStyle='rgba(200,225,255,.75)';X.font='900 56px Heebo';X.direction='ltr';X.textAlign='center';const z=(t*.6)%1;X.globalAlpha=1-z;X.fillText('z',-100+z*50,-150-z*90);X.globalAlpha=1;X.restore()}
function blanketKid(x,y,s,t){kid(x,y,s,'worried',t,{shirt:'#e84393'});const k=s*.62;X.save();X.translate(x,y);X.scale(k,k);X.fillStyle='#74b9ff';X.beginPath();X.moveTo(-90,-318);X.quadraticCurveTo(0,-300,90,-318);X.lineTo(140,0);X.lineTo(-140,0);X.closePath();X.fill();
 X.strokeStyle='#5a9be0';X.lineWidth=10;X.beginPath();X.moveTo(-55,-300);X.lineTo(-75,-10);X.moveTo(50,-300);X.lineTo(70,-10);X.stroke();X.fillStyle='#74b9ff';X.beginPath();X.ellipse(0,-440,78,40,0,Math.PI,0);X.fill();X.restore()}
function shiver(t,a){return Math.sin(t*60)*(a||4)}

SC.cover=(t,d)=>{raysBg('rgba(255,225,77,.07)',NIGHT,540,1100,t);snow(t,40,.7);
 building(t,true,false,(x,y,w,h)=>{ME(330,y+h+20,.95,'shock',t,{sweat:true,armR:-2.2,armL:.3});meter(700,y+250,.62,.1,'10 שעות',t)},
  (x,y,w,h)=>{kidsBed(470,y+300,.85,t)},760);
 tag('השכנים 🥶',300,1290,46,COLD);
 coverTitle('בעולם הזה,','יש מכסת חשמל',360,VOLT,t);
 pill('נשארו לך 10 שעות 😳',540,620,56,'rgba(0,0,0,.85)','#fff',RED)};
SC.quota=(t,d)=>{nightBg(t);snow(t,30,.5);const k=d<1.3?1:cl(1-(d-1.3)/1.2);const lit=d<2.5;
 meter(540,640,1.05,k,d<1.3?'365 ימים':(k>0?Math.ceil(k*100)+'%':'0'),t,{label:'מכסת חשמל לשנה'});
 home(540,1520,3.4,lit,t);
 if(d>2.5)stampT('נכבה',540,1050,E((d-2.5)/.3),RED,120,-.08);
 if(d>3.8)fadeIn(d,3.8,()=>pill('עד השנה הבאה 🔒',540,1380,58,'rgba(0,0,0,.85)','#fff',COLD))};
SC.street=(t,d)=>{nightBg(t);snow(t,40,.6);SEED=31;
 for(let i=0;i<5;i++){home(110+i*215,1130,1.35,[1,0,1,0,0][i],t)}
 X.fillStyle='#0a1020';X.fillRect(-200,1130,W+400,H);X.fillStyle='rgba(255,255,255,.08)';X.fillRect(-200,1130,W+400,8);
 person(300,1560,1.2,{shirt:'#d35400',ex:'smile',armR:-1.4,itemR:()=>{X.save();X.translate(0,150);bolt(0,0,.7);X.restore()}},t);
 person(760,1560,1.2,{shirt:'#27ae60',skin:SKINS[1],hair:'#111',ex:'neutral',flip:true,armR:-1.3,itemR:()=>{X.save();X.translate(0,150);X.rotate(-.3);breadIcon(0,0,.45);X.restore()}},t);
 fadeIn(d,.1,()=>pill('כל הרחוב סוחר',540,300,62,'rgba(0,0,0,.85)','#fff',VOLT));
 fadeIn(d,1.1,()=>pill('בשעות אור ⚡',540,470,62,VOLT,'#111'))};
SC.trade=(t,d)=>{raysBg('rgba(255,225,77,.05)','#0b1020',540,900,t);
 pill('מחירון הרחוב',540,330,58,'rgba(0,0,0,.85)','#fff',VOLT);
 tradeRow(700,E((d-.1)/.4),'1 שעה',(x,y)=>breadIcon(x,y,1.1),t);
 tradeRow(1180,E((d-2.55)/.4),'10 שעות',(x,y)=>coatIcon(x,y,1.0),t)};
SC.save=(t,d)=>{X.fillStyle='#0d0a10';X.fillRect(0,0,W,H);glow(540,1050,700,'rgba(255,170,80,A)',.2);
 X.fillStyle='#3a2a20';rr(160,1240,760,40,10);X.fill();X.fillRect(200,1280,30,260);X.fillRect(850,1280,30,260);
 candle(300,1240,1.2,t);candle(420,1240,.9,t);
 ME(700+(d>2.6?shiver(t,5):0),GY+120,1.35,d>2.6?'worried':'neutral',t,{sweat:d>2.6,armR:-1.2,itemR:()=>{X.save();X.translate(0,140);candle(0,20,.7,t);X.restore()}});
 fadeIn(d,.1,()=>pill('אתה חסכת 💪',540,300,60,'rgba(0,0,0,.85)','#fff',AMB));
 fadeIn(d,1.4,()=>pill('נרות בערב 🕯️',540,470,58,AMB,'#111'));
 fadeIn(d,2.65,()=>pill('מקלחת קרה 🥶',540,640,58,COLD,'#111'))};
SC.left=(t,d)=>{raysBg('rgba(255,90,90,.06)','#0b0f1c',540,900,t);
 // calendar
 const k=E(d/.4);X.save();X.translate(540,560);X.scale(L(.6,1,k),L(.6,1,k));X.fillStyle='#fff';rr(-240,-200,480,400,30);X.fill();X.fillStyle=RED;rr(-240,-200,480,120,30);X.fill();X.fillRect(-240,-110,480,30);
 X.fillStyle='#fff';X.font='900 74px Heebo';X.direction='rtl';X.textAlign='center';X.textBaseline='middle';X.fillText('פברואר',0,-135);X.fillStyle='#222';X.font='900 170px Heebo';X.direction='ltr';X.fillText('2',0,65);X.restore();
 if(d>1.5){const k2=E((d-1.5)/.4);X.save();X.globalAlpha=k2;meter(540,1130,1.2*(k2<1?BK(k2):1),.1,'10 שעות',t,{label:'נשאר לך'});X.restore()}
 if(d>3.5)stampT('עד סוף השנה',540,1480,E((d-3.5)/.3),RED,92,-.06)};
SC.knock=(t,d)=>{X.fillStyle='#070b16';X.fillRect(0,0,W,H);glow(540,1000,600,'rgba(255,180,90,A)',.1);
 X.save();const sh=(d%1.0)<.15?Math.sin(t*90)*8:0;X.translate(sh,0);doorD(540,1560,2.0,'#6b4a2b',0);X.restore();
 candle(160,1560,1.2,t);
 fadeIn(d,.1,()=>pill('בלילה 🌙',540,300,60,'rgba(0,0,0,.85)','#fff',COLD));
 [[.55,'דוק!',750,620,-.15],[1.0,'דוק!',330,760,.12],[1.45,'דוק!',760,900,-.1]].forEach(([s,w,x,y,r])=>{if(d>s)stampT(w,x,y,E((d-s)/.2),AMB,96,r)})};
SC.neighbor=(t,d)=>{X.fillStyle='#070b16';X.fillRect(0,0,W,H);
 X.save();X.translate(540,1560);X.scale(2.0,2.0);X.fillStyle='#3b2a1c';rr(-140,-560,280,560,10);X.fill();X.fillStyle='#02040a';X.fillRect(-120,-540,240,540);X.restore();
 X.save();X.beginPath();X.rect(300,480,480,1080);X.clip();NB(540,1560+20,1.55,'worried',t,{armL:.3,armR:-.3});X.restore();
 candle(160,1560,1.2,t);glow(300,1400,500,'rgba(255,180,90,A)',.12);
 fadeIn(d,.1,()=>pill('השכנה מלמטה',540,300,62,'rgba(0,0,0,.85)','#fff',AMB));
 fadeIn(d,1.25,()=>pill('הבית שלה חשוך כבר שבוע',540,440,54,COLD,'#111'))};
SC.kids=(t,d)=>{X.fillStyle='#070d1e';X.fillRect(0,0,W,H);
 X.fillStyle='#0f1d3a';X.fillRect(620,420,300,340);X.strokeStyle='#22345c';X.lineWidth=14;X.strokeRect(620,420,300,340);X.fillStyle='#eef4ff';X.beginPath();X.arc(820,520,40,0,7);X.fill();glow(820,520,200,'rgba(200,220,255,A)',.25);
 X.fillStyle='rgba(150,190,255,.07)';X.beginPath();X.moveTo(620,760);X.lineTo(920,760);X.lineTo(760,1500);X.lineTo(160,1500);X.closePath();X.fill();
 kidsBed(560,1250,1.35,t);snow(t,20,.3);
 fadeIn(d,.1,()=>pill('שני ילדים קטנים',540,300,62,'rgba(0,0,0,.85)','#fff',COLD));
 fadeIn(d,1.7,()=>pill('ישנים עם מעילים 🧥',540,470,58,COLD,'#111'))};
SC.plea=(t,d)=>{X.fillStyle='#070b16';X.fillRect(0,0,W,H);glow(540,1200,650,'rgba(255,180,90,A)',.14);
 NB(540,2350,2.6,'worried',t,{armL:.5,armR:-.5});
 bubble('"רק כמה שעות..."',540,480,76,E((d-.15)/.3),0);
 if(d>1.0)fadeIn(d,1.0,()=>pill('היא לוחשת',540,300,50,'rgba(0,0,0,.8)','#ccc'));
 bubble('"שיהיה להם חם."',540,700,76,E((d-2.25)/.3),0,'#ffe9b0')};
SC.daughter=(t,d)=>{X.fillStyle='#120d10';X.fillRect(0,0,W,H);glow(700,1100,650,'rgba(255,170,80,A)',.18);
 X.fillStyle='#5a3040';rr(430,1180,560,300,40);X.fill();X.fillStyle='#4a2535';rr(430,1080,560,140,40);X.fill();
 blanketKid(720,GY+10,1.35,t);candle(980,1180,.8,t);
 ME(250,GY+380,1.7,'worried',t,{look:1,armL:.2,armR:-.2});
 fadeIn(d,.1,()=>pill('מאחוריך...',540,300,60,'rgba(0,0,0,.85)','#fff',AMB));
 fadeIn(d,1.2,()=>pill('הבת שלך 💔',700,470,60,'#e84393','#fff'))};
SC.winter=(t,d)=>{const g=X.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0a1830');g.addColorStop(1,'#1d3456');X.fillStyle=g;X.fillRect(0,0,W,H);snow(t,140,1);
 X.fillStyle='#0a0f1c';X.fillRect(0,0,W,180);X.fillRect(0,1700,W,220);X.fillRect(0,0,120,H);X.fillRect(W-120,0,120,H);X.fillRect(520,0,40,H);X.fillRect(0,920,W,40);
 X.fillStyle='rgba(230,245,255,.35)';[[120,1700],[560,1700]].forEach(([x,y])=>{X.beginPath();X.moveTo(x,y);X.quadraticCurveTo(x+200,y-90,x+400,y);X.fill()});
 meter(540,1460,.75,.1,'10 שעות',t);
 if(d>.1)stampT('החורף עוד לא נגמר',540,620,E((d-.1)/.3),COLD,80,-.05)};
function choiceFlats(t,d,give){nightBg(t);snow(t,30,.5);const k=E((d-(give?1.6:.9))/.8);
 const topLit=give?k<.5:true,botLit=give?k>.5:false;
 building(t,topLit,botLit,(x,y,w,h)=>{blanketKid(300,y+h-20,.95,t);ME(560,y+h-20,.9,topLit?'neutral':'worried',t,{look:-1})},
  (x,y,w,h)=>{kidsBed(470,y+300,.85,t);if(botLit){X.fillStyle='rgba(255,240,200,.18)';X.fillRect(x,y,w,h)}},620);
 if(give&&d>1.6&&d<3.2){const p=cl((d-1.6)/1.4);for(let i=0;i<4;i++){const q=(p+i*.25)%1;bolt(760,1000+q*300,.8)}}
 tag('אתה',860,600,46,VOLT);tag('השכנים',860,1070,46,COLD)}
SC.opt1=(t,d)=>{choiceFlats(t,d,true);
 if(d<1.5)fadeIn(d,0,()=>pill('מה אתה עושה?',540,300,64,VOLT,'#111'));
 else{fadeIn(d,1.5,()=>{optBadge(1,'#14a44d','נותן לילדים של השכנים',t)})}};
SC.opt2=(t,d)=>{choiceFlats(t,d,false);fadeIn(d,.1,()=>optBadge(2,'#d63031','שומר למשפחה שלך',t))};
function optBadge(n,col,txt,t){X.save();X.font='900 56px Heebo';const w=X.measureText(txt).width+220;X.fillStyle=col;rr(540-w/2,220,w,150,75);X.fill();
 X.fillStyle='#fff';X.beginPath();X.arc(540+w/2-75,295,52,0,7);X.fill();X.fillStyle=col;X.font='900 76px Heebo';X.direction='ltr';X.textAlign='center';X.textBaseline='middle';X.fillText(String(n),540+w/2-75,300);
 X.fillStyle='#fff';X.font='900 56px Heebo';X.direction='rtl';X.textAlign='center';X.fillText(txt,540-50,298);X.restore()}
function optCard2(x,y,num,txt,col,sc){X.save();X.translate(x,y);X.scale(sc,sc);X.fillStyle=col;rr(-235,-220,470,470,40);X.fill();X.fillStyle='#fff';X.font='900 140px Heebo';X.textAlign='center';X.textBaseline='middle';X.fillText(num,0,-100);X.font='900 48px Heebo';X.direction='rtl';txt.forEach((l,i)=>X.fillText(l,0,30+i*62));X.restore()}
SC.vote=(t,d)=>{raysBg('rgba(255,255,255,.04)','#0b0f1c',540,900,t);const k=E(d/.4);X.save();X.globalAlpha=k;pill('מה אתם עושים?',540,300,56,'#ffd34d','#111');
 const p=1+.04*Math.sin(t*6);optCard2(785,840,'1',['נותן','את 10 השעות','לילדים שלהם'],'#14a44d',d>.6?p:.92);optCard2(295,840,'2',['שומר','אותן','למשפחה שלך'],'#d63031',d>1.2?2-p:.92);
 bigText(['כתבו 1 או 2','בתגובות 👇'],1270,78,'#ffd34d');X.restore()};
SC.tag=(t,d)=>tagScene(['תייגו את החבר','שמשאיר את המזגן','דלוק כל הלילה ❄️'],t,d);
SC.follow=(t,d)=>followScene(['עקבו לעוד','סיפורים מהעולם הזה'],t,d);
