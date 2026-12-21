// ===== dads-phone: אבא נפטר, ובטלפון שלו הודעה שלא נשלחה =====
function corridor(t){const g=X.createLinearGradient(0,0,0,H);g.addColorStop(0,'#dfe9ec');g.addColorStop(.78,'#c3d3d8');g.addColorStop(.78,'#9fb3b8');g.addColorStop(1,'#7f9499');X.fillStyle=g;X.fillRect(-200,-200,W+400,H+400);
 X.fillStyle='#5fa8a0';X.fillRect(-200,GY-330,W+400,26);for(let i=0;i<3;i++){X.fillStyle='rgba(255,255,255,.9)';rr(120+i*330,140,200,40,10);X.fill()}
 X.fillStyle='#8fb7c2';rr(700,GY-640,220,640,10);X.fill();X.fillStyle='#fff';rr(740,GY-560,140,90,8);X.fill();X.fillStyle='#e74c3c';X.font='900 70px Heebo';X.textAlign='center';X.textBaseline='middle';X.fillText('+',810,GY-515)}
function chairs(){X.fillStyle='#2e6f8e';for(let i=0;i<3;i++){rr(80+i*190,GY-250,170,40,10);X.fill();rr(80+i*190,GY-420,170,30,10);X.fill();X.fillRect(150+i*190,GY-210,20,210)}}
function RONI(x,y,s,ex,t,o){person(x,y,s,Object.assign({shirt:'#16a085',pants:'#2c3e50',skin:'#e8b98f',hair:'#2b1d14',ex:ex,tie:'#0e6655'},o||{}),t)}
const SON=(x,y,s,ex,t,o)=>ME(x,y,s,ex,t,Object.assign({shirt:'#2d3436'},o||{}));
SC.cover=(t,d)=>{corridor(t);X.fillStyle='rgba(0,0,0,.45)';X.fillRect(0,0,W,H);chairs();SON(330,GY+300,1.5,'worried',t,{armR:-1.1});
 phoneBig(760,1150,.62,()=>{X.fillStyle='#0b141a';X.fillRect(-226,-450,452,900);X.fillStyle='#ffd34d';X.font='900 120px Heebo';X.textAlign='center';X.fillText('✉️',0,0)},t,true);
 coverTitle('אבא שלך נפטר.','ובטלפון שלו — הודעה...',330,'#ffd34d',t);pill('שהוא לא הספיק לשלוח',540,650,58,'rgba(0,0,0,.82)','#fff','#ffd34d')};
SC.corr=(t,d)=>{corridor(t);chairs();SON(330,GY+300,1.5,'worried',t,{armR:-1.1,itemR:()=>{X.fillStyle='#111';rr(-25,130,50,90,8);X.fill()}});pill('המסדרון בבית החולים',540,290,56,'rgba(0,0,0,.75)','#fff')};
SC.drafts=(t,d)=>{X.fillStyle='#0d1018';X.fillRect(0,0,W,H);phoneScreen(()=>{hdr('טיוטות','#1f2c34');X.fillStyle='#0b141a';X.fillRect(-226,-340,452,790);
 X.fillStyle='#1f2c34';rr(-206,-300,412,110,16);X.fill();X.fillStyle='#e9edef';X.font='900 40px Heebo';X.direction='rtl';X.textAlign='right';X.fillText('הודעה אחת',180,-262);X.fillStyle='#ff6b6b';X.font='700 32px Heebo';X.fillText('לא נשלחה ⚠️',180,-215)},t,false,1.15)};
SC.roni=(t,d)=>{X.fillStyle='#0d1018';X.fillRect(0,0,W,H);phoneScreen(()=>{hdr('רוני',  '#1f2c34');X.fillStyle='#0b141a';X.fillRect(-226,-340,452,790);X.fillStyle='#16a085';X.beginPath();X.arc(0,-120,90,0,7);X.fill();X.fillStyle='#fff';X.font='900 100px Heebo';X.textAlign='center';X.textBaseline='middle';X.fillText('ר',0,-112)},t,false,1.15);pill('למישהו בשם רוני',540,230,58,'rgba(0,0,0,.8)','#fff')};
SC.msg=(t,d)=>{X.fillStyle='#0d1018';X.fillRect(0,0,W,H);phoneScreen(()=>{hdr('רוני','#1f2c34');X.fillStyle='#0b141a';X.fillRect(-226,-340,452,790);waIn(-120,['רוני, אתה הבן שלי.'],36,E(d/.3));waIn(40,['סליחה שלא היה לי','אומץ להגיד.'],36,E((d-1.8)/.3));
 X.fillStyle='#8696a0';X.font='700 28px Heebo';X.direction='rtl';X.textAlign='center';X.fillText('טיוטה · לא נשלחה',0,300)},t,false,1.2)};
SC.brother=(t,d)=>{raysBg('rgba(255,90,90,.09)','#1a0a0c',540,1100,t);SON(540,2000,1.8,'shock',t,{armL:2.4,armR:-2.4});stampT('אח שלך?!',540,520,E(d/.3),'#ff6b6b',130,-.08)};
SC.know=(t,d)=>{roomBg(['#e8eef2','#d0dae2'],['#8a9aa6','#6b7a85']);X.fillStyle='#5d4037';rr(80,GY-220,420,40,8);X.fill();rr(580,GY-220,420,40,8);X.fill();X.fillStyle='#222';rr(180,GY-380,200,140,10);X.fill();rr(680,GY-380,200,140,10);X.fill();
 SON(280,GY+300,1.25,'shock',t,{look:1});RONI(780,GY+300,1.25,'smile',t,{armR:-2.4+Math.sin(t*5)*.2});pill('ואתה מכיר אותו',540,290,58,'rgba(0,0,0,.75)','#fff')};
SC.wedding=(t,d)=>{if(d<1.9){roomBg(['#e8eef2','#d0dae2'],['#8a9aa6','#6b7a85']);SON(300,GY+300,1.25,'neutral',t);RONI(760,GY+300,1.25,'smile',t);pill('עובד איתך באותו משרד',540,290,56,'rgba(0,0,0,.75)','#fff')}
 else{X.fillStyle='#2a1f2e';X.fillRect(0,0,W,H);glow(540,800,700,'rgba(255,220,170,A)',.3);X.save();X.translate(540,900);X.fillStyle='#c9a227';rr(-400,-420,800,700,20);X.fill();X.fillStyle='#f6ecd8';X.fillRect(-370,-390,740,640);X.beginPath();X.rect(-370,-390,740,640);X.clip();
  SON(-120,240,.95,'smile',t,{shirt:'#111',tie:'#fff'});person(90,240,.95,{shirt:'#fff',pants:'#fff',long:true,hair:'#6b4a2b',ex:'smile'},t);RONI(280,240,.75,'smile',t);X.restore();
  const k=E((d-2.2)/.4);X.strokeStyle='#ff3b3b';X.lineWidth=10;X.beginPath();X.ellipse(820,890,110,240*k+1,0,0,7);X.stroke();pill('גם בחתונה שלך',540,290,58,'rgba(0,0,0,.8)','#fff')}};
SC.send=(t,d)=>{X.fillStyle='#0d1018';X.fillRect(0,0,W,H);phoneScreen(()=>{hdr('רוני','#1f2c34');X.fillStyle='#0b141a';X.fillRect(-226,-340,452,790);waIn(-40,['רוני, אתה הבן שלי.'],36,1);
 const p=1+.08*Math.sin(t*7);X.save();X.translate(150,340);X.scale(p,p);glow(0,0,120,'rgba(0,200,120,A)',.6);X.fillStyle='#00a884';X.beginPath();X.arc(0,0,60,0,7);X.fill();X.fillStyle='#fff';X.font='900 60px Heebo';X.textAlign='center';X.textBaseline='middle';X.fillText('➤',4,2);X.restore()},t,false,1.2);
 pill('יהיה לך אח',540,230,62,'rgba(0,0,0,.8)','#2ecc71','#2ecc71')};
SC.mom=(t,d)=>{X.fillStyle='#14161c';X.fillRect(0,0,W,H);glow(540,900,600,'rgba(150,170,220,A)',.18);person(540,GY+300,1.6,{shirt:'#111',pants:'#111',skin:'#e8b98f',hair:'#888',long:true,ex:'worried'},t);
 X.fillStyle='#8fd6ff';X.beginPath();X.ellipse(578,GY-300+((t*60)%40),9,14,0,0,7);X.fill();if(d>1.4)stampT('ביום ההלוויה',540,560,E((d-1.4)/.3),'#ff6b6b',90);else pill('אמא שלך תגלה',540,290,58,'rgba(0,0,0,.75)','#fff')};
SC.choice=(t,d)=>choiceScene(['שולח','את ההודעה'],['מוחק אותה','לתמיד'],t,d,3.4);
SC.follow=(t,d)=>followScene(['עקבו לעוד','דילמות כאלה'],t,d);
