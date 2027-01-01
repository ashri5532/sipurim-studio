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

// ===== day-by-day: EXPERIMENT (format 7) — "מה אם" יום אחרי יום: כל יום יכולת חדשה, אבל מאבד הרגל שאתה אוהב =====
// adapted from "What if you got 2x stronger every day" outliers; big DAY counter + fast cuts
// palette: bright morning — teal/turquoise, sunny yellow, coral; day 100 turns violet/magenta
const TEAL='#0fb5a6',DTEAL='#075e6b',YEL='#ffd23f',COR='#ff5e5b',GRN='#2ee59d',VIOL='#7b2cbf',MAG='#ff3cac';
const YOU=(x,y,s,ex,t,o)=>ME(x,y,s,ex,t,Object.assign({shirt:'#ff7a45',pants:'#243b55'},o||{}));
function bgDay(t,mode){const g=X.createLinearGradient(0,0,0,H);if(mode==='p'){g.addColorStop(0,'#1d0636');g.addColorStop(1,'#4a0e6b')}else{g.addColorStop(0,'#13c4b3');g.addColorStop(1,DTEAL)}X.fillStyle=g;X.fillRect(-200,-200,W+400,H+400);
 // floating sparkles
 SEED=21;for(let i=0;i<34;i++){const x=R()*W,sp=30+R()*50,y=H-((R()*H+t*sp)%(H+60)),r=3+R()*5;X.fillStyle=mode==='p'?`rgba(255,60,172,${.25+.25*Math.sin(t*3+i)})`:`rgba(255,255,255,${.18+.2*Math.sin(t*3+i)})`;X.beginPath();X.arc(x,y,r,0,7);X.fill()}}
function raysDay(t,mode){raysBg(mode==='p'?'rgba(255,60,172,.10)':'rgba(255,210,63,.16)',mode==='p'?'#2a0a4a':'#0c8f86',540,980,t)}
// tear-off calendar page with day number
function calPage(x,y,s,n,col,rot){X.save();X.translate(x,y);X.rotate(rot||0);X.scale(s,s);X.fillStyle='rgba(0,0,0,.25)';rr(-190+14,-220+18,380,440,36);X.fill();
 X.fillStyle='#fffdf5';rr(-190,-220,380,440,36);X.fill();X.fillStyle=col||COR;X.save();rr(-190,-220,380,440,36);X.clip();X.fillRect(-190,-220,380,110);X.restore();
 X.fillStyle='#fff';X.font='900 64px Heebo';X.direction='ltr';X.textAlign='center';X.textBaseline='middle';X.fillText('2027',0,-162);
 X.fillStyle='#fffdf5';[-110,110].forEach(px=>{X.beginPath();X.arc(px,-220,16,0,7);X.fill()});
 X.fillStyle='#6b6b6b';X.font='900 64px Heebo';X.direction='rtl';X.fillText('יום',0,-60);
 const s2=String(n);X.fillStyle='#14213d';X.font=`900 ${s2.length>2?170:220}px Heebo`;X.direction='ltr';X.fillText(s2,0,90);X.restore()}
// top HUD chip: "יום N"
function dayChip(n,mode){X.save();X.translate(540,300);X.fillStyle='rgba(0,0,0,.45)';rr(-200,-70,400,140,70);X.fill();X.strokeStyle=mode==='p'?MAG:YEL;X.lineWidth=6;X.stroke();
 X.font='900 84px Heebo';X.textBaseline='middle';const wl=X.measureText('יום').width,wn=X.measureText(String(n)).width,g=26,tot=wl+g+wn;
 X.textAlign='right';X.direction='rtl';X.fillStyle='#fff';X.fillText('יום',tot/2,6);X.direction='ltr';X.textAlign='left';X.fillStyle=mode==='p'?MAG:YEL;X.fillText(String(n),-tot/2,6);X.restore()}
function plusPill(txt,y,k){if(k<=0)return;X.save();X.globalAlpha=cl(k*1.5);pill(txt,540,y,60,GRN,'#0b2b22');X.restore()}
function minusPill(txt,y,k){if(k<=0)return;X.save();X.globalAlpha=cl(k*1.5);pill(txt,540,y,60,COR,'#fff');X.restore()}
function meters(day,y,k){X.save();X.globalAlpha=k;const f=cl(day/100);
 [[y,'יכולות',GRN,.12+.88*f],[y+100,'הרגלים',COR,1-.85*f]].forEach(([yy,lab,c,v])=>{X.fillStyle='rgba(0,0,0,.35)';rr(140,yy-30,560,60,30);X.fill();X.fillStyle=c;rr(700-560*v,yy-30,560*v,60,30);X.fill();
  X.fillStyle='#fff';X.font='900 52px Heebo';X.direction='rtl';X.textAlign='right';X.textBaseline='middle';X.fillText(lab,960,yy+2)});X.restore()}
// big day card: previous page flies off, number rolls to N
function daySlam(t,d,prev,n,mode,tagline){if(mode==='p'){bgDay(t,'p');const sh=d<.9?Math.sin(t*90)*10:0;X.translate(sh,0)}else raysDay(t);
 const k=E((d-.05)/.55);const v=Math.round(L(prev,n,k));
 if(d<.5){X.save();X.globalAlpha=1-d/.5;calPage(540-d*700,900-d*900,1.6,prev,mode==='p'?VIOL:COR,-d*1.2);X.restore()}
 calPage(540,900,L(1.9,1.6,E(d/.3)),v,mode==='p'?MAG:COR,0);
 if(d>.5)stampT(tagline||'+ יכולת   − הרגל',540,1330,E((d-.5)/.3),mode==='p'?MAG:YEL,70,-.06);
 meters(v,1440,E((d-.2)/.3))}
// props
function bus(x,y,s,t){X.save();X.translate(x,y);X.scale(s,s);X.fillStyle=YEL;rr(-300,-260,600,230,30);X.fill();X.fillStyle='#e0a800';X.fillRect(-300,-90,600,26);
 X.fillStyle='#9fe8ff';for(let i=0;i<4;i++)rr(-270+i*130,-230,110,100,14),X.fill();X.fillStyle='#14213d';rr(200,-240,80,210,10);X.fill();
 X.fillStyle='#14213d';[-180,180].forEach(w=>{X.beginPath();X.arc(w,-30,48,0,7);X.fill();X.fillStyle='#888';X.beginPath();X.arc(w,-30,18,0,7);X.fill();X.fillStyle='#14213d'});
 X.fillStyle='#14213d';rr(-290,-320,170,60,12);X.fill();X.fillStyle=YEL;X.font='900 44px Heebo';X.direction='ltr';X.textAlign='center';X.textBaseline='middle';X.fillText('7',-205,-288);X.restore()}
function busStop(x,y,s){X.save();X.translate(x,y);X.scale(s,s);X.fillStyle='#34495e';X.fillRect(-10,-520,20,520);X.fillStyle='#fff';rr(-90,-600,180,110,18);X.fill();X.strokeStyle=DTEAL;X.lineWidth=6;X.stroke();
 X.fillStyle=DTEAL;X.font='900 46px Heebo';X.direction='rtl';X.textAlign='center';X.textBaseline='middle';X.fillText('תחנה',0,-543);X.restore()}
function street(t){const g=X.createLinearGradient(0,0,0,GY);g.addColorStop(0,'#7fe3ff');g.addColorStop(1,'#cff6ff');X.fillStyle=g;X.fillRect(-200,-200,W+400,GY+200);glow(880,520,260,'rgba(255,210,63,A)',.7);X.fillStyle=YEL;X.beginPath();X.arc(880,520,90,0,7);X.fill();
 SEED=5;let x=-40;while(x<W+40){const w=130+R()*120,h=300+R()*380;X.fillStyle=['#9fd6d0','#86c9c2','#b4e2dc'][Math.floor(R()*3)];X.fillRect(x,GY-h,w,h);for(let wy=GY-h+30;wy<GY-30;wy+=60)for(let wx=x+20;wx<x+w-30;wx+=42){X.fillStyle='rgba(7,94,107,.35)';X.fillRect(wx,wy,22,32)}x+=w+12}
 X.fillStyle='#4d5b6a';X.fillRect(-200,GY,W+400,H-GY+200);X.fillStyle='#fff';for(let i=0;i<8;i++)X.fillRect(i*160-((t*0)%160),GY+180,90,14);X.fillStyle='#c9d3dc';X.fillRect(-200,GY,W+400,40)}
function mug(x,y,s,t,dull){X.save();X.translate(x,y);X.scale(s,s);X.fillStyle=dull?'#cfcfcf':'#fff';rr(-120,-260,240,260,40);X.fill();X.strokeStyle=dull?'#cfcfcf':'#fff';X.lineWidth=36;X.beginPath();X.arc(138,-140,60,-1.4,1.4);X.stroke();
 X.fillStyle=dull?'#a89a8a':'#6b3e1e';X.beginPath();X.ellipse(0,-250,104,26,0,0,7);X.fill();
 if(!dull){X.strokeStyle='rgba(255,255,255,.7)';X.lineWidth=12;X.lineCap='round';for(let i=0;i<3;i++){const o=Math.sin(t*3+i)*14;X.beginPath();X.moveTo(-60+i*60,-300);X.bezierCurveTo(-90+i*60+o,-360,-30+i*60-o,-400,-60+i*60,-460);X.stroke()}}X.restore()}
function note(x,y,s,col){X.save();X.translate(x,y);X.scale(s,s);X.fillStyle=col;X.beginPath();X.ellipse(0,0,34,26,-.4,0,7);X.fill();X.fillRect(24,-150,12,150);X.beginPath();X.moveTo(36,-150);X.quadraticCurveTo(90,-120,70,-60);X.quadraticCurveTo(70,-110,36,-110);X.fill();X.restore()}
function bigX(x,y,r,k,col){if(k<=0)return;X.save();X.strokeStyle=col||COR;X.lineWidth=34;X.lineCap='round';const a=cl(k*2),b=cl(k*2-1);X.beginPath();X.moveTo(x-r,y-r);X.lineTo(x-r+2*r*a,y-r+2*r*a);X.stroke();if(b>0){X.beginPath();X.moveTo(x+r,y-r);X.lineTo(x+r-2*r*b,y-r+2*r*b);X.stroke()}X.restore()}
function alarmClock(x,y,s,t,ring){X.save();X.translate(x+(ring?Math.sin(t*60)*6:0),y);X.scale(s,s);X.fillStyle=COR;[-1,1].forEach(sd=>{X.beginPath();X.arc(sd*110,-150,60,0,7);X.fill()});X.fillStyle='#333';X.fillRect(-100,120,26,70);X.fillRect(74,120,26,70);
 X.fillStyle=COR;X.beginPath();X.arc(0,0,180,0,7);X.fill();X.fillStyle='#fff';X.beginPath();X.arc(0,0,145,0,7);X.fill();X.fillStyle='#14213d';X.font='900 86px Heebo';X.direction='ltr';X.textAlign='center';X.textBaseline='middle';X.fillText('06:00',0,6);X.restore()}
function windowSun(x,y,t,k){X.save();X.translate(x,y);X.fillStyle='#fff';rr(-230,-260,460,520,20);X.fill();X.save();rr(-210,-240,420,480,10);X.clip();const g=X.createLinearGradient(0,-240,0,240);g.addColorStop(0,'#ffb86b');g.addColorStop(1,'#ffe8a3');X.fillStyle=g;X.fillRect(-210,-240,420,480);
 const sy=L(260,20,k);glow(0,sy,220,'rgba(255,240,150,A)',.8);X.fillStyle=YEL;X.beginPath();X.arc(0,sy,90,0,7);X.fill();X.restore();X.fillStyle='#fff';X.fillRect(-8,-240,16,480);X.fillRect(-210,-8,420,16);X.restore()}
function tv(x,y,s,t,boring){X.save();X.translate(x,y);X.scale(s,s);X.fillStyle='#14213d';rr(-320,-210,640,400,30);X.fill();X.fillStyle=boring?'#5c6b7a':'#3a86ff';rr(-290,-180,580,340,16);X.fill();
 X.fillStyle='#fff';X.font='900 80px Heebo';X.direction='rtl';X.textAlign='center';X.textBaseline='middle';X.fillText('פרק 1',0,-40);
 if(!boring){for(let i=0;i<5;i++){X.fillStyle=YEL;X.font='900 56px Heebo';X.fillText('★',-160+i*80,70)}}else{X.font='900 56px Heebo';X.fillStyle='rgba(255,255,255,.6)';X.fillText('...',0,70)}
 X.fillStyle='#14213d';X.fillRect(-20,190,40,60);rr(-140,240,280,26,12);X.fill();X.restore()}
function couch(x,y,s){X.save();X.translate(x,y);X.scale(s,s);X.fillStyle='#8e5bd6';rr(-360,-220,720,160,50);X.fill();X.fillStyle='#a777e8';rr(-400,-110,800,150,50);X.fill();X.fillStyle='#6a3fb5';rr(-440,-170,110,210,40);X.fill();rr(330,-170,110,210,40);X.fill();X.restore()}
function zzz(x,y,t){X.save();X.font='900 70px Heebo';X.fillStyle='#fff';X.direction='ltr';X.textAlign='center';for(let i=0;i<3;i++){const p=(t*.7+i/3)%1;X.globalAlpha=1-p;X.fillText('Z',x+p*90,y-p*220)}X.restore()}
function waves(x,y,t,col){X.save();X.strokeStyle=col;X.lineWidth=10;X.lineCap='round';for(let i=0;i<3;i++){const p=(t*1.2+i/3)%1;X.globalAlpha=1-p;[-1,1].forEach(sd=>{X.beginPath();X.arc(x,y,60+p*160,sd>0?-.6:Math.PI-.6,sd>0?.6:Math.PI+.6);X.stroke()})}X.restore()}
function truthMeter(x,y,s,t,d){X.save();X.translate(x,y);X.scale(s,s);X.fillStyle='#14213d';X.beginPath();X.arc(0,0,300,Math.PI,0);X.closePath();X.fill();
 X.lineWidth=60;X.strokeStyle=GRN;X.beginPath();X.arc(0,0,230,Math.PI,Math.PI*1.5);X.stroke();X.strokeStyle=COR;X.beginPath();X.arc(0,0,230,Math.PI*1.5,Math.PI*2);X.stroke();
 X.font='900 56px Heebo';X.direction='rtl';X.textAlign='center';X.textBaseline='middle';X.fillStyle='#fff';X.fillText('אמת',-175,-55);X.fillText('שקר',175,-55);
 // needle tries to go to "lie" and bounces back
 const tr=Math.max(0,Math.sin(d*3.2))*.55;const na=Math.PI*1.22+tr;X.strokeStyle='#fff';X.lineWidth=14;X.lineCap='round';X.beginPath();X.moveTo(0,0);X.lineTo(Math.cos(na)*250,Math.sin(na)*250);X.stroke();X.fillStyle=YEL;X.beginPath();X.arc(0,0,30,0,7);X.fill();X.restore()}
function plate(){X.save();X.translate(0,150);X.rotate(1.4);X.fillStyle='#fff';X.beginPath();X.ellipse(0,0,120,34,0,0,7);X.fill();X.fillStyle='#8bbf3c';X.beginPath();X.ellipse(0,-14,80,26,0,0,7);X.fill();X.fillStyle='#5d8a1f';[-30,10,40].forEach(px=>{X.beginPath();X.arc(px,-22,12,0,7);X.fill()});X.restore()}

SC.cover=(t,d)=>{raysDay(t);
 pill('מה אם?',540,690,58,'rgba(0,0,0,.55)','#fff',YEL);
 calPage(790,1000,.78,1,COR,.08);calPage(300,990,.92,100,MAG,-.08);
 X.save();X.fillStyle='#fff';X.translate(545,1000);X.beginPath();X.moveTo(70,-40);X.lineTo(-20,-40);X.lineTo(-20,-80);X.lineTo(-90,0);X.lineTo(-20,80);X.lineTo(-20,40);X.lineTo(70,40);X.closePath();X.fill();X.restore();
 pill('+ יכולת',800,1300,56,GRN,'#0b2b22');pill('− הרגל',290,1300,56,COR,'#fff');
 YOU(540,2090,1.45,'shock',t,{armL:2.4,armR:-2.4});
 coverTitle('כל יום יכולת חדשה','אבל מאבד משהו 😳',360,YEL,t)};
SC.ability=(t,d)=>{raysDay(t);dayChip(1);plusPill('+ יכולת חדשה אחת ⚡',520,E(d/.3));
 SEED=8;for(let i=0;i<10;i++){const a=i/10*Math.PI*2+t*.8,r=260+Math.sin(t*3+i)*20;glow(540+Math.cos(a)*r,1000+Math.sin(a)*r,60,'rgba(255,210,63,A)',.6)}
 glow(540,1000,380,'rgba(46,229,157,A)',.35);YOU(540,1420,1.55,'smile',t,{armL:2.6,armR:-2.6})};
SC.loss=(t,d)=>{raysDay(t);dayChip(1);plusPill('+ יכולת חדשה ⚡',440,1);minusPill('− הרגל שאתה אוהב 💔',600,E(d/.3));
 mug(540,1200,1.2,t,d>1.2);bigX(540,1060,230,(d-1.2)/.5,COR)};
SC.day1=(t,d)=>daySlam(t,d,0,1);
SC.bus=(t,d)=>{street(t);dayChip(1);plusPill('אף פעם לא מפספס 🚌',520,E(d/.3));busStop(300,GY,1.1);
 const bx=L(1500,640,E(d/1.4));bus(bx,GY,1.05,t);YOU(420,GY+10,1.05,'smile',t,{armR:-2.3});
 if(d>1.5)stampT('בדיוק בזמן ✅',540,760,E((d-1.5)/.3),DTEAL,72,-.06)};
SC.coffee=(t,d)=>{raysDay(t);dayChip(1);minusPill('− הקפה של הבוקר ☕',500,E(d/.3));
 const dull=d>1.4;mug(520,1430,1.3,t,dull);
 // taste meter
 const v=dull?L(1,0,E((d-1.4)/.6)):1;X.fillStyle='rgba(0,0,0,.35)';rr(140,710,800,70,35);X.fill();X.fillStyle=v>.3?GRN:COR;rr(140,710,800*Math.max(.04,v),70,35);X.fill();
 X.fillStyle='#fff';X.font='900 50px Heebo';X.direction='rtl';X.textAlign='center';X.textBaseline='middle';X.fillText('טעם: '+Math.round(v*100)+'%',540,650);
 if(d>2.2)stampT('אין טעם 😐',540,1480,E((d-2.2)/.3),COR,76,-.05)};
SC.day7=(t,d)=>daySlam(t,d,1,7);
SC.names=(t,d)=>{raysDay(t);dayChip(7);plusPill('+ זוכר כל שם 🧠',520,E(d/.3));
 const P=[[160,'נועה',0],[380,'אבי',1],[700,'דנה',2],[920,'יוסי',3]];
 P.forEach(([x,nm,i])=>{const p=crowdP(i+2);person(x,1500,.95,Object.assign(p,{ex:'smile'}),t+i);const k=E((d-.4-i*.45)/.3);if(k>0){X.save();X.globalAlpha=k;X.translate(x,1010);const sc=k<1?BK(k):1;X.scale(sc,sc);X.fillStyle='#fff';rr(-100,-48,200,96,22);X.fill();X.strokeStyle=GRN;X.lineWidth=6;X.stroke();X.fillStyle='#14213d';X.font='900 54px Heebo';X.direction='rtl';X.textAlign='center';X.textBaseline='middle';X.fillText(nm,0,4);X.restore()}});
 YOU(540,1700,1.1,'smile',t)};
SC.whistle=(t,d)=>{raysDay(t);dayChip(7);minusPill('− שכחת איך שורקים',520,E(d/.3));
 YOU(540,1600,1.6,'worried',t,{armR:-1.2});
 X.fillStyle='rgba(255,255,255,.8)';X.beginPath();X.arc(540,1060+Math.sin(t*10)*4,12,0,7);X.fill();
 note(780,960,1.2,'#fff');note(300,900,1,'#fff');bigX(760,900,130,(d-.6)/.4,COR);bigX(300,850,110,(d-.9)/.4,COR);
 if(d>1.2)fadeIn(d,1.2,()=>pill('פפפ... 💨',540,700,60,'rgba(0,0,0,.5)','#fff'))};
SC.day30=(t,d)=>daySlam(t,d,7,30);
SC.alarm=(t,d)=>{raysDay(t);dayChip(30);plusPill('+ קם בלי שעון מעורר',520,E(d/.3));
 windowSun(780,1000,t,E(d/2));alarmClock(300,1050,.9,t,false);bigX(300,1050,170,(d-.5)/.4,COR);
 YOU(560,1620,1.25,'smile',t,{armL:2.8,armR:-2.8});
 if(d>1.9)stampT('תמיד רענן ☀️',540,720,E((d-1.9)/.3),DTEAL,70,-.05)};
SC.series=(t,d)=>{raysDay(t);dayChip(30);minusPill('− הסדרה שהכי אהבת 📺',520,E(d/.3));
 const b=d>1.6;tv(540,900,1.1,t,b);YOU(540,1640,1.1,b?'neutral':'smile',t);couch(540,1640,.95);
 if(b){zzz(700,1250,t);stampT('משעמם 🥱',540,1420,E((d-1.6)/.3),COR,76,-.05)}};
SC.day100=(t,d)=>daySlam(t,d,30,100,'p','⚠️ יום 100');
SC.thoughts=(t,d)=>{bgDay(t,'p');dayChip(100,'p');plusPill('+ שומע מה אנשים חושבים',520,E(d/.3));
 const P=[[190,1520,['אני רעב 🍕'],0,.2],[890,1520,['איפה המפתחות?'],1,1.0],[540,1520,['הוא חמוד 😳'],2,1.8]];
 P.forEach(([x,y,txt,i,s0])=>{const p=crowdP(i+5);person(x,y,.85,Object.assign(p,{ex:'neutral'}),t+i);bubble(txt,x+(i===1?-40:i===0?40:0),y-440-(i===2?120:0),46,E((d-s0)/.3),null,'#fff','#2a0a4a')});
 YOU(540,1900,1.25,'shock',t);waves(540,1430,t,MAG);
 if(d>2.0)fadeIn(d,2.0,()=>pill('כל מחשבה. של כולם.',540,680,58,MAG,'#fff'))};
SC.nolie=(t,d)=>{bgDay(t,'p');dayChip(100,'p');minusPill('− אתה לא יכול לשקר',520,E(d/.3));
 truthMeter(540,1050,1.2,t,d);YOU(540,1800,1.0,'worried',t,{sweat:true});
 if(d>1.4)stampT('אפילו לא קצת',540,1200,E((d-1.4)/.3),MAG,76,-.06)};
SC.mom=(t,d)=>{roomBg(['#ffe3b3','#ffc987'],['#c98a4b','#a86f38'],'rgba(255,240,200,A)');dayChip(100,'p');
 MOMP(660,1620,1.25,'smile',t,{shirt:'#9b5de5',armR:-1.4,itemR:plate});YOU(280,1620,1.25,'shock',t,{sweat:true});
 bubble('טעים לך?',700,700,72,E((d-.1)/.3),-60,'#fff','#14213d');
 if(d>1.9)bubble(['💭 עבדתי על זה','שלוש שעות ❤️'],600,980,46,E((d-1.9)/.3),null,'#fde7ff','#5a1a6a');
 if(d>2.3)fadeIn(d,2.3,()=>pill('ואתה לא יכול לשקר...',540,500,52,'rgba(0,0,0,.7)','#fff',MAG))};
function optD(x,y,num,em,txt,col,sc){X.save();X.translate(x,y);X.scale(sc,sc);X.fillStyle='rgba(0,0,0,.3)';rr(-222,-196,460,440,40);X.fill();X.fillStyle=col;rr(-230,-210,460,440,40);X.fill();X.strokeStyle='rgba(255,255,255,.6)';X.lineWidth=6;X.stroke();
 X.fillStyle='#fff';X.font='900 130px Heebo';X.textAlign='center';X.textBaseline='middle';X.direction='ltr';X.fillText(num,0,-110);X.font='80px Heebo';X.fillText(em,0,0);X.font='900 50px Heebo';X.direction='rtl';txt.forEach((l,i)=>X.fillText(l,0,95+i*60));X.restore()}
SC.choice=(t,d)=>{raysDay(t);const k=E(d/.4);X.save();X.globalAlpha=k;pill('מה אתה עושה?',540,320,64,YEL,'#111');
 const t2=5.15,p=1+.05*Math.sin(t*6);
 optD(785,900,'1','🚀',['ממשיך','עד יום 365'],'#14a44d',d>1.3&&d<t2?p:.92);
 X.globalAlpha=k*(d>t2-.2?1:.45);optD(295,900,'2','✋',['עוצר עכשיו','ונשאר כמו שאני'],COR,d>t2?p:.92);X.globalAlpha=k;
 bigText(['כתבו 1 או 2','בתגובות 👇'],1330,80,YEL);X.restore()};
SC.comment=(t,d)=>{raysDay(t);const k=E(d/.35);X.save();X.globalAlpha=k;pill('1 או 2? 👇',540,420,70,YEL,'#111');
 bigText(['הרוב בתגובות','קובע את פרק 2'],760,100,'#fff');
 [[780,'1','#14a44d'],[300,'2',COR]].forEach(([x,n,c],i)=>{const p=1+.06*Math.sin(t*6+i*3);X.save();X.translate(x,1250);X.scale(p,p);X.fillStyle=c;rr(-110,-110,220,220,40);X.fill();X.fillStyle='#fff';X.font='900 150px Heebo';X.textAlign='center';X.textBaseline='middle';X.fillText(n,0,8);X.restore()});X.restore()};
SC.tag=(t,d)=>tagScene(['תייגו את החבר שכבר','שבר את ההחלטה','של השנה החדשה 😅'],t,d);
SC.follow=(t,d)=>followScene(['עקבו כדי לא','לפספס את פרק 2'],t,d);
