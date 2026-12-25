// 24 distinct, animated UI mock-ups. Each draws in a 560x360 logical box; drawMock scales it to fit.
// All labels are generic placeholders: no real product, company or person data.
(function(){
const F='"Inter","SF Pro Display",-apple-system,Helvetica,Arial,sans-serif', MONO='"SF Mono",Menlo,Consolas,monospace';
const cl=x=>Math.min(1,Math.max(0,x)), E=x=>1-Math.pow(1-cl(x),3), EIO=x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2};
const lerp=(a,b,k)=>a+(b-a)*k;
let c; // ctx
function al(hex,a){const n=parseInt(hex.slice(1),16);return `rgba(${n>>16},${(n>>8)&255},${n&255},${a})`}
function R(x,y,w,h,r,f){c.beginPath();c.roundRect(x,y,Math.max(0,w),Math.max(0,h),r);if(f){c.fillStyle=f;c.fill()}}
function SR(x,y,w,h,r,s,lw=1){c.beginPath();c.roundRect(x,y,w,h,r);c.strokeStyle=s;c.lineWidth=lw;c.stroke()}
function T(s,x,y,sz,wt,col,align='left',font=F){c.font=`${wt} ${sz}px ${font}`;c.fillStyle=col;c.textAlign=align;c.fillText(s,x,y);c.textAlign='left'}
function C(x,y,r,f){c.beginPath();c.arc(x,y,Math.max(0,r),0,Math.PI*2);c.fillStyle=f;c.fill()}
function L(x1,y1,x2,y2,s,lw=1){c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.strokeStyle=s;c.lineWidth=lw;c.stroke()}
function arc(x,y,r,a0,a1,s,lw){c.beginPath();c.arc(x,y,r,a0,a1);c.strokeStyle=s;c.lineWidth=lw;c.lineCap='round';c.stroke();c.lineCap='butt'}
function typed(s,t,start,cps=18){return s.slice(0,Math.max(0,Math.floor((t-start)*cps)))}
function rng(seed){let s=0;for(const ch of seed)s=(s*31+ch.charCodeAt(0))>>>0;return()=>(s=(s*1664525+1013904223)>>>0)/4294967296}
const D={bg:'#10121B',s1:'#181B26',s2:'#202939',ink:'#FFFFFF',mu:'#788496',ln:'rgba(255,255,255,.09)'};
const Lt={bg:'#F5F5F7',s1:'#FFFFFF',s2:'#EAEAED',ink:'#18181B',mu:'#71717A',ln:'#E4E4E7'};
function win(th,x=0,y=0,w=560,h=360,title=''){R(x,y,w,h,12,th.bg);SR(x+.5,y+.5,w-1,h-1,12,th===D?'rgba(255,255,255,.12)':'#D4D4D8');
  R(x,y,w,30,[12,12,0,0],th.s1);L(x,y+30,x+w,y+30,th.ln);['#FF5F57','#FEBC2E','#28C840'].forEach((k,i)=>C(x+16+i*15,y+15,4.5,k));
  if(title)T(title,x+w/2,y+19,11,600,th.mu,'center')}
function lines(x,y,w,n,gap,col,seed,h=6){const r=rng(seed);for(let i=0;i<n;i++)R(x,y+i*gap,w*(.45+r()*.55),h,3,col)}
const G='#059669',RED='#DC2626',AMB='#EAB308';

const M={
// 25 Halo hub: one agent, any platform
athub(t,k){R(0,0,560,360,14,'#FFFFFF');SR(.5,.5,559,359,14,'#E4E4E7');const g=c.createRadialGradient(280,180,0,280,180,260);g.addColorStop(0,al(k,.10));g.addColorStop(1,al(k,0));R(0,0,560,360,14,g);
  const cx=280,cy=160,P=[['Website','</>'],['Mobile app','▢'],['Help desk','✉'],['Live chat','◔'],['Messaging','✆'],['API','{ }']];
  P.forEach(([lab,ic],i)=>{const a=-Math.PI/2+i*Math.PI/3,x=cx+Math.cos(a)*190,y=cy+Math.sin(a)*112,p=E((t-0.15-i*0.12)/0.5);
    c.setLineDash([4,5]);L(cx,cy,lerp(cx,x,p),lerp(cy,y,p),al(k,.35),1.5);c.setLineDash([]);
    const ph=((t*0.8+i/6)%1);if(p>=1)C(lerp(cx,x,ph),lerp(cy,y,ph),3.5,k);
    c.globalAlpha=p;R(x-52,y-20,104,40,20,'#fff');SR(x-51.5,y-19.5,103,39,20,'#E4E4E7');C(x-30,y,12,al(k,.12));T(ic,x-30,y+4,10,800,k,'center');T(lab,x-12,y+4,10,700,'#18181B');c.globalAlpha=1});
  const pu=1+0.05*Math.sin(t*3);C(cx,cy,58*pu,al(k,.10));C(cx,cy,44,k);T('Halo',cx,cy+2,15,800,'#fff','center');T('AI agent',cx,cy+18,9,600,'rgba(255,255,255,.8)','center');
  const acc=Math.round(95*E((t-0.6)/1.4));R(20,304,150,42,10,'#18181B');T(acc+'%+',34,331,18,800,'#fff');T('accuracy',98,330,10,600,'#A1A1AA');
  R(390,304,150,42,10,al(G,.12));C(408,325,5,G);T('Online · any channel',418,329,9,700,G)},
// 1 scorecard form, light
audit(t,k){win(Lt,0,0,560,360,'New audit');const th=Lt;
  T('Scorecard',24,60,16,800,th.ink);T('Channel: Chat · Sample 3 of 10',24,78,11,500,th.mu);
  const items=['Greeting & tone','Verification','Correct resolution','Policy compliance','Documentation','Closing'];
  items.forEach((s,i)=>{const y=100+i*38,on=t>0.5+i*0.3,fail=i===3;R(24,y,320,30,6,th.s1);SR(24.5,y+.5,319,29,6,th.ln);
    T(s,38,y+19,12,500,th.ink);const g=E((t-0.5-i*0.3)/0.25);R(290,y+8,40,16,8,on?(fail?RED:G):'#D4D4D8');C(lerp(298,322,g),y+16,6,'#fff')});
  const done=items.filter((_,i)=>t>0.5+i*0.3).length, sc=Math.round(lerp(0,88,E((t-0.5)/2.2)));
  R(366,90,170,180,10,th.s1);SR(366.5,90.5,169,179,10,th.ln);arc(451,170,48,-Math.PI/2,-Math.PI/2+Math.PI*2,'#EAEAED',10);
  arc(451,170,48,-Math.PI/2,-Math.PI/2+Math.PI*2*sc/100,k,10);T(sc+'%',451,177,24,800,th.ink,'center');T(`${done}/6 checked`,451,250,11,500,th.mu,'center');
  const pr=t>2.8?1+0.04*Math.sin(t*6):1;R(366,286,170*pr,40,8,t>2.8?k:'#C4C4CC');T('Submit audit',451,311,13,700,'#fff','center')},
// 2 sidebar analytics dashboard, dark
signal(t,k){win(D);R(0,30,120,330,[0,0,0,12],D.s1);T('Signal',18,58,14,800,'#fff');
  ['Overview','Response','Handle time','Satisfaction','Topics','Exports'].forEach((s,i)=>{if(i===0)R(10,76+i*30,100,24,6,al(k,.18));T(s,20,92+i*30,11,i?500:700,i?D.mu:k)});
  const kp=[['Resolved',84,'%'],['First reply',38,'s'],['Rating',4.6,''],['Volume',12.4,'k']];
  kp.forEach(([l,v,u],i)=>{const x=136+i*104;R(x,46,96,64,8,D.s1);T(l,x+10,66,10,500,D.mu);const p=E((t-0.2-i*0.1)/1.2);
    T((v%1?(v*p).toFixed(1):Math.round(v*p))+u,x+10,96,20,800,'#fff')});
  R(136,124,408,220,8,D.s1);T('Volume vs resolution',150,146,11,600,D.mu);
  const r=rng('sig'),n=30,pts=[];let v=.5;for(let i=0;i<n;i++){v=cl(v+(r()-.45)*.2);pts.push(v)}
  const lim=E(t/2)*(n-1);c.beginPath();for(let i=0;i<=lim;i++){const x=150+380*i/(n-1),y=320-150*pts[i];i?c.lineTo(x,y):c.moveTo(x,y)}
  c.strokeStyle=k;c.lineWidth=2.5;c.stroke();c.lineTo(150+380*Math.floor(lim)/(n-1),320);c.lineTo(150,320);const g=c.createLinearGradient(0,160,0,320);g.addColorStop(0,al(k,.35));g.addColorStop(1,al(k,0));c.fillStyle=g;c.fill();
  for(let i=0;i<n;i+=3){const h=40*pts[(i+7)%n]*E(t/2);R(150+380*i/(n-1)-3,320-h,6,h,2,'rgba(255,255,255,.12)')}},
// 3 leaderboard with live re-ranking
lens(t,k){R(0,0,560,360,14,'#0E1020');const g=c.createRadialGradient(460,0,0,460,0,400);g.addColorStop(0,al(k,.25));g.addColorStop(1,'transparent');c.fillStyle=g;R(0,0,560,360,14,g);
  T('Team leaderboard',28,44,18,800,'#fff');T('This week · live',28,64,11,500,D.mu);
  ['Quality','SLA','Adherence'].forEach((s,i)=>{R(330+i*70,30,64,24,12,i===0?k:'rgba(255,255,255,.08)');T(s,362+i*70,46,10,600,'#fff','center')});
  const N=6,val=(i,tt)=>60+30*Math.sin(tt*0.9+i*1.7)+i*2,step=1.4,a=Math.floor(t/step),f=EIO((t%step)/0.6);
  const ord=tt=>[...Array(N).keys()].sort((x,y)=>val(y,tt)-val(x,tt)), o0=ord(a*step-0.001),o1=ord(a*step+0.001);
  const pal=[k,'#2DD4BF','#F5A524','#F472B6','#60A5FA','#A3E635'];
  for(let i=0;i<N;i++){const y=lerp(84+o0.indexOf(i)*44,84+o1.indexOf(i)*44,f),rk=o1.indexOf(i),rv=E((t-i*0.1)/0.5);c.globalAlpha=rv;
    R(28,y,504,38,8,'rgba(255,255,255,.05)');T(String(rk+1),48,y+24,13,800,rk===0?AMB:D.mu,'center');C(82,y+19,12,pal[i]);T('Agent '+'ABCDEF'[i],102,y+23,12,600,'#fff');
    const v=val(i,t);R(220,y+14,250,10,5,'rgba(255,255,255,.08)');R(220,y+14,250*v/100*E(t/1),10,5,pal[i]);T(Math.round(v)+'',506,y+24,12,700,'#fff','right');c.globalAlpha=1}},
// 4 split report, light
mirror(t,k){win(Lt,0,0,560,360,'Channel report');T('Satisfaction by channel',24,62,15,800,Lt.ink);
  ['Chat','Email','Tickets'].forEach((s,i)=>{R(24+i*72,74,64,22,11,i===((Math.floor(t/1.5))%3)?Lt.ink:Lt.s2);T(s,56+i*72,89,10,600,i===((Math.floor(t/1.5))%3)?'#fff':Lt.mu,'center')});
  const seg=[.52,.26,.14,.08],cols=[k,al(k,.6),'#F5A524','#DC2626'];let st=-Math.PI/2;
  seg.forEach((s,i)=>{const en=st+s*Math.PI*2*E(t/1.4);arc(130,220,70,st,en-.03,cols[i],26);st=en});T(Math.round(78*E(t/1.4))+'%',130,226,22,800,Lt.ink,'center');
  R(250,110,290,230,8,Lt.s1);SR(250.5,110.5,289,229,8,Lt.ln);['Topic','Count','Score'].forEach((s,i)=>T(s,264+i*100,132,10,700,Lt.mu));
  const r=rng('mir');for(let i=0;i<6;i++){const y=146+i*31,p=E((t-0.4-i*0.12)/0.4);c.globalAlpha=p;L(264,y,526,y,Lt.ln);R(264,y+11,60+r()*30,7,3,'#D4D4D8');T(String(Math.round(40+r()*300)),364,y+19,11,600,Lt.ink);
    const s=r();R(464,y+8,50,14,3,s>.3?al(G,.15):al(RED,.15));T(s>.3?'Good':'Low',489,y+18,9,700,s>.3?G:RED,'center');c.globalAlpha=1}},
// 5 ops wall, live gauges
pulse(t,k){R(0,0,560,360,14,'#07080D');T('LIVE',28,40,11,800,RED);C(18,36,4,`rgba(220,38,38,${.5+.5*Math.sin(t*6)})`);T('Operations wall',70,40,13,700,'#fff');
  T(new Date(Date.UTC(2026,0,1,9,0,Math.floor(t))).toISOString().slice(11,19),532,40,13,600,D.mu,'right',MONO);
  ['Queue','Wait','Online'].forEach((s,i)=>{const x=100+i*180,y=150,v=cl(.45+.35*Math.sin(t*1.3+i*2)),col=v>.7?RED:v>.5?AMB:G;
    arc(x,y,62,Math.PI,2*Math.PI,'rgba(255,255,255,.08)',12);arc(x,y,62,Math.PI,Math.PI+Math.PI*v*E(t/0.8),col,12);
    const a=Math.PI+Math.PI*v;L(x,y,x+46*Math.cos(a),y+46*Math.sin(a),'#fff',3);C(x,y,6,'#fff');T(Math.round(v*100)+'',x,y+34,22,800,'#fff','center');T(s,x,y+52,11,600,D.mu,'center')});
  c.beginPath();for(let x=0;x<=504;x+=2){const ph=((x/504)*3-t*0.7)%1,p=ph<0?ph+1:ph;let v=0;if(p>.45&&p<.5)v=-1;else if(p>.5&&p<.55)v=.6;else if(p>.4&&p<.45)v=.2;
    const y=262+v*26;x?c.lineTo(28+x,y):c.moveTo(28+x,y)}c.strokeStyle=k;c.lineWidth=2;c.shadowColor=k;c.shadowBlur=10;c.stroke();c.shadowBlur=0;
  for(let i=0;i<24;i++){const on=Math.sin(t*2+i*1.3)>-.6;C(40+i*21.3,320,5,on?(i%7===3?AMB:G):'#333')}},
// 6 terminal batch engine
ledger(t,k){R(0,0,560,360,12,'#0A0A0A');R(0,0,560,28,[12,12,0,0],'#1C1C1E');['#FF5F57','#FEBC2E','#28C840'].forEach((q,i)=>C(16+i*15,14,4.5,q));T('engine — batch',280,18,11,600,'#8E8E93','center');
  const L0=['$ engine run --range last-30-days','  loading conversation history...','  building handle-time ledger','  ✓ day 01  rows ok','  ✓ day 02  rows ok','  ✓ day 03  rows ok','  ✓ day 04  rows ok','  ✓ day 05  rows ok','  computing SLA windows','  ✓ ledger written','  ✓ SLA table refreshed','done in 00:41'];
  const n=Math.min(L0.length,Math.floor(t*4.2));L0.slice(Math.max(0,n-12),n).forEach((s,i)=>{const col=s.startsWith('$')?'#fff':s.includes('✓')?'#30D158':s.startsWith('done')?k:'#8E8E93';T(s,20,54+i*20,12,500,col,'left',MONO)});
  if(Math.floor(t*2)%2)R(20+(n>=L0.length?0:0),54+Math.min(n,12)*20-11,8,14,1,'#fff');
  const p=cl(n/L0.length);R(20,328,520,8,4,'#222');R(20,328,520*p,8,4,k);T(Math.round(p*100)+'%',540,320,11,700,'#8E8E93','right',MONO)},
// 7 gantt with playhead, light
timeline(t,k){win(Lt,0,0,560,360,'Agent timeline');const x0=110,x1=540;
  for(let h=0;h<=8;h++){const x=lerp(x0,x1,h/8);L(x,60,x,340,Lt.ln);T(String(9+h).padStart(2,'0')+':00',x,54,9,600,Lt.mu,'center')}
  const r=rng('tl');for(let i=0;i<6;i++){const y=70+i*44;T('Agent '+(i+1),20,y+22,11,600,Lt.ink);let x=x0+r()*20;
    while(x<x1-20){const w=20+r()*70,typ=r(),e=E((t*1.2-(x-x0)/300-i*0.08));if(x+w>x1)break;R(x,y+8,w*e,22,4,typ>.35?k:typ>.15?'#2DD4BF':'#F5A524');x+=w+6+r()*20}}
  const px=lerp(x0,x1,(t*0.18)%1);L(px,60,px,340,RED,2);C(px,60,5,RED)},
// 8 team chat with threaded escalation
relay(t,k){R(0,0,560,360,12,'#1A1D21');R(0,0,140,360,[12,0,0,12],'#3F0E40');T('Workspace',16,30,13,800,'#fff');
  ['# general','# escalations-a','# escalations-b','# ops'].forEach((s,i)=>{if(i===1)R(8,48+i*26,124,22,4,'#1164A3');T(s,18,63+i*26,11,i===1?700:500,i===1?'#fff':'#CFC3CF')});
  T('# escalations-a',160,30,13,800,'#fff');L(140,44,560,44,'rgba(255,255,255,.1)');
  const pe=E(t/0.4);c.globalAlpha=pe;R(156,56,388,92,8,'#222529');R(156,56,4,92,[8,0,0,8],k);T('New escalation',172,78,12,800,'#fff');
  [['Type','Billing'],['Priority','High'],['Status',t>2.6?'Closed':'Open']].forEach(([a,b],i)=>{T(a,172,100+i*16,10,500,'#ABABAD');T(b,240,100+i*16,10,700,b==='High'?'#F87171':b==='Closed'?'#30D158':'#fff')});c.globalAlpha=1;
  const th=[['Note added by Agent 2','#2DD4BF'],['Customer replied','#F5A524'],['Fix confirmed, closing','#30D158']];
  th.forEach(([s,col],i)=>{const p=E((t-0.7-i*0.7)/0.35);if(p<=0)return;c.globalAlpha=p;const y=168+i*54+(1-p)*10;L(176,y-10,176,y+30,'rgba(255,255,255,.15)',2);
    R(190,y,24,24,6,col);T(s,224,y+11,11,700,'#fff');R(224,y+18,200+i*30,6,3,'rgba(255,255,255,.15)');c.globalAlpha=1})},
// 9 QC hub: KPIs + weekly pass/fail bars + recent audits, light
qc(t,k){win(Lt,0,0,560,360,'QC hub');const tabs=['Audits','Assessments','Projects'],ti=Math.floor(t/2.2)%3;
  tabs.forEach((s,i)=>{R(20+i*96,42,88,24,12,i===ti?Lt.ink:Lt.s2);T(s,64+i*96,58,10,700,i===ti?'#fff':Lt.mu,'center')});
  [['Audits done',248,''],['Pass rate',91,'%'],['Calibrated',12,'']].forEach(([l,v,u],i)=>{const x=20+i*100,p=E((t-0.1-i*0.1)/1);R(x,78,92,58,8,'#fff');SR(x+.5,78.5,91,57,8,Lt.ln);
    T(l,x+10,96,9,600,Lt.mu);T(Math.round(v*p)+u,x+10,124,20,800,Lt.ink)});
  R(20,148,292,196,8,'#fff');SR(20.5,148.5,291,195,8,Lt.ln);T('Pass vs fail by week',32,168,10,700,Lt.ink);
  const r=rng('qcw');for(let w=0;w<8;w++){const pass=.55+r()*.35,fail=.05+r()*.12,e=E((t-0.3-w*0.08)/0.6),x=36+w*34,base=330,H=140;
    R(x,base-H*pass*e,22,H*pass*e,3,k);R(x,base-H*(pass+fail)*e-2,22,H*fail*e,3,RED);T('W'+(w+1),x+11,base+12,8,600,Lt.mu,'center')}
  R(324,78,216,266,8,'#fff');SR(324.5,78.5,215,265,8,Lt.ln);T('Recent audits',336,98,10,700,Lt.ink);
  for(let i=0;i<7;i++){const y=110+i*32,p=E((t-0.6-i*0.15)/0.35);c.globalAlpha=p;C(348,y+14,9,['#5B52F0','#0D9488','#D97706','#DB2777','#2563EB','#65A30D','#7C3AED'][i]);
    R(364,y+8,70,6,3,'#52525B');R(364,y+19,50,5,3,'#D4D4D8');const ok=i!==2&&i!==5;R(474,y+6,54,18,4,al(ok?G:RED,.12));T(ok?'Pass':'Fail',501,y+19,9,700,ok?G:RED,'center');
    if(i<6)L(336,y+30,528,y+30,Lt.ln);c.globalAlpha=1}},
// 10 macOS menubar timer app
clock(t,k){const g=c.createLinearGradient(0,0,560,360);g.addColorStop(0,'#1E3A8A');g.addColorStop(.5,'#7C3AED');g.addColorStop(1,'#DB2777');R(0,0,560,360,12,g);
  R(0,0,560,24,[12,12,0,0],'rgba(255,255,255,.25)');T('',16,17,13,700,'#fff');['File','Edit','View'].forEach((s,i)=>T(s,36+i*40,17,11,500,'#fff'));
  const s=6*3600+42*60+Math.floor(t*7);const hh=String(Math.floor(s/3600)),mm=String(Math.floor(s/60)%60).padStart(2,'0'),ss=String(s%60).padStart(2,'0');
  R(400,4,80,16,4,'rgba(255,255,255,.3)');C(410,12,4,G);T(`${hh}:${mm}:${ss}`,418,16,10,700,'#fff','left',MONO);
  const p=E(t/0.5);c.globalAlpha=p;R(300,30+(1-p)*-8,240,300,12,'rgba(30,30,35,.92)');SR(300.5,30.5,239,299,12,'rgba(255,255,255,.15)');
  T('Today',320,58,13,800,'#fff');arc(420,140,56,-Math.PI/2,Math.PI*1.5,'rgba(255,255,255,.1)',12);arc(420,140,56,-Math.PI/2,-Math.PI/2+Math.PI*2*.84*E(t/1.5),k,12);
  T(`${hh}h ${mm}m`,420,146,18,800,'#fff','center');T('of 8h shift',420,164,10,500,'#A1A1AA','center');
  [['Active',G,'5h 58m'],['Break',AMB,'0h 32m'],['Away','#71717A','0h 12m']].forEach(([a,col,v],i)=>{const y=222+i*30;C(326,y-4,5,col);T(a,338,y,11,600,'#fff');T(v,520,y,11,600,'#A1A1AA','right',MONO)});c.globalAlpha=1},
// 11 request form modal with typing
router(t,k){R(0,0,560,360,12,'#E9E9EE');for(let i=0;i<3;i++){R(20+i*180,20,170,320,8,'#fff');for(let j=0;j<4;j++)R(30+i*180,40+j*60,150,50,6,'#F4F4F5')}
  R(0,0,560,360,12,'rgba(0,0,0,.45)');const p=E(t/0.4);c.save();c.translate(280,180);c.scale(.94+.06*p,.94+.06*p);c.translate(-280,-180);c.globalAlpha=p;
  R(110,30,340,300,12,'#fff');T('New request',134,62,16,800,'#18181B');
  const f=[['Title','Refresh queue report',0.5],['Team','Operations',1.6],['Due','Friday',2.2]];
  f.forEach(([l,v,s0],i)=>{const y=82+i*58;T(l,134,y+12,10,700,'#71717A');R(134,y+18,292,30,6,'#F4F4F5');const on=t>s0&&t<s0+1.2;SR(134.5,y+18.5,291,29,6,on?k:'#E4E4E7',on?2:1);
    T(typed(v,t,s0,16),146,y+38,12,500,'#18181B')});
  const sub=t>2.9;R(134,262,292,40,8,sub?G:k);T(sub?'✓ Routed to owner':'Submit',280,287,13,700,'#fff','center');c.restore();c.globalAlpha=1},
// 12 knowledge graph with query path
graph(t,k){R(0,0,560,360,14,'#0B0D14');R(120,20,320,36,18,'#181B26');SR(120.5,20.5,319,35,18,'rgba(255,255,255,.12)');T('⌕',140,43,14,600,D.mu);
  T(typed('How do refunds work?',t,0.2,14),160,43,12,500,'#fff');if(Math.floor(t*2)%2&&t<1.8)R(160+c.measureText(typed('How do refunds work?',t,0.2,14)).width+2,32,1.5,14,0,'#fff');
  const r=rng('graph'),N=[];for(let i=0;i<16;i++)N.push([40+r()*480,90+r()*250]);const ctr=[280,215];const path=[3,7,11];
  N.forEach((q,i)=>{const hl=t>1.8&&path.includes(i)&&t>1.8+path.indexOf(i)*0.3;L(ctr[0],ctr[1],q[0],q[1],hl?k:'rgba(255,255,255,.07)',hl?2.5:1)});
  N.forEach((q,i)=>{const hl=t>1.8+path.indexOf(i)*0.3&&path.includes(i);C(q[0],q[1],hl?9:5,hl?k:'rgba(255,255,255,.35)');if(hl)T('source '+(path.indexOf(i)+1),q[0]+12,q[1]+4,10,600,'#fff')});
  C(ctr[0],ctr[1],18+3*Math.sin(t*3),al(k,.25));C(ctr[0],ctr[1],11,k)},
// 13 phone with support widget
phone(t,k){R(0,0,560,360,14,'#EEF0F6');const x=190,y=10,w=180,h=340;R(x,y,w,h,28,'#111');R(x+8,y+8,w-16,h-16,22,'#fff');R(x+65,y+14,50,12,6,'#111');
  R(x+8,y+8,w-16,62,[22,22,0,0],k);T('Halo',x+24,y+50,14,800,'#fff');T('AI agent',x+24,y+30,9,700,'rgba(255,255,255,.75)');C(x+w-32,y+46,6,'#4ADE80');
  const m=[[1,'Hi! How can I help?',0.2],[0,'Where is my payout?',0.8],[1,'It was sent today. Arrives within 24h.',1.8],[0,'Can I talk to a person?',2.5]];let yy=y+86;
  m.forEach(([bot,s,s0])=>{const p=E((t-s0)/0.3);if(p<=0)return;c.globalAlpha=p;c.font=`500 10px ${F}`;const words=s.split(' '),ls=[];let cur='';words.forEach(wd=>{const tt=cur?cur+' '+wd:wd;if(c.measureText(tt).width>110&&cur){ls.push(cur);cur=wd}else cur=tt});ls.push(cur);
    const bw=Math.max(...ls.map(q=>c.measureText(q).width))+20,bh=ls.length*14+12,bx=bot?x+16:x+w-16-bw;R(bx,yy+(1-p)*8,bw,bh,10,bot?'#F1F2F6':k);ls.forEach((q,j)=>T(q,bx+10,yy+18+j*14+(1-p)*8,10,500,bot?'#18181B':'#fff'));yy+=bh+8;c.globalAlpha=1});
  if(t>1.3&&t<1.8)for(let i=0;i<3;i++)C(x+28+i*10,yy+10,3,`rgba(0,0,0,${.2+.4*Math.abs(Math.sin(t*6-i))})`);
  if(t>2.9){const p=E((t-2.9)/0.3);c.globalAlpha=p;R(x+24,y+h-58,w-48,30,15,'#18181B');T('Connecting to an agent…',x+w/2,y+h-39,9,700,'#fff','center');c.globalAlpha=1}},
// 14 3-pane help desk with AI suggestion
desk(t,k){win(Lt,0,0,560,360,'Inbox');R(0,30,150,330,[0,0,0,12],'#FAFAFA');L(150,30,150,360,Lt.ln);
  for(let i=0;i<6;i++){const y=40+i*50;if(i===1)R(6,y,138,44,6,al(k,.12));C(24,y+22,10,['#F5A524','#7C74FF','#2DD4BF','#F472B6','#60A5FA','#A3E635'][i]);R(42,y+12,70,6,3,'#52525B');R(42,y+26,90,5,3,'#D4D4D8')}
  [[0,.75,60],[1,.6,120],[0,.5,180]].forEach(([me,w,y])=>{const bw=220*w,bx=me?370-bw-10:164;R(bx,y,bw,40,10,me?'#E4E4E7':'#F4F4F5');lines(bx+10,y+12,bw-20,2,12,'#A1A1AA','d'+y,5)});
  L(380,30,380,360,Lt.ln);T('AI suggestion',394,56,12,800,'#18181B');const p=E((t-0.4)/0.5);c.globalAlpha=p;
  R(394+(1-p)*40,70,152,190,10,al(k,.08));SR(394.5+(1-p)*40,70.5,151,189,10,al(k,.5));T('✦ Draft reply',406+(1-p)*40,92,11,700,k);
  const txt=['Thanks for reaching out!','Our plans include a free','trial and a monthly option.','Want me to send a quote?'];
  let n=Math.floor((t-0.8)*55);txt.forEach((s,i)=>{const sh=s.slice(0,Math.max(0,n));n-=s.length;T(sh,406+(1-p)*40,116+i*18,10,500,'#27272A')});
  const ins=t>2.6;R(406,222,128,28,6,ins?G:k);T(ins?'✓ Inserted':'Insert',470,240,11,700,'#fff','center');c.globalAlpha=1},
// 15 kanban with moving card
kanban(t,k){R(0,0,560,360,12,'#0F1117');T('Async board',20,32,14,800,'#fff');R(470,16,70,24,12,al(G,.2));T('SLA 96%',505,32,10,700,'#4ADE80','center');
  const cols=['Queued','In progress','Review','Done'];cols.forEach((s,i)=>{const x=16+i*134;R(x,50,126,296,8,'#171A22');T(s,x+12,72,11,700,D.mu);T(String([3,2,2,4][i]),x+114,72,11,700,D.mu,'right')});
  const card=(x,y,lab,col,hl)=>{R(x,y,110,52,6,hl?'#262B38':'#1F232E');if(hl)SR(x+.5,y+.5,109,51,6,k,1.5);R(x+10,y+12,60,6,3,'rgba(255,255,255,.5)');R(x+10,y+26,80,5,3,'rgba(255,255,255,.15)');R(x+10,y+38,32,8,3,col)};
  const r=rng('kb');[3,2,2,4].forEach((n,i)=>{for(let j=0;j<n;j++){if(i===0&&j===0)continue;card(24+i*134,84+j*62,'',[k,AMB,G,'#60A5FA'][Math.floor(r()*4)],false)}});
  const ph=(t*0.45)%1,seg=ph*3,fi=Math.floor(seg),ff=EIO((seg-fi)*1.6);const xa=24+fi*134,xb=24+Math.min(3,fi+1)*134;
  c.save();const cx=lerp(xa,xb,ff),cy=84-Math.sin(ff*Math.PI)*14;c.shadowColor='rgba(0,0,0,.6)';c.shadowBlur=20*Math.sin(ff*Math.PI);card(cx,cy,'',k,true);c.restore()},
// 16 scatter workbench
scatter(t,k){win(D,0,0,560,360,'Workbench');['Last 30 days','All teams','Chat'].forEach((s,i)=>{R(20+i*100,44,92,22,11,'rgba(255,255,255,.07)');T(s,66+i*100,59,10,600,'#C3CAD5','center')});
  L(50,330,540,330,D.ln);L(50,80,50,330,D.ln);for(let i=1;i<5;i++)L(50,330-i*50,540,330-i*50,'rgba(255,255,255,.04)');
  const r=rng('sc');for(let i=0;i<70;i++){const x=r(),y=cl(x*.7+.1+(r()-.5)*.35),p=E((t-i*0.025)/0.3);C(60+x*470,320-y*230,3.5*p+(i%11===0?2:0),i%11===0?'#F5A524':al(k,.75))}
  const p=E((t-1.9)/0.6);L(60,320-.1*230-0.35*230*0,60+470*p,320-(.1+.7*p+.0)*230+0,'#fff',2)},
// 17 semantic search, light
search(t,k){R(0,0,560,360,12,'#fff');SR(.5,.5,559,359,12,'#E4E4E7');T('Transcripts',24,40,13,800,'#18181B');
  R(24,56,512,42,21,'#fff');SR(24.5,56.5,511,41,21,t<1.6?k:'#D4D4D8',t<1.6?2:1);T('⌕',44,83,15,600,'#71717A');
  const q='customers asking about plan upgrades';const tq=typed(q,t,0.1,26);T(tq,66,82,13,500,'#18181B');
  if(t>1.5){T('312 matches · 0.4s',24,124,10,600,'#71717A');for(let i=0;i<4;i++){const p=E((t-1.6-i*0.15)/0.35);c.globalAlpha=p;const y=138+i*54;
    T('Conversation #'+(1000+i*137),24,y+14,11,700,k);R(24,y+24,480,6,3,'#E4E4E7');R(24,y+36,380,6,3,'#E4E4E7');
    R(60+i*40,y+22,90,10,2,'rgba(250,204,21,.55)');R(220-i*20,y+34,70,10,2,'rgba(250,204,21,.55)');T(Math.round(98-i*6)+'%',536,y+14,10,700,G,'right');c.globalAlpha=1}}},
// 18 reviews
reviews(t,k){R(0,0,560,360,14,'#0D1117');T('Review radar',24,40,15,800,'#fff');
  const s=[.62,.21,.17];let x=24;s.forEach((v,i)=>{const w=512*v*E(t/1);R(x,58,w-2,14,i===0?[7,0,0,7]:i===2?[0,7,7,0]:0,[G,'#71717A',RED][i]);x+=w});
  ['Positive','Neutral','Negative'].forEach((l,i)=>{C(30+i*90,90,4,[G,'#71717A',RED][i]);T(l,40+i*90,94,10,600,D.mu)});
  for(let i=0;i<4;i++){const cx=24+(i%2)*262,cy=110+Math.floor(i/2)*122,p=E((t-0.3-i*0.2)/0.4);c.globalAlpha=p;R(cx,cy+(1-p)*12,250,112,10,'#161B22');
    const st=[5,4,2,5][i];for(let j=0;j<5;j++){const on=j<st&&t>0.6+i*0.2+j*0.08;T('★',cx+16+j*18,cy+30,16,700,on?'#FACC15':'#30363D')}
    R(cx+16,cy+48,200,6,3,'rgba(255,255,255,.25)');R(cx+16,cy+60,160,6,3,'rgba(255,255,255,.15)');R(cx+16,cy+80,64,18,4,al(st>3?G:RED,.2));T(st>3?'Praise':'Issue',cx+48,cy+93,9,700,st>3?'#4ADE80':'#F87171','center');
    if(t>1.8&&i===2){R(cx+90,cy+80,90,18,4,al(k,.25));T('✦ AI summary',cx+135,cy+93,9,700,'#fff','center')}c.globalAlpha=1}},
// 19 executive, light editorial
exec(t,k){R(0,0,560,360,12,'#FAFAF9');SR(.5,.5,559,359,12,'#E7E5E4');T('Leadership summary',28,44,18,800,'#1C1917');T('Quarter to date',28,64,11,500,'#78716C');
  [['Cost per contact','-18','%'],['Self-serve rate','+12','pts'],['Quality','91','%']].forEach(([l,v,u],i)=>{const x=28+i*172,p=E((t-0.2-i*0.15)/1);
    R(x,84,160,120,10,'#fff');SR(x+.5,84.5,159,119,10,'#E7E5E4');T(l,x+14,108,11,600,'#78716C');const n=parseInt(v);
    T((v[0]==='+'?'+':v[0]==='-'?'-':'')+Math.round(Math.abs(n)*p)+u,x+14,148,28,800,'#1C1917');
    c.beginPath();const r=rng('ex'+i);let yv=.5;for(let j=0;j<12;j++){yv=cl(yv+(r()-.4)*.25);const xx=x+14+j*12,yy=190-yv*24;j?c.lineTo(xx,yy):c.moveTo(xx,yy)}c.strokeStyle=i===0?G:k;c.lineWidth=2;c.stroke()});
  T('By region',28,236,12,700,'#1C1917');['North','South','East','West'].forEach((s,i)=>{const y=250+i*24,v=[.82,.64,.55,.71][i];T(s,28,y+12,11,500,'#57534E');R(90,y+2,420,14,3,'#F5F5F4');R(90,y+2,420*v*E((t-0.6)/1),14,3,i===0?k:'#A8A29E')})},
// 20 week roster
roster(t,k){win(Lt,0,0,560,360,'Roster · Week 2');const days=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],x0=70,cw=(540-x0)/7;
  days.forEach((d,i)=>{T(d,x0+i*cw+cw/2,52,10,700,i===2?k:Lt.mu,'center');L(x0+i*cw,60,x0+i*cw,350,Lt.ln)});
  for(let h=0;h<6;h++)T(String(6+h*3).padStart(2,'0')+':00',20,76+h*48,9,600,Lt.mu);
  const r=rng('ro'),pal=[k,'#2DD4BF','#F5A524','#F472B6'];for(let d=0;d<7;d++)for(let s=0;s<2;s++){const st=r()*2+s*3,len=1.4+r(),p=E((t-0.2-(d*2+s)*0.06)/0.4),col=pal[Math.floor(r()*4)];
    if(d>=5&&s)continue;c.globalAlpha=p;R(x0+d*cw+4,70+st*48-(1-p)*10,cw-8,len*48-4,6,al(col,.18));R(x0+d*cw+4,70+st*48-(1-p)*10,3,len*48-4,2,col);R(x0+d*cw+12,82+st*48-(1-p)*10,cw-30,5,3,col);c.globalAlpha=1}
  const ny=70+((t*0.3)%1)*270;L(x0+2*cw,ny,x0+3*cw,ny,RED,2);C(x0+2*cw,ny,4,RED)},
// 21 exam with chat + grading
exam(t,k){R(0,0,560,360,12,'#111318');R(0,0,560,46,[12,12,0,0],'#181B22');T('Skill check',20,29,13,800,'#fff');
  for(let i=0;i<8;i++)C(220+i*16,24,5,i<Math.min(8,2+Math.floor(t*1.6))?k:'#2A2F3A');const left=Math.max(0,900-Math.floor(t*9));
  R(472,14,70,22,11,left<880?al(RED,.2):'#22262F');T(`${Math.floor(left/60)}:${String(left%60).padStart(2,'0')}`,507,29,11,700,'#F87171','center',MONO);
  [[1,.7,0.2],[0,.6,0.8],[1,.5,1.4],[0,.65,2]].forEach(([ai,w,s0],i)=>{const p=E((t-s0)/0.3);if(p<=0)return;c.globalAlpha=p;const bw=280*w,bx=ai?20:320-bw,y=62+i*58;
    R(bx,y,bw,44,10,ai?'#22262F':k);lines(bx+12,y+12,bw-24,2,14,ai?'rgba(255,255,255,.3)':'rgba(255,255,255,.55)','e'+i,5);c.globalAlpha=1});
  L(336,46,336,360,'rgba(255,255,255,.08)');T('Rubric',352,74,12,800,'#fff');['Empathy','Accuracy','Policy','Clarity'].forEach((s,i)=>{const on=t>1.2+i*0.35,y=94+i*36;
    R(352,y,188,28,6,'#1A1D24');T(s,364,y+18,11,600,'#C3CAD5');T(on?(i===2?'✗':'✓'):'…',528,y+19,13,800,on?(i===2?'#F87171':'#4ADE80'):'#555','right')});
  const g=E((t-2.7)/0.5);c.globalAlpha=g;R(352,250,188,76,10,al(k,.2));T('Score',366,274,10,600,'#C3CAD5');T(Math.round(82*g)+' / 100',366,306,22,800,'#fff');c.globalAlpha=1},
// 22 hiring funnel
funnel(t,k){R(0,0,560,360,14,'#0E0F14');T('Hiring pipeline',24,40,15,800,'#fff');const st=['Applied','Assessed','Interview','Offer'],ws=[470,340,220,120];
  st.forEach((s,i)=>{const y=70+i*68,w=ws[i]*E((t-i*0.15)/0.6),x=280-w/2;R(x,y,w,52,8,al(k,.15+i*0.2));T(s,40,y+31,11,700,D.mu);T(String([240,96,30,8][i]),520,y+31,14,800,'#fff','right')});
  for(let i=0;i<14;i++){const ph=((t*0.35+i/14)%1),lvl=ph*4,li=Math.floor(lvl);if(li>3)continue;const y=70+lvl*68+26-24*0,xr=ws[Math.min(3,li)]/2-14,x=280+Math.sin(i*2.3)*xr;C(x,Math.min(y,70+3*68+40),4,'#fff')}},
// 23 slide / business case, paper
slide(t,k){R(0,0,560,360,10,'#FFFFFF');SR(.5,.5,559,359,10,'#E4E4E7');R(0,0,10,360,[10,0,0,10],k);
  T('Business case',36,52,11,700,k);T('One customer platform',36,84,24,800,'#18181B');T('Why it pays back, and when',36,106,13,500,'#71717A');
  const ms=['Discover','Evaluate','Pilot','Rollout','Scale'];L(60,200,520,200,'#E4E4E7',3);L(60,200,60+460*E((t-0.4)/2.2),200,k,3);
  ms.forEach((s,i)=>{const x=60+i*115,on=t>0.4+i*0.5;C(x,200,on?10:7,on?k:'#E4E4E7');if(on)C(x,200,4,'#fff');T(s,x,232,11,700,on?'#18181B':'#A1A1AA','center');T('Q'+(i+1),x,180,10,600,'#A1A1AA','center')});
  [['Saves','time per case'],['Unifies','customer view'],['Cuts','tool sprawl']].forEach(([a,b],i)=>{const p=E((t-1-i*0.2)/0.4);c.globalAlpha=p;R(36+i*166,268,154,64,8,'#F4F4F5');T(a,50+i*166,294,14,800,'#18181B');T(b,50+i*166,314,11,500,'#71717A');c.globalAlpha=1})},
// 24 text editor polish
polish(t,k){win(Lt,0,0,560,360,'Inkwell');R(20,44,520,236,8,'#fff');SR(20.5,44.5,519,235,8,'#E4E4E7');
  const rough=['hi, so ur issue is we checked it','and its fixed now i think, pls','try again and lmk if not working'];
  const clean=['Hi there, thanks for your patience.','We have resolved the issue on our side.','Please try again and let us know how it goes.'];
  const m=EIO((t-1.5)/0.9);rough.forEach((s,i)=>{const y=82+i*30;c.globalAlpha=1-m;T(s,40,y,14,500,'#52525B');
    c.beginPath();for(let x=40;x<40+c.measureText(s).width;x+=4)c.lineTo(x,y+5+(x%8?2:0));c.strokeStyle='rgba(220,38,38,.7)';c.lineWidth=1;c.stroke();
    c.globalAlpha=m;T(clean[i],40+(1-m)*10,y,14,500,'#18181B');c.globalAlpha=1});
  if(m>=1){R(36,180,150,24,12,al(G,.12));T('✓ Tone: friendly',111,196,10,700,G,'center')}
  const pr=t>1&&t<1.6?1+0.06*Math.sin((t-1)*Math.PI/0.6):1;c.save();c.translate(452,312);c.scale(pr,pr);R(-72,-20,144,40,20,k);T('✦ Inkwell',0,5,13,700,'#fff','center');c.restore();
  R(20,296,120,32,8,'#F4F4F5');T('Tone: Friendly ▾',80,316,10,600,'#52525B','center')}
};
const MAP={p01:'audit',p02:'signal',p03:'lens',p04:'mirror',p05:'pulse',p06:'ledger',p07:'timeline',p08:'relay',p09:'qc',p10:'clock',p11:'router',p12:'graph',
  p13:'phone',p14:'desk',p15:'kanban',p16:'scatter',p17:'search',p18:'reviews',p19:'exec',p20:'roster',p21:'exam',p22:'funnel',p23:'slide',p24:'polish',athena:'athub'};
// t: seconds since the mock appeared. loop: replay every `loop` seconds (cards); 0 = play once (video)
window.drawMock=function(ctx,id,X,Y,W,H,t,color,loop){c=ctx;const s=Math.min(W/560,H/360),ox=X+(W-560*s)/2,oy=Y+(H-360*s)/2;
  const tt=loop?(t%loop):t;ctx.save();ctx.translate(ox,oy);ctx.scale(s,s);ctx.beginPath();ctx.roundRect(0,0,560,360,12);ctx.clip();
  try{M[MAP[id]](tt,color)}catch(e){console.error(id,e)}ctx.restore()};
})();
