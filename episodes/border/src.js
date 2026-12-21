// ===== border: מי שיוצא מגבול העיר נמחק מהזיכרון =====
function nightRoad(t){sky('#0b1330','#1d2b55');stars(t);X.fillStyle='#1a1d24';X.beginPath();X.moveTo(380,GY);X.lineTo(700,GY);X.lineTo(1180,H);X.lineTo(-100,H);X.closePath();X.fill();
 X.fillStyle='#ffd34d';for(let i=0;i<6;i++){const y=GY+30+i*70,w=8+i*5;X.fillRect(540-w/2+i*12,y,w,36)}}
function sign(x,y,s){X.save();X.translate(x,y);X.scale(s,s);X.fillStyle='#777';X.fillRect(-10,-420,20,420);X.fillStyle='#0b6e4f';rr(-230,-560,460,170,18);X.fill();X.strokeStyle='#fff';X.lineWidth=8;rr(-216,-546,432,142,12);X.stroke();
 X.fillStyle='#fff';X.font='900 64px Heebo';X.direction='rtl';X.textAlign='center';X.textBaseline='middle';X.fillText('גבול העיר',0,-474);X.restore()}
function BRO(x,y,s,ex,t,o){person(x,y,s,Object.assign({shirt:'#e67e22',pants:'#2c3e50',skin:'#f2c29a',hair:'#2b1d14',ex:ex},o||{}),t)}
function ghost(a,fn){X.save();X.globalAlpha=a;fn();X.restore()}
function kitchen(t){roomBg(['#f1e2c4','#e2cda4'],['#9c7a52','#6e5538'],'rgba(255,230,170,A)');X.fillStyle='#fff';rr(80,820,920,40,8);X.fill();X.fillStyle='#d9c9a8';X.fillRect(80,860,920,GY-860);X.fillStyle='#bfae8c';for(let i=0;i<4;i++)rr(110+i*225,900,200,300,10),X.fill()}
function frame(x,y,s,empty,t){X.save();X.translate(x,y);X.scale(s,s);X.fillStyle='#8a5a34';rr(-330,-260,660,520,20);X.fill();X.fillStyle='#f6ecd8';X.fillRect(-300,-230,600,460);X.save();X.beginPath();X.rect(-300,-230,600,460);X.clip();
 person(-190,220,.75,{shirt:'#d35400',pants:'#34495e',skin:'#e8b98f',hair:'#5a3b24',long:true,ex:'smile'},t);ME(190,220,.75,'smile',t);
 if(empty){X.setLineDash([14,10]);X.strokeStyle='#999';X.lineWidth=6;X.beginPath();X.ellipse(0,-60,42,48,0,0,7);X.stroke();rr(-40,-10,80,120,24);X.stroke();X.setLineDash([])}else BRO(0,220,.75,'smile',t);X.restore();X.restore()}
SC.cover=(t,d)=>{nightRoad(t);sign(540,GY-40,1.15);ME(330,GY+330,1.4,'worried',t,{look:1});
 ghost(.25+.15*Math.sin(t*3),()=>BRO(760,GY+120,1.1,'smile',t,{armR:-2.5}));
 coverTitle('מי שיוצא מהעיר —','נמחק מהזיכרון של כולם',330,'#8fd6ff',t);pill('ורק אני זוכר את אחי',540,650,58,'rgba(0,0,0,.82)','#fff','#8fd6ff')};
SC.fade=(t,d)=>{nightRoad(t);sign(540,GY-40,1.35);const k=E(d/2);ghost(1-k*.9,()=>BRO(L(300,760,k),GY+160,1.15,'smile',t,{walk:true}));bigText(['כולם שוכחים'],420,110,'#8fd6ff')};
SC.mom=(t,d)=>{kitchen(t);MOMP(540,GY+300,1.5,'neutral',t,{armR:-.5});bubble(['בן גדול?','לא היה לי אף פעם.'],540,560,58,E((d-.4)/.35),-80)};
SC.storage=(t,d)=>{roomBg(['#5a5f6b','#454a55'],['#3a3530','#221f1c']);SEED=5;for(let i=0;i<14;i++){const x=80+R()*900,y=GY-R()*500;X.fillStyle=['#b08a5e','#9c7a52','#c49a6c'][i%3];rr(x-90,y-120,180,120,8);X.fill();X.fillStyle='rgba(0,0,0,.2)';X.fillRect(x-90,y-70,180,10)}
 stampT('מחסן',540,700,E((d-.4)/.3),'#ff6b6b',120,-.08);pill('החדר של יונתן',540,290,58,'rgba(0,0,0,.75)','#fff')};
SC.photo=(t,d)=>{X.fillStyle='#2a221c';X.fillRect(0,0,W,H);glow(540,900,700,'rgba(255,220,150,A)',.25);frame(540,900,1.4,true,t);if(d>1)pill('מקום ריק',540,1400,60,'rgba(0,0,0,.8)','#ff6b6b')};
SC.remember=(t,d)=>{raysBg('rgba(140,200,255,.07)','#0d1424',540,1200,t);ME(540,2030,1.8,'worried',t);
 X.save();X.globalAlpha=E(d/.4);X.fillStyle='rgba(255,255,255,.95)';X.beginPath();X.arc(560,720,300,0,7);X.fill();X.beginPath();X.arc(470,1060,40,0,7);X.fill();X.beginPath();X.arc(430,1130,22,0,7);X.fill();
 X.beginPath();X.arc(560,720,290,0,7);X.clip();X.fillStyle='#cfe8f5';X.fillRect(260,420,600,600);BRO(560,1150,1.25,'smile',t,{armR:-2.5});X.restore();tag('יונתן',560,1080,56,'#ffd34d')};
SC.msg=(t,d)=>{X.fillStyle='#0d1018';X.fillRect(0,0,W,H);phoneScreen(()=>{hdr('מספר לא מוכר','#1f2c34');X.fillStyle='#0b141a';X.fillRect(-226,-340,452,790);if(d>.6)waL(-180,['הודעה חדשה'],34,E((d-.6)/.3))},t,d<1.2,1.15);pill('אתמול בלילה...',540,230,58,'rgba(0,0,0,.8)','#fff')};
SC.msg2=(t,d)=>{X.fillStyle='#0d1018';X.fillRect(0,0,W,H);phoneScreen(()=>{hdr('מספר לא מוכר','#1f2c34');X.fillStyle='#0b141a';X.fillRect(-226,-340,452,790);waL(-220,['אחי, זה אני.'],38,E(d/.3));waL(-60,['אני מחכה לך','מעבר לשלט.'],38,E((d-1.4)/.3))},t,false,1.15)};
SC.border=(t,d)=>{nightRoad(t);sign(540,GY-40,1.35);ME(540,GY+360,1.6,'worried',t);pill('ליד הגבול',540,290,58,'rgba(0,0,0,.75)','#fff')};
SC.call=(t,d)=>{X.fillStyle='#10131c';X.fillRect(0,0,W,H);phoneScreen(()=>{const g=X.createLinearGradient(0,-450,0,450);g.addColorStop(0,'#1e3c72');g.addColorStop(1,'#2a5298');X.fillStyle=g;X.fillRect(-226,-450,452,900);
 X.fillStyle='#fff';X.font='900 64px Heebo';X.direction='rtl';X.textAlign='center';X.fillText('אמא ❤️',0,-220);X.font='700 34px Heebo';X.fillText('שיחה נכנסת...',0,-150);
 X.fillStyle='#2ecc71';X.beginPath();X.arc(-110,300,60,0,7);X.fill();X.fillStyle='#e74c3c';X.beginPath();X.arc(110,300,60,0,7);X.fill()},t,true,1.15);
 if(d>.9)bubble(['"איפה אתה?','האוכל מתקרר."'],540,330,52,E((d-.9)/.3),0,'#fff')};
SC.cross=(t,d)=>{nightRoad(t);sign(540,GY-40,1.35);ME(300,GY+330,1.4,'worried',t,{look:1});BRO(800,GY+160,1.15,'smile',t,{armR:-2.5+Math.sin(t*6)*.3});
 X.save();X.strokeStyle='rgba(255,255,255,.5)';X.setLineDash([20,14]);X.lineWidth=8;X.beginPath();X.moveTo(540,GY-40);X.lineTo(540,H);X.stroke();X.restore();pill('אם אני עובר...',540,290,58,'rgba(0,0,0,.75)','#fff')};
SC.forget=(t,d)=>{kitchen(t);MOMP(380,GY+300,1.4,'neutral',t);X.save();X.translate(760,820);X.scale(.7,.7);X.fillStyle='#8a5a34';rr(-200,-260,400,520,20);X.fill();X.fillStyle='#f6ecd8';X.fillRect(-170,-230,340,460);
 X.globalAlpha=1-E((d-.6)/1.6);ME(0,230,.9,'smile',t);X.restore();if(d>1.8)stampT('לתמיד',540,560,E((d-1.8)/.3),'#ff6b6b',110)};
SC.choice=(t,d)=>choiceScene(['עובר','את הגבול'],['חוזר הביתה','לאמא'],t,d,3.6);
SC.follow=(t,d)=>followScene(['עקבו לעוד','סיפורים מהעיר שלנו'],t,d);
