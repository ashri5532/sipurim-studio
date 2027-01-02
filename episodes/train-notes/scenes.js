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

// ===== train-notes: POV thriller — כל בוקר, באותה רכבת, מישהי משאירה לך פתק על המושב =====
// palette: rainy noir navy/steel, warm paper-yellow notes, yellow raincoat accent, warning red
const RED='#ff4d4d',YEL='#ffd23f',ICE='#9fd8ff',STEEL='#8a96a8',COAT='#2c6e63',NAVY='#070b16';
const YOU=(x,y,s,ex,t,o)=>ME(x,y,s,ex,t,Object.assign({shirt:COAT,pants:'#1f2a36'},o||{}));
function rain(t,n,a,sp){SEED=9;X.save();X.strokeStyle=`rgba(170,200,255,${a||.35})`;X.lineWidth=3;X.lineCap='round';for(let i=0;i<(n||90);i++){const x=R()*1200-60,v=(sp||1)*(1300+R()*900),y=((R()*H+t*v)%(H+200))-100;X.beginPath();X.moveTo(x,y);X.lineTo(x-14,y+56);X.stroke()}X.restore()}
// rainy window: outside blurred lights slide by (train moving), drops run down the glass
function winRain(x,y,w,h,t,o){o=o||{};X.save();X.beginPath();rr(x,y,w,h,36);X.clip();
 const g=X.createLinearGradient(0,y,0,y+h);g.addColorStop(0,o.day?'#4a5a70':'#131d33');g.addColorStop(1,o.day?'#2b3648':'#0a1020');X.fillStyle=g;X.fillRect(x,y,w,h);
 SEED=21;const sp=o.stop?0:(o.fast?900:420);for(let i=0;i<14;i++){const lx=x+((R()*1600-t*sp)%1600+1600)%1600-250,ly=y+h*(.45+R()*.45);glow(lx,ly,50+R()*70,R()<.5?'rgba(255,200,120,A)':'rgba(150,200,255,A)',.35)}
 X.fillStyle='rgba(10,14,24,.65)';SEED=4;for(let i=0;i<8;i++){const bx=x+((R()*1400-t*sp*.6)%1400+1400)%1400-200,bh=80+R()*200;X.fillRect(bx,y+h-bh,60+R()*90,bh)}
 SEED=33;const nd=o.heavy?80:34;for(let i=0;i<nd;i++){const dx=x+R()*w,v=40+R()*(o.heavy?260:120),dy=y+((R()*h+t*v)%h);X.fillStyle='rgba(210,230,255,.55)';X.beginPath();X.ellipse(dx,dy,4+R()*4,6+R()*6,0,0,7);X.fill();X.strokeStyle='rgba(210,230,255,.18)';X.lineWidth=3;X.beginPath();X.moveTo(dx,dy);X.lineTo(dx,dy-30-R()*60);X.stroke()}
 if(o.heavy){X.fillStyle='rgba(150,180,230,.12)';X.fillRect(x,y,w,h)}
 X.restore();X.strokeStyle='#3a4352';X.lineWidth=22;rr(x,y,w,h,36);X.stroke();X.strokeStyle='rgba(255,255,255,.12)';X.lineWidth=4;rr(x+14,y+14,w-28,h-28,26);X.stroke()}
// train interior, side wall with a big window + one double seat facing camera
function carriage(t,o){o=o||{};const g=X.createLinearGradient(0,0,0,H);g.addColorStop(0,'#1b2230');g.addColorStop(.72,'#262e3c');g.addColorStop(.72,'#14181f');g.addColorStop(1,'#0c0f14');X.fillStyle=g;X.fillRect(-200,-200,W+400,H+400);
 X.fillStyle='#e8eef7';X.globalAlpha=.75;rr(140,110,800,22,11);X.fill();X.globalAlpha=1;glow(540,130,520,'rgba(220,235,255,A)',.16);
 winRain(120,260,840,560,t,o);
 X.strokeStyle='#9aa4b3';X.lineWidth=16;X.beginPath();X.moveTo(70,180);X.lineTo(70,1500);X.moveTo(1010,180);X.lineTo(1010,1500);X.stroke();
 if(o.num){tag('קרון '+o.num,540,200,44,o.numCol||YEL)}}
function seat(x,y,s,col){X.save();X.translate(x,y);X.scale(s,s);col=col||'#2d4b7a';
 X.fillStyle='rgba(0,0,0,.35)';X.beginPath();X.ellipse(0,250,360,40,0,0,7);X.fill();
 X.fillStyle='#596273';X.fillRect(-300,120,24,130);X.fillRect(276,120,24,130);
 X.fillStyle=col;rr(-330,-330,300,430,50);X.fill();rr(30,-330,300,430,50);X.fill();
 X.fillStyle='rgba(255,255,255,.08)';rr(-300,-300,240,80,30);X.fill();rr(60,-300,240,80,30);X.fill();
 X.fillStyle='#22395f';rr(-345,60,690,110,36);X.fill();X.fillStyle='rgba(255,255,255,.06)';rr(-330,70,660,26,13);X.fill();X.restore()}
// paper note (o.ink, o.shake, o.wet)
function note(lines,x,y,s,rot,k,o){if(k<=0)return;o=o||{};X.save();X.globalAlpha=cl(k*1.4);X.translate(x+(o.shake?Math.sin((o.t||0)*45)*4:0),y);X.rotate(rot||0);const sc=s*(k<1?BK(k):1);X.scale(sc,sc);
 glow(0,0,420,'rgba(255,230,150,A)',.18);X.fillStyle='rgba(0,0,0,.35)';rr(-280+14,-180+16,560,360,10);X.fill();X.fillStyle=o.wet?'#e6dcae':'#fff7c9';rr(-280,-180,560,360,10);X.fill();
 if(o.wet){SEED=7;for(let i=0;i<7;i++){X.fillStyle='rgba(120,110,70,.18)';X.beginPath();X.ellipse(-240+R()*480,-150+R()*300,20+R()*40,14+R()*30,0,0,7);X.fill()}}
 X.strokeStyle='rgba(120,160,220,.45)';X.lineWidth=3;for(let i=0;i<5;i++){X.beginPath();X.moveTo(-250,-100+i*62);X.lineTo(250,-100+i*62);X.stroke()}
 X.fillStyle='rgba(230,70,70,.5)';X.fillRect(-220,-170,4,340);
 X.fillStyle=o.ink||'#2a2a8a';const sz=o.sz||64;X.font=`900 ${sz}px Heebo`;X.direction='rtl';X.textAlign='center';X.textBaseline='middle';const n=lines.length,gap=sz*1.35;
 lines.forEach((l,i)=>{X.save();if(o.shake){X.translate(Math.sin((o.t||0)*37+i*2)*3,Math.cos((o.t||0)*41+i)*3);X.rotate(Math.sin((o.t||0)*29+i)*.02)}X.fillText(l,0,(i-(n-1)/2)*gap+6);X.restore()});X.restore()}
function dayPill(n,d){fadeIn(d,0,()=>pill('יום '+n,540,1000-660,60,'rgba(0,0,0,.85)','#fff',YEL))}
// exterior: rainy platform + train side
function platform(t,o){o=o||{};const g=X.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0a1222');g.addColorStop(1,'#1a2438');X.fillStyle=g;X.fillRect(-200,-200,W+400,H+400);
 X.fillStyle='#0e1522';X.fillRect(-200,1380,W+400,H);X.fillStyle=YEL;X.globalAlpha=.55;X.fillRect(-200,1380,W+400,14);X.globalAlpha=1;
 SEED=3;for(let i=0;i<6;i++){X.fillStyle='rgba(160,190,240,.06)';X.beginPath();X.ellipse(R()*W,1500+R()*300,120+R()*140,14,0,0,7);X.fill()}
 // canopy + lamp
 X.fillStyle='#05080f';X.fillRect(-200,0,W+400,170);glow(300,200,300,'rgba(255,220,160,A)',.3);X.fillStyle='#fff3d6';rr(230,170,140,18,9);X.fill();
 const ox=o.ox||0;X.save();X.translate(ox,0);
 X.fillStyle='#c9d0da';rr(-400,520,1900,820,40);X.fill();X.fillStyle='#2f4a78';X.fillRect(-400,1180,1900,40);X.fillStyle='#8c96a5';X.fillRect(-400,1290,1900,50);
 (o.cars||[[-60,'3'],[960,'4']]).forEach(([cx,num])=>{X.fillStyle='#9aa3b0';X.fillRect(cx+410,520,18,820);
  for(let i=0;i<2;i++){winRain(cx-20+i*250-110,640,210,300,t,{stop:true})}
  X.fillStyle='#5d6878';rr(cx+150,620,180,660,14);X.fill();X.fillStyle='#1b2433';rr(cx+166,650,70,330,8);X.fill();rr(cx+244,650,70,330,8);X.fill();
  const hl=o.hl===num,xx=o.x4===num;X.save();if(hl)glow(cx+240,580,160,'rgba(255,210,63,A)',.5);X.fillStyle=xx?'#3a1010':'#0a0f18';rr(cx+185,540,110,70,14);X.fill();X.strokeStyle=hl?YEL:(xx?RED:'#6b7588');X.lineWidth=5;X.stroke();
  X.fillStyle=hl?YEL:(xx?RED:'#e8eef7');X.font='900 56px Heebo';X.direction='ltr';X.textAlign='center';X.textBaseline='middle';X.fillText(num,cx+240,578);X.restore();
  if(xx){X.strokeStyle=RED;X.lineWidth=14;X.lineCap='round';X.beginPath();X.moveTo(cx+160,520);X.lineTo(cx+320,640);X.moveTo(cx+320,520);X.lineTo(cx+160,640);X.stroke()}});
 X.restore()}
function shadowP(x,y,s,t,o){person(x,y,s,Object.assign({shirt:'#151b26',pants:'#0d1118',skin:'#1c222d',hair:'#0d1118',ex:'neutral'},o||{}),t)}
function yellowCoat(x,y,s,t,o){o=o||{};person(x,y,s,Object.assign({shirt:YEL,pants:'#2b2f3a',skin:'#f0c8a8',hair:'#3a2418',long:true,ex:o.ex||'neutral'},o),t);
 X.save();X.translate(x,y);X.scale((o.flip?-1:1)*s,s);X.strokeStyle='#e0b020';X.lineWidth=16;X.beginPath();X.arc(0,-380,78,Math.PI*1.08,Math.PI*1.92);X.stroke();X.lineWidth=14;X.beginPath();X.moveTo(-74,-350);X.lineTo(-62,-300);X.moveTo(74,-350);X.lineTo(62,-300);X.stroke();X.restore()}
function umbrella(x,y,s,col,rot){X.save();X.translate(x,y);X.rotate(rot||0);X.scale(s,s);X.fillStyle=col||'#c0392b';X.beginPath();X.moveTo(-160,0);X.quadraticCurveTo(0,-170,160,0);[120,40,-40,-120].forEach(a=>X.quadraticCurveTo(a+20,-30,a,0));X.closePath();X.fill();
 X.strokeStyle='#222';X.lineWidth=8;X.lineCap='round';X.beginPath();X.moveTo(0,-90);X.lineTo(0,160);X.arc(-18,160,18,0,Math.PI);X.stroke();X.restore()}
function coverLines(lines,y0,cols,t){X.save();const p=1+.02*Math.sin((t||0)*6);X.translate(540,y0);X.font='900 104px Heebo';const mw=Math.max(...lines.map(l=>X.measureText(l).width));const f=Math.min(1,990/mw);X.scale(p*f,p*f);
 X.direction='rtl';X.textAlign='center';X.textBaseline='middle';X.lineJoin='round';lines.forEach((l,i)=>{X.lineWidth=24;X.strokeStyle='#000';X.strokeText(l,0,i*126);X.fillStyle=cols[i]||'#fff';X.fillText(l,0,i*126)});X.restore()}
function optBadge(n,col,txt,t){X.save();X.font='900 56px Heebo';const w=X.measureText(txt).width+220;X.fillStyle=col;rr(540-w/2,220,w,150,75);X.fill();
 X.fillStyle='#fff';X.beginPath();X.arc(540+w/2-75,295,52,0,7);X.fill();X.fillStyle=col;X.font='900 76px Heebo';X.direction='ltr';X.textAlign='center';X.textBaseline='middle';X.fillText(String(n),540+w/2-75,300);
 X.fillStyle='#fff';X.font='900 56px Heebo';X.direction='rtl';X.textAlign='center';X.fillText(txt,540-50,298);X.restore()}
function noteSeat(t,d,day,lines,kt,o){carriage(t,{num:'4'});seat(540,1200,1.15);note(lines,540,1080,1.0,-.05,E((d-kt)/.35),o);dayPill(day,d)}

SC.cover=(t,d)=>{raysBg('rgba(159,216,255,.07)',NAVY,540,1100,t);
 winRain(90,700,900,420,t,{});rain(t,40,.22);
 seat(560,1420,.82);
 note(['מחר אל תעלה','לקרון 4'],620,1240,.86,-.08,1,{ink:'#b01e1e',shake:true,t:t});
 YOU(210,1680,.98,'shock',t,{sweat:true,armR:-.5,armL:.3,look:1});
 coverLines(['כל בוקר, באותה רכבת,','מישהי משאירה לך','פתק על המושב 😳'],320,['#fff',YEL,YEL],t);
 tag('קרון 4',880,760,46,YEL)};
SC.train=(t,d)=>{const ox=L(900,0,E(cl(d/1.3)));platform(t,{ox:ox,hl:d>3.0?'4':null,cars:[[-300,'3'],[700,'4']]});rain(t,120,.4);
 if(d>.3)fadeIn(d,.3,()=>clockBadge('07:20',540,330,.9));
 fadeIn(d,1.6,()=>pill('גשם על החלון 🌧️',540,1520,58,'rgba(0,0,0,.85)','#fff',ICE));
 if(d>3.0)stampT('קרון 4',700,1700-60,E((d-3.0)/.25),YEL,80,-.06)};
SC.note1=(t,d)=>{noteSeat(t,d,1,['שיהיה לך','יום טוב 🙂'],1.25)};
SC.note2=(t,d)=>{if(d<2.35){noteSeat(t,d,2,['קח מטרייה ☂️'],1.2)}
 else{const dd=d-2.35;X.fillStyle='#0a1020';X.fillRect(0,0,W,H);winRain(60,240,960,1200,t,{heavy:true,day:true,stop:true});rain(t,180,.5,1.4);
  YOU(540,1780,1.3,'smile',t,{armR:-2.6,itemR:()=>{}});umbrella(640,1060,1.5,'#c0392b',.15);
  fadeIn(dd,.05,()=>pill('בצהריים: מבול ⛈️',540,340,62,'rgba(0,0,0,.85)','#fff',ICE))}};
SC.note3=(t,d)=>{if(d<2.35){noteSeat(t,d,3,['היא תענה לך 💬'],1.2)}
 else{const dd=d-2.35;carriage(t,{});phoneBig(540,900,.95,()=>{hdr('מאיה','#1f2c34');waL(-230,'בסוף היום? 🙂',44,1);waIn(-100,'מה דעתך?',44,1);if(dd>.5)waL(40,'כן. בשמחה ❤️',48,E((dd-.5)/.3))},t,dd>.3&&dd<1.0);
  fadeIn(dd,.0,()=>pill('דקה אחר כך...',540,340,60,'rgba(0,0,0,.85)','#fff',YEL));
  if(dd>.6)stampT('היא ענתה',540,1470,E((dd-.6)/.25),YEL,80,-.06)}};
SC.note4=(t,d)=>{if(d<2.8){noteSeat(t,d,4,['אתה חושב עליי','עכשיו.'],1.2,{sz:62})}
 else{const dd=d-2.8;carriage(t,{});seat(540,1380,.9);YOU(540,1520,1.35,'worried',t,{look:Math.sin(t*2.2)});
  fadeIn(dd,.1,()=>pill('ואתה באמת חושב... 😳',540,340,60,'rgba(0,0,0,.85)','#fff',YEL))}};
SC.empty=(t,d)=>{carriage(t,{});
 [[170,1.1],[400,1.0],[700,1.05],[920,1.1]].forEach(([x,s],i)=>shadowP(x,1640,s,t,{bob:true}));
 YOU(540,1760,1.2,'worried',t,{look:Math.sin(t*3)*1.2});
 [[220,980],[860,1000],[470,900]].forEach(([x,y],i)=>{if(d>.2+i*.25)stampT('?',x,y,E((d-.2-i*.25)/.2),YEL,90,i%2?.15:-.15)});
 fadeIn(d,.1,()=>pill('אף פעם לא ראית אותה',540,340,60,'rgba(0,0,0,.85)','#fff',YEL))};
SC.note5=(t,d)=>{carriage(t,{num:'4',numCol:RED});rain(t,60,.25);seat(540,1200,1.15);
 note(['~ ~ ~ ~','~ ~ ~'],540,1080,1.0,.04,E((d-.15)/.3),{wet:true,shake:true,t:t,ink:'#555'});dayPill(5,d);
 if(d>1.0)stampT('הכתב רועד',540,1440,E((d-1.0)/.25),RED,78,-.05)};
SC.warn=(t,d)=>{raysBg('rgba(255,77,77,.08)','#120608',540,960,t);rain(t,60,.2);
 const z=L(1.05,1.25,cl(d/2.3));note(['מחר','אל תעלה','לקרון 4'],540,960,z,-.03,E((d-.05)/.3),{wet:true,shake:true,t:t,ink:'#b01e1e',sz:84})};
SC.car3=(t,d)=>{platform(t,{hl:'3',x4:d>.6?'4':null,cars:[[-60,'3'],[700,'4']]});rain(t,110,.4);
 YOU(L(760,300,E(cl(d/1.8))),1700,1.05,'worried',t,{walk:d<1.8,flip:true});
 fadeIn(d,.1,()=>pill('בבוקר... קרון 3',540,330,62,'rgba(0,0,0,.85)','#fff',YEL))};
function connDoor(t,d,drawIn){X.fillStyle='#1b2230';X.fillRect(0,0,W,H);glow(540,200,600,'rgba(220,235,255,A)',.12);
 X.fillStyle='#4d5666';rr(190,300,700,1500,30);X.fill();X.fillStyle='#3a4250';rr(230,340,620,1420,24);X.fill();
 X.save();X.beginPath();rr(300,420,480,760,30);X.clip();X.fillStyle='#2a3242';X.fillRect(300,420,480,760);winRain(310,440,460,300,t,{});drawIn();X.fillStyle='rgba(180,210,255,.08)';X.beginPath();X.moveTo(300,420);X.lineTo(520,420);X.lineTo(300,800);X.fill();X.restore();
 X.strokeStyle='#8a96a8';X.lineWidth=14;rr(300,420,480,760,30);X.stroke();X.fillStyle='#cfd6e0';rr(720,1250,40,140,12);X.fill();
 tag('קרון 4',540,1300,44,RED)}
SC.door=(t,d)=>{const z=L(1,1.12,E(cl(d/3.2)));X.save();X.translate(540,800);X.scale(z,z);X.translate(-540,-800);
 connDoor(t,d,()=>{seat(540,1120,.62,'#2d4b7a');if(d>1.9){X.globalAlpha=cl((d-1.9)/.5);shadowP(540,1180,.95,t,{});X.globalAlpha=1}});X.restore();
 fadeIn(d,.1,()=>pill('על המושב שלך...',540,200,60,'rgba(0,0,0,.85)','#fff',YEL));
 if(d>2.0)stampT('יושב מישהו',540,1460,E((d-2.0)/.25),RED,80,-.05)};
SC.double=(t,d)=>{X.fillStyle='#0b0f18';X.fillRect(0,0,W,H);glow(760,900,520,'rgba(255,77,77,A)',d>2.7?.25+.08*Math.sin(t*6):.08);
 // his window (right) and you (left)
 X.save();X.beginPath();rr(560,380,460,900,30);X.clip();X.fillStyle='#232b3a';X.fillRect(560,380,460,900);seat(790,1260,.55);YOU(790,1380,1.55,d>2.7?'angry':'neutral',t,{look:-1.6});X.restore();
 X.strokeStyle='#8a96a8';X.lineWidth=14;rr(560,380,460,900,30);X.stroke();
 YOU(290,1700,1.6,'shock',t,{sweat:true,look:1.4});
 tag('אתה',290,1040,48,ICE);tag('הוא',790,440,48,RED);
 if(d<2.75)fadeIn(d,.05,()=>pill('המעיל שלך 🧥',540,220,56,'rgba(0,0,0,.85)','#fff',COAT));
 if(d>1.35)stampT('הפנים שלך',790,1390,E((d-1.35)/.25),RED,76,-.05);
 if(d>2.75)fadeIn(d,2.75,()=>pill('והוא מסתכל עליך 👁️',540,220,60,RED,'#fff'))};
SC.woman=(t,d)=>{carriage(t,{num:'3'});rain(t,40,.15);
 yellowCoat(560,2180,2.2,t,{ex:'neutral',armL:.2,armR:-.2,look:-1});
 fadeIn(d,.1,()=>pill('אישה במעיל צהוב',540,200,60,'rgba(0,0,0,.85)','#fff',YEL));
 bubble('בתחנה הבאה...',540,430,76,E((d-2.2)/.3),0);
 bubble(['אם אתה','רוצה לדעת...'],540,760,70,E((d-3.45)/.3),0,'#fff3b0')};
SC.opt1=(t,d)=>{const op=E(cl((d-1.3)/1.5));connDoor(t,d,()=>{X.fillStyle=`rgba(255,77,77,${.15+.35*op})`;X.fillRect(300,420,480,760);seat(540,1120,.62);shadowP(540,1180,.95,t,{})});
 YOU(540,1950,1.6,'worried',t,{armR:-1.6});
 if(d<1.3)fadeIn(d,0,()=>pill('מה אתה עושה?',540,300,64,YEL,'#111'));else fadeIn(d,1.3,()=>optBadge(1,'#14a44d','עולה לקרון 4 בכל זאת',t))};
SC.opt2=(t,d)=>{platform(t,{cars:[[-60,'3'],[700,'4']]});rain(t,110,.4);
 const wx=L(520,120,cl(d/3.4)),mx=L(1000,560,cl(d/3.4));yellowCoat(wx,1720,1.0,t,{walk:true,flip:true});umbrella(wx-10,1250,.7,'#2b2f3a',-.1);
 YOU(mx,1740,1.05,'worried',t,{walk:true,flip:true});
 fadeIn(d,.1,()=>optBadge(2,'#d63031','יורד ועוקב אחריה',t))};
SC.vote=(t,d)=>{raysBg('rgba(255,255,255,.04)','#0b0f1c',540,900,t);const k=E(d/.4);X.save();X.globalAlpha=k;pill('מה אתם עושים?',540,300,56,YEL,'#111');
 const p=1+.04*Math.sin(t*6);optCard(785,840,'1',['עולה לקרון 4','בכל זאת'],'#14a44d',d>.5?p:.92);optCard(295,840,'2',['יורד בתחנה שלה','ועוקב אחריה'],'#d63031',d>1.0?2-p:.92);
 bigText(['הרוב בתגובות','קובע את פרק 2 👇'],1250,76,YEL);X.restore()};
SC.tag=(t,d)=>tagScene(['תייגו את מי','שהיה עוקב','אחריה 👀'],t,d);
SC.follow=(t,d)=>followScene(['עקבו כדי לא','לפספס את פרק 2'],t,d);
