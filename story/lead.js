/* Story: "How does lead get into a kid's bones?"  Absorption, transport, storage in bone and the developing brain, told as
   one story from the Iowa lead azide detonation (Nov 25, 2026). Written Nov 29, 2026.
   Sister pages: Raider ChemLab "Can you blow up lead?" (where the lead goes) and Raider BiochemLab "Why does lead jam an
   enzyme?" (what lead does to one protein).
   True to the real thing (ATSDR Toxicological Profile for Lead and Case Studies in Environmental Medicine; CDC):
   children absorb about 40-50% of swallowed water-soluble lead, adults about 3-10%; an empty stomach and low calcium or iron
   raise absorption, and calcium taken with the lead lowers it. Absorption is mostly in the duodenum. Lead is a 2+ ion like
   calcium and close in size (ionic radius, 6-coordinate: Ca²⁺ 100 pm, Pb²⁺ 119 pm, Shannon 1976), so calcium's carriers
   and channels take it in. About 73% of the lead in a child's body and 94% in an adult's is in bone; its half-life is about
   30 days in blood and decades in bone (about 27 years). Lead blocks calcium channels at nerve endings, so less
   neurotransmitter is released. CDC: no safe blood lead level in children; reference value 3.5 µg/dL (2021). U.S. children
   1-5: geometric mean blood lead 15.2 µg/dL in 1976-80, 0.83 in 2011-16 (Egan et al., EHP 2021, NHANES), as lead left
   gasoline (down 99.8% from 1976 to 1990, CDC MMWR). Clair Patterson (Caltech) found the lead while dating the Earth.
   Simplified: one dot stands for a great many ions; doors are drawn as simple gates, not real protein shapes; rates in the
   absorption race are set to land near the ATSDR percentages, so they are a model. */
(function(){
'use strict';
const {clamp,lerp,ease,rr,txt,pill,arrow}=Story.h;
const W=1200,H=600;
const C={ink:'#26262b',soft:'#62626a',rj:'#C11430',pb:'#59616b',ca:'#e8e2cf',caBd:'#9a8f6a',gut:'#e9a8a0',gutD:'#c46f69',blood:'#b3262f',bone:'#efe6cf',boneD:'#cbbd98',skin:'#e7b896'};
const bg=(ctx,c)=>{ctx.fillStyle=c||'#f4f6f8';ctx.fillRect(0,0,W,H);};
function ion(ctx,x,y,kind,s,a){s=s||1;ctx.save();ctx.globalAlpha=a==null?1:a;const pb=kind==='pb',r=(pb?11.9:10)*s;const g=ctx.createRadialGradient(x-r*.3,y-r*.35,1,x,y,r);
  g.addColorStop(0,pb?'#c9ced4':'#fffaf0');g.addColorStop(1,pb?C.pb:'#cfc39a');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();ctx.strokeStyle=pb?'#2f353b':C.caBd;ctx.lineWidth=1.2;ctx.stroke();
  if(s>=.9)txt(ctx,pb?'Pb':'Ca',x,y+4,{s:9*s,w:800,c:pb?'#fff':'#5e5332',a:'center'});ctx.restore();}

/* ---------- step 1/2: the playground and the hand ---------- */
function kid(ctx,x,y,s,handUp){ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  ctx.fillStyle='#4f7fc0';rr(ctx,-22,-10,44,52,14);ctx.fill();               // shirt
  ctx.fillStyle='#3b4a63';rr(ctx,-20,38,18,34,6);ctx.fill();rr(ctx,2,38,18,34,6);ctx.fill();
  ctx.fillStyle='#6b4630';ctx.beginPath();ctx.arc(-24,-30,9,0,7);ctx.arc(24,-30,9,0,7);ctx.fill();ctx.fillStyle=C.skin;ctx.beginPath();ctx.arc(0,-32,22,0,7);ctx.fill();ctx.fillStyle='#6b4630';ctx.beginPath();ctx.arc(0,-40,22,Math.PI,0);ctx.fill();ctx.fillStyle='#e2557a';ctx.beginPath();ctx.arc(-24,-38,4,0,7);ctx.arc(24,-38,4,0,7);ctx.fill();
  ctx.fillStyle='#2b2b2b';ctx.beginPath();ctx.arc(-7,-32,2.4,0,7);ctx.arc(7,-32,2.4,0,7);ctx.fill();
  const hu=handUp||0;ctx.strokeStyle=C.skin;ctx.lineWidth=9;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(18,0);ctx.lineTo(lerp(34,12,hu),lerp(26,-20,hu));ctx.stroke();
  ctx.beginPath();ctx.moveTo(-18,0);ctx.lineTo(-30,28);ctx.stroke();ctx.lineCap='butt';ctx.restore();}
function adult(ctx,x,y,s){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle='#6a6f78';rr(ctx,-26,-30,52,80,14);ctx.fill();ctx.fillStyle='#2f3542';rr(ctx,-22,48,20,60,6);ctx.fill();rr(ctx,2,48,20,60,6);ctx.fill();
  ctx.fillStyle='#d9a983';ctx.beginPath();ctx.arc(0,-52,22,0,7);ctx.fill();ctx.fillStyle='#3a2a20';ctx.beginPath();ctx.arc(0,-60,22,Math.PI,0);ctx.fill();ctx.restore();}
function playground(ctx,w,h){const sk=ctx.createLinearGradient(0,0,0,h*.6);sk.addColorStop(0,'#b9d4ea');sk.addColorStop(1,'#eef4f8');ctx.fillStyle=sk;ctx.fillRect(0,0,w,h);
  ctx.fillStyle='#86a95c';ctx.fillRect(0,h*.62,w,h*.38);
  ctx.strokeStyle='#c43c2c';ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(w*.18,h*.84);ctx.lineTo(w*.18,h*.4);ctx.moveTo(w*.24,h*.84);ctx.lineTo(w*.24,h*.4);ctx.stroke();
  ctx.fillStyle='#e7b22b';ctx.beginPath();ctx.moveTo(w*.24,h*.4);ctx.lineTo(w*.42,h*.8);ctx.lineTo(w*.42,h*.83);ctx.lineTo(w*.235,h*.43);ctx.closePath();ctx.fill();
  ctx.fillStyle='rgba(70,72,78,.75)';for(let i=0;i<40;i++){const u=(i*.618)%1;ctx.beginPath();ctx.arc(lerp(w*.24,w*.42,u)+((i*7)%9-4),lerp(h*.4,h*.8,u)-3,1.8,0,7);ctx.fill();}}

/* ---------- step 3: the gut wall and its calcium doors ---------- */
const DOORS=[150,290,430,570,710],WALL=330;
function newGut(age,meal){return {age,meal,ions:[],t:0,inPb:0,inCa:0,pbSent:0,spawn:0};}
/* Chance that a lead ion reaching a door goes through. Tuned so a toddler on an empty stomach lands near 50%, an adult with
   a meal near 5% (ATSDR ranges). Calcium in the meal competes for the doors. */
function pPass(G){let p=G.age==='kid'?.5:.08;if(G.meal==='milk')p*=.5;return p;}
function gutTick(G,dt){G.t+=dt;G.spawn-=dt;
  if(G.spawn<=0&&G.pbSent<40){G.spawn=.28;G.pbSent++;G.ions.push({k:'pb',x:80+Math.random()*700,y:70+Math.random()*60,st:'swim',tx:DOORS[Math.floor(Math.random()*5)]});
    const nCa=G.meal==='milk'?2:G.meal==='food'?1:0;for(let i=0;i<nCa;i++)G.ions.push({k:'ca',x:80+Math.random()*700,y:60+Math.random()*80,st:'swim',tx:DOORS[Math.floor(Math.random()*5)]});}
  G.ions.forEach(o=>{if(o.st==='swim'){o.x+=(o.tx-o.x)*dt*1.6;o.y+=((WALL-24)-o.y)*dt*1.1;if(Math.abs(o.y-(WALL-24))<5&&Math.abs(o.x-o.tx)<6){
      const pass=o.k==='ca'?.8:pPass(G);if(Math.random()<pass){o.st='in';if(o.k==='pb')G.inPb++;else G.inCa++;}else{o.st='out';}}}
    else if(o.st==='in'){o.y+=dt*120;o.x+=Math.sin(o.y*.05)*dt*20;if(o.y>540)o.st='gone';}
    else if(o.st==='out'){o.x+=dt*160;o.y-=dt*20;if(o.x>880)o.st='gone';}});
  G.ions=G.ions.filter(o=>o.st!=='gone');}
function drawGut(ctx,S){const G=S.gut;
  const lu=ctx.createLinearGradient(0,0,0,WALL);lu.addColorStop(0,'#f6e6c9');lu.addColorStop(1,'#ecd2a8');ctx.fillStyle=lu;ctx.fillRect(0,0,880,WALL-10);
  txt(ctx,'inside the gut (what was swallowed)',20,30,{s:15,w:700,c:'#7a5a2a'});
  // the wall: a row of cells with villi bumps
  ctx.fillStyle=C.gut;ctx.fillRect(0,WALL-10,880,70);ctx.fillStyle=C.gutD;for(let x=0;x<880;x+=70){rr(ctx,x+4,WALL-6,62,62,8);ctx.fill();ctx.fillStyle=C.gut;rr(ctx,x+8,WALL-2,54,54,6);ctx.fill();ctx.fillStyle=C.gutD;}
  // the calcium doors
  DOORS.forEach(x=>{ctx.fillStyle='#7a3b6a';rr(ctx,x-12,WALL-16,24,80,6);ctx.fill();ctx.fillStyle='#f6e6c9';rr(ctx,x-6,WALL-12,12,72,4);ctx.fill();});
  pill(ctx,'calcium door',DOORS[2],WALL-30,{s:12,bg:'#fff',bd:'#7a3b6a',c:'#7a3b6a'});
  // blood below
  const bl=ctx.createLinearGradient(0,WALL+60,0,H);bl.addColorStop(0,'#c94a4a');bl.addColorStop(1,'#8e1f26');ctx.fillStyle=bl;ctx.fillRect(0,WALL+60,880,H-WALL-60);
  for(let i=0;i<18;i++){const x=(i*53+S.t*40)%900-10,y=WALL+90+((i*37)%170);ctx.fillStyle='rgba(220,90,90,.9)';ctx.beginPath();ctx.ellipse(x,y,14,8,0,0,7);ctx.fill();ctx.fillStyle='rgba(160,40,40,.6)';ctx.beginPath();ctx.ellipse(x,y,6,3,0,0,7);ctx.fill();}
  txt(ctx,'blood',20,H-20,{s:15,w:700,c:'#fff'});
  G.ions.forEach(o=>ion(ctx,o.x,o.y,o.k,1.1));
  const pct=G.pbSent?Math.round(100*G.inPb/Math.max(1,G.ions.filter(o=>o.k==='pb'&&o.st==='swim').length*0+G.pbSent)):0;
  return pct;}

/* ---------- step 4: into the bone ---------- */
function newBone(){return {yrs:0,t:0,dots:[...Array(60)].map((_,i)=>({x:120+Math.random()*640,y:430+Math.random()*120,inBone:false,a:Math.random()*6.28}))};}
function boneTick(B,dt,yrs){B.t+=dt;const frac=yrs<=0?0:Math.min(.95,.73+.2*(yrs/30));   // share in bone; kids ~73%, toward ~94% with time
  const target=Math.round(B.dots.length*Math.min(1,.15+yrs*.6)*frac/.95);
  let n=B.dots.filter(d=>d.inBone).length;B.dots.forEach(d=>{if(!d.inBone&&n<target){d.inBone=true;d.bx=170+Math.random()*540;d.by=150+Math.random()*130;n++;}});
  B.dots.forEach(d=>{if(d.inBone){d.x+=(d.bx-d.x)*dt*2;d.y+=(d.by-d.y)*dt*2;}else{d.a+=dt;d.x+=Math.cos(d.a)*dt*30;d.y=clamp(d.y+Math.sin(d.a*1.3)*dt*20,420,560);if(d.x>780)d.x=120;}});}
function drawBone(ctx,S){const B=S.bn,yrs=S.v.yrs;
  // a long bone, cut lengthwise: hard outer layer, spongy inside
  ctx.fillStyle='#f3efe6';ctx.fillRect(0,0,880,400);
  ctx.fillStyle=C.boneD;ctx.beginPath();ctx.ellipse(130,215,90,120,0,0,7);ctx.ellipse(750,215,90,120,0,0,7);ctx.fill();ctx.fillRect(130,130,620,170);
  ctx.fillStyle=C.bone;ctx.beginPath();ctx.ellipse(130,215,74,104,0,0,7);ctx.ellipse(750,215,74,104,0,0,7);ctx.fill();ctx.fillRect(130,146,620,138);
  ctx.strokeStyle='rgba(170,150,110,.6)';ctx.lineWidth=2;for(let i=0;i<70;i++){const x=70+((i*97)%740),y=130+((i*53)%170);ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+14*Math.cos(i),y+14*Math.sin(i));ctx.stroke();}
  txt(ctx,'bone mineral: calcium phosphate crystals',440,118,{s:15,w:700,c:'#6e5f3c',a:'center'});
  // calcium in the crystal, with lead swapped in
  for(let i=0;i<48;i++){const x=200+(i%12)*42,y=170+Math.floor(i/12)*30;ion(ctx,x,y,'ca',.75,.55);}
  // blood vessel below
  const bl=ctx.createLinearGradient(0,410,0,H);bl.addColorStop(0,'#c94a4a');bl.addColorStop(1,'#8e1f26');ctx.fillStyle=bl;rr(ctx,40,410,800,170,30);ctx.fill();txt(ctx,'blood',60,440,{s:15,w:700,c:'#fff'});
  B.dots.forEach(d=>ion(ctx,d.x,d.y,'pb',.75));
  const inB=B.dots.filter(d=>d.inBone).length,inBl=B.dots.length-inB;return {inB,inBl};}

/* ---------- step 5: the synapse ---------- */
function newSyn(){return {t:0,fires:0,vesOut:[],lead:false,leadT:0,released:[0,0]};}
function fire(Y){Y.fires++;Y.t=0;const nCa=Y.lead?3:9;Y.ca=[...Array(nCa)].map((_,i)=>({x:300+i*30+Math.random()*10,y:150,vy:60+Math.random()*30}));
  const nV=Y.lead?2:6;Y.vesOut=[...Array(nV)].map((_,i)=>({x:330+i*40,y:250,u:0}));Y.released[Y.lead?1:0]=nV*12;}
function synTick(Y,dt){Y.t+=dt;(Y.ca||[]).forEach(c=>{c.y=Math.min(260,c.y+c.vy*dt);});Y.vesOut.forEach(v=>{v.u=Math.min(1,v.u+dt*.8);});}
function drawSyn(ctx,S){const Y=S.sy;bg(ctx,'#eef2f6');
  // the sending neuron's ending
  ctx.fillStyle='#e8c7a8';ctx.beginPath();ctx.moveTo(180,0);ctx.lineTo(700,0);ctx.lineTo(700,200);ctx.bezierCurveTo(700,300,180,300,180,200);ctx.closePath();ctx.fill();
  ctx.strokeStyle='#b58e6b';ctx.lineWidth=3;ctx.stroke();txt(ctx,'end of a nerve cell',440,40,{s:16,w:700,c:'#6b4a2d',a:'center'});
  // calcium channels in its membrane
  [300,440,580].forEach(x=>{ctx.fillStyle='#7a3b6a';rr(ctx,x-12,96,24,60,6);ctx.fill();ctx.fillStyle='#e8c7a8';rr(ctx,x-5,100,10,52,4);ctx.fill();if(Y.lead){ion(ctx,x,126,'pb',1.1);}});
  pill(ctx,'calcium channel',580,84,{s:12,bg:'#fff',bd:'#7a3b6a',c:'#7a3b6a'});
  // the gap and the next cell
  ctx.fillStyle='#d9c3e8';ctx.beginPath();ctx.moveTo(180,H);ctx.lineTo(180,420);ctx.bezierCurveTo(180,380,700,380,700,420);ctx.lineTo(700,H);ctx.closePath();ctx.fill();ctx.strokeStyle='#9d7fb8';ctx.stroke();
  txt(ctx,'next nerve cell',440,560,{s:16,w:700,c:'#5e3f7a',a:'center'});
  // receptors
  for(let i=0;i<8;i++){const x=240+i*60;ctx.fillStyle='#5e3f7a';rr(ctx,x-8,388,16,18,4);ctx.fill();}
  // resting vesicles
  for(let i=0;i<9;i++){const x=260+(i%5)*90,y=200+Math.floor(i/5)*30;ctx.fillStyle='rgba(255,255,255,.75)';ctx.beginPath();ctx.arc(x,y,13,0,7);ctx.fill();ctx.strokeStyle='#b58e6b';ctx.stroke();for(let k=0;k<4;k++){ctx.fillStyle='#2f9e6a';ctx.beginPath();ctx.arc(x-5+k*3,y-2+(k%2)*4,2.2,0,7);ctx.fill();}}
  // a signal arrives: calcium rushes in, vesicles empty into the gap
  (Y.ca||[]).forEach(c=>ion(ctx,c.x,c.y,'ca',.9));
  Y.vesOut.forEach(v=>{const y=lerp(250,300,v.u);ctx.fillStyle='rgba(255,255,255,.8)';ctx.beginPath();ctx.arc(v.x,y,13*(1-v.u*.6),0,7);ctx.fill();
    for(let k=0;k<12;k++){const a=k*.52,r=v.u*60;ctx.fillStyle='#2f9e6a';ctx.beginPath();ctx.arc(v.x+Math.cos(a)*r*.6,y+Math.abs(Math.sin(a))*r+10*v.u,2.6,0,7);ctx.fill();}});
  if(Y.fires&&Y.t<1){ctx.save();ctx.globalAlpha=1-Y.t;ctx.strokeStyle='#f2b705';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(440,0);ctx.lineTo(420,40);ctx.lineTo(460,60);ctx.lineTo(440,100);ctx.stroke();ctx.restore();}}

/* ---------- step 6: the success story ---------- */
/* NHANES geometric mean blood lead, U.S. children 1-5 (µg/dL), and lead in U.S. gasoline as a share of 1976 */
const BLL=[[1978,15.2],[1990,3.6],[1993,2.7],[2000,2.2],[2004,1.8],[2008,1.4],[2012,1.0],[2014,.83]];
const GAS=[[1970,1.15],[1976,1],[1980,.6],[1984,.4],[1986,.07],[1990,.002],[2014,0]];
const interp=(T,y)=>{if(y<=T[0][0])return T[0][1];for(let i=1;i<T.length;i++)if(y<=T[i][0]){const u=(y-T[i-1][0])/(T[i][0]-T[i-1][0]);return lerp(T[i-1][1],T[i][1],u);}return T[T.length-1][1];};
function drawYears(ctx,S){const y=S.v.year;bg(ctx,'#f4f6f8');
  // a 1970s gas pump vs a modern one
  const L=40,B=470;ctx.fillStyle='#fff';rr(ctx,20,20,840,520,14);ctx.fill();ctx.strokeStyle='#d5d9de';ctx.stroke();
  txt(ctx,String(y),440,80,{s:54,w:800,c:C.ink,a:'center'});
  // gasoline lead bar
  const g=interp(GAS,y);ctx.fillStyle='#e7e9ec';rr(ctx,110,140,120,300,10);ctx.fill();ctx.fillStyle='#6f7781';rr(ctx,110,140+300*(1-Math.min(1,g/1.15)),120,300*Math.min(1,g/1.15),10);ctx.fill();
  txt(ctx,'lead in gasoline',170,470,{s:15,w:700,c:C.ink,a:'center'});txt(ctx,Math.round(g*100)+'% of 1976',170,494,{s:14,c:C.soft,a:'center'});
  // children's blood lead
  const b=interp(BLL,y);ctx.fillStyle='#e7e9ec';rr(ctx,330,140,120,300,10);ctx.fill();ctx.fillStyle=C.blood;rr(ctx,330,140+300*(1-b/16),120,300*b/16,10);ctx.fill();
  ctx.setLineDash([6,4]);ctx.strokeStyle='#26262b';ctx.beginPath();ctx.moveTo(320,140+300*(1-3.5/16));ctx.lineTo(470,140+300*(1-3.5/16));ctx.stroke();ctx.setLineDash([]);
  txt(ctx,'3.5 = CDC reference',474,140+300*(1-3.5/16)+5,{s:12,c:C.soft});
  txt(ctx,'a young child’s blood lead',390,470,{s:15,w:700,c:C.ink,a:'center'});txt(ctx,(y<1976?'before testing began':b.toFixed(1)+' µg/dL (average)'),390,494,{s:14,c:C.soft,a:'center'});
  // a child, with a glow that fades as lead falls
  kid(ctx,680,290,1.9,0);ctx.save();ctx.globalAlpha=clamp(b/16,0,1)*.6;ctx.fillStyle='#59616b';ctx.beginPath();ctx.arc(680,229,46,0,7);ctx.fill();ctx.restore();
  txt(ctx,'lead in the body: '+(b>10?'high':b>3.5?'falling':'much lower'),680,470,{s:15,w:700,c:C.ink,a:'center'});
  Who.panel(ctx,'Clair Patterson',[['🌍','set out to date the Earth'],['🧪','found lead everywhere'],['🚗','traced it to gasoline'],['📢','spoke up for years'],['⛽','leaded gas phased out'],['👶','kids’ lead down 94%']],['Sources: Caltech; CDC MMWR;','Egan et al., EHP 2021 (NHANES).']);}

/* ---------- tell-it pictures ---------- */
const fr=fn=>ctx=>{ctx.save();ctx.beginPath();ctx.rect(0,0,300,193.3);ctx.clip();ctx.fillStyle='#f4f6f8';ctx.fillRect(0,0,300,194);fn(ctx);ctx.restore();};
const FRAMES=[
 {label:'Lead dust settles on things little kids touch',draw:fr(ctx=>playground(ctx,300,194))},
 {label:'Hands go to mouths, and the dust is swallowed',draw:fr(ctx=>{ctx.fillStyle='#86a95c';ctx.fillRect(0,130,300,64);kid(ctx,150,110,1.5,1);})},
 {label:'Lead slips through the gut’s calcium doors into the blood',draw:fr(ctx=>{ctx.fillStyle='#f6e6c9';ctx.fillRect(0,0,300,90);ctx.fillStyle=C.gut;ctx.fillRect(0,90,300,40);ctx.fillStyle='#b3262f';ctx.fillRect(0,130,300,64);ctx.fillStyle='#7a3b6a';rr(ctx,140,84,20,52,5);ctx.fill();ion(ctx,150,60,'pb',1.4);ion(ctx,150,160,'pb',1.4);})},
 {label:'Most of it is stored in bone, in calcium’s place',draw:fr(ctx=>{ctx.fillStyle=C.boneD;rr(ctx,20,50,260,90,40);ctx.fill();ctx.fillStyle=C.bone;rr(ctx,30,60,240,70,32);ctx.fill();for(let i=0;i<8;i++)ion(ctx,60+i*26,95,i%3?'ca':'pb',1);})},
 {label:'In the brain, lead blocks calcium channels and weakens signals',draw:fr(ctx=>{ctx.fillStyle='#e8c7a8';rr(ctx,40,10,220,100,30);ctx.fill();ctx.fillStyle='#d9c3e8';rr(ctx,40,140,220,60,20);ctx.fill();ctx.fillStyle='#7a3b6a';rr(ctx,138,60,24,44,6);ctx.fill();ion(ctx,150,82,'pb',1.4);})},
 {label:'Taking lead out of gasoline cut kids’ blood lead by 94%',draw:fr(ctx=>{ctx.fillStyle='#e7e9ec';rr(ctx,60,30,60,140,6);ctx.fill();rr(ctx,180,30,60,140,6);ctx.fill();ctx.fillStyle=C.blood;rr(ctx,60,40,60,130,6);ctx.fill();rr(ctx,180,163,60,7,3);ctx.fill();txt(ctx,'1978',90,188,{s:13,w:700,a:'center'});txt(ctx,'2014',210,188,{s:13,w:700,a:'center'});})}];

/* ---------- chapters ---------- */
const PICK=['The dad: his body is bigger','About the same: they swallowed the same amount','The toddler, many times more','Neither: swallowed lead just passes through'];
Story.start({
  id:'lead',title:'How does lead get into a kid’s bones?',W,H,labHref:'../index.html#skeleton',
  about:'<p><b>What is real.</b> Children absorb about 40–50% of swallowed water-soluble lead, adults about 3–10% (ATSDR); food, calcium and iron in the meal lower it, and an empty stomach raises it. Pb²⁺ and Ca²⁺ have the same charge and similar size (ionic radius about 119 pm and 100 pm), so calcium’s carriers and channels take lead in. About 73% of the lead in a child’s body and 94% in an adult’s is in bone, where it stays for decades; in blood it lasts about a month. CDC: no safe blood lead level in children has been found. Blood lead figures are NHANES geometric means for U.S. children 1–5.</p><p><b>What is simplified.</b> One dot stands for a great many ions. The doors and channels are simple gates, not real protein shapes. The absorption race is a model tuned to land near the ATSDR percentages; real absorption depends on the form of lead and the child. The gasoline curve is approximate, shown as a share of 1976.</p>',
  tell:{frames:FRAMES,terms:['swallow|mouth','calcium','absorb|absorbed','blood','bone','brain|nerve|neuron','child|kid|toddler'],
    nudge:'For each picture ask: what had to happen just before this could happen?',
    done:'<b>That is the story.</b> Now tell it in your own words.',
    prompt:'Why is lead dust more dangerous for a toddler than for her dad? Tell the story from the playground to the brain. Use “because” and “so”.',placeholder:'The dust lands on the slide… the toddler… because… so…'},
  chapters:[
  {rail:'The question',title:'Same dust, two people',
   predict:{key:'who',q:'A toddler and her dad both swallow the same tiny amount of lead dust from the backyard. Whose blood takes in more of it?',opts:PICK,right:2,after:'<b>Locked in.</b> Step 3 shows you.'},
   text:'<p class="why">This is the question behind the Iowa news: after the Army blew up nearly 5 tons of lead azide, officials told families to wet-clean what kids touch. Why kids?</p>',
   alt:'Think about what a 2-year-old does all day on a playground, and what is still growing inside a 2-year-old.',
   draw(ctx,S){playground(ctx,880,H);kid(ctx,560,420,1.6,.4+.4*Math.sin(S.t*2));adult(ctx,720,400,1.7);
     Who.panel(ctx,'In the news',[['📰','Iowa, Nov 25, 2026'],['💥','5 tons of lead azide'],['🌫️','lead dust can drift'],['🧽','wet-clean what kids touch'],['🔬','why kids? this page']],['Sister page: Raider ChemLab,','“Can you blow up lead?”']);}},

  {rail:'Hand to mouth',title:'How lead gets in: hands and mouths',live:true,
   text(S){const n=S.v.eat||0;return n<3?'Toddlers touch everything and put their hands in their mouths many times an hour. <b>Let her play</b> and watch the dust on her hand.':
     'Every trip from slide to mouth carries a few specks. Breathing in dust is one way lead gets in, but for young children <b>swallowing</b> it is the main way. Now: what happens to it in the gut?';},
   alt:'Imagine powdered sugar on a counter. Touch it, then lick your finger. You don’t see much on your finger, but you can taste it. Lead dust works the same way, except it has no taste.',
   ui:[{type:'button',label:'🛝 Let her play',pulse:true,act(S){S.v.playT=0;S.v.eat=(S.v.eat||0)+1;}}],
   todo:[{t:'Let her play three times',ok:S=>(S.v.eat||0)>=3}],
   enter(S){S.v.eat=0;S.v.playT=9;},tick(S,dt){S.v.playT+=dt;},
   draw(ctx,S){playground(ctx,880,H);const t=S.v.playT,go=t<3;const kx=go?lerp(330,520,ease(t/1.2)):520,hu=go?ease((t-1.4)/1):0;
     kid(ctx,kx,430,1.7,t<3?hu:0);
     // dust on the hand, then gone into the mouth
     if(go&&t>.8){const hx=kx+lerp(34,12,hu)*1.7,hy=430+lerp(26,-20,hu)*1.7;for(let i=0;i<5;i++){ctx.fillStyle='rgba(60,62,68,.9)';ctx.beginPath();ctx.arc(hx-4+i*2,hy-2+(i%2)*3,2,0,7);ctx.fill();}}
     // a close-up circle of the hand
     ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(760,160,100,0,7);ctx.fill();ctx.strokeStyle='#26262b';ctx.lineWidth=2;ctx.stroke();
     ctx.fillStyle=C.skin;rr(ctx,700,120,120,90,30);ctx.fill();for(let i=0;i<4;i++){rr(ctx,708+i*28,84,22,50,10);ctx.fill();}
     const n=Math.min(40,(S.v.eat||0)*10);for(let i=0;i<n;i++){ctx.fillStyle='rgba(60,62,68,.85)';ctx.beginPath();ctx.arc(712+((i*37)%100),96+((i*23)%100),2.2,0,7);ctx.fill();}
     txt(ctx,'her hand, up close',760,284,{s:14,w:700,c:C.ink,a:'center'});
     Who.panel(ctx,'Ways lead gets in',[['👄','swallowed: main way for kids'],['🫁','breathed in'],['🖐️','dust on hands and toys'],['🍽️','eating without washing'],['🔁','trips to mouth: '+(S.v.eat||0)]],['Source: ATSDR, CDC.']);}},

  {rail:'Into the blood',title:'Why lead gets through the gut',live:true,
   text(S){const G=S.gut,pct=G.pbSent?Math.round(100*G.inPb/G.pbSent):0;
     if(!S.v.ran)return 'The gut wall lets in what the body needs, like <b>calcium</b> for bones, through special doors. Lead ions (Pb²⁺) have the same charge as calcium ions (Ca²⁺) and almost the same size, so the doors take them too. <b>Run it</b>.';
     return (G.age==='kid'?'Toddler':'Adult')+', '+(G.meal==='empty'?'empty stomach':G.meal==='food'?'with a meal':'with a glass of milk')+': <b>'+pct+'%</b> of the lead got in so far. '+
       (G.age==='kid'?'A growing child’s gut opens its calcium doors wide to build bones: lead gets in too.':'An adult’s gut takes in much less calcium, so much less lead.')+' Calcium in the meal crowds lead out at the doors.';},
   alt:'Picture a club with a bouncer checking for a red wristband. A stranger wearing a red wristband gets in too. Lead wears calcium’s wristband: a 2+ charge and about the same size.',
   ui:[{type:'seg',key:'age',val:'kid',label:'Who',opts:[{v:'kid',l:'👧 Toddler'},{v:'adult',l:'🧔 Adult'}],on(S,v){S.gut=newGut(v,S.v.meal);S.v.ran=1;S.v.tried[v+S.v.meal]=1;}},
       {type:'seg',key:'meal',val:'empty',label:'Stomach',opts:[{v:'empty',l:'Empty'},{v:'food',l:'With a meal'},{v:'milk',l:'With milk'}],on(S,v){S.gut=newGut(S.v.age,v);S.v.ran=1;S.v.tried[S.v.age+v]=1;}},
       {type:'button',label:'▶ Run it',pulse:true,act(S){S.gut=newGut(S.v.age,S.v.meal);S.v.ran=1;S.v.tried[S.v.age+S.v.meal]=1;},show:S=>!S.v.ran}],
   todo:[{t:'Run the toddler on an empty stomach',ok:S=>S.v.tried.kidempty&&S.gut.pbSent>=40},{t:'Run the adult',ok:S=>Object.keys(S.v.tried).some(k=>k.startsWith('adult'))},{t:'Try it with milk',ok:S=>Object.keys(S.v.tried).some(k=>k.endsWith('milk'))}],
   enter(S){S.v.age='kid';S.v.meal='empty';S.v.ran=0;S.v.tried={};S.gut=newGut('kid','empty');S.gut.pbSent=40;},tick(S,dt){if(S.v.ran)gutTick(S.gut,dt);},
   draw(ctx,S){bg(ctx);drawGut(ctx,S);const G=S.gut,pct=S.v.ran&&G.pbSent?Math.round(100*G.inPb/G.pbSent):0;
     Who.panel(ctx,'Lead that got in',[['⚪','Ca²⁺: 2+ charge, 100 pm'],['⚫','Pb²⁺: 2+ charge, 119 pm'],['🚪','calcium doors take both'],['👧','toddler: about 40–50%'],['🧔','adult: about 3–10%'],['📊','this run: '+pct+'%']],['Ranges: ATSDR. The run is a','model; 1 dot = many ions.']);}},

  {rail:'Into the bone',title:'Where the lead stays',live:true,
   text(S){const y=S.v.yrs;return y<.1?'Blood carries the lead everywhere. Bone is mostly calcium phosphate, and lead can take calcium’s place in the crystal. <b>Slide time forward.</b>':
     y<5?'Within weeks most lead leaves the blood. Much of it does not leave the body: it moves into bone. About <b>73%</b> of the lead in a child’s body is in bone.':
     'Years later blood tests can look low, but bone still holds the lead (half-life in bone: about 27 years). Bone remodels all the time, especially in growth spurts and pregnancy, so stored lead can return to the blood.';},
   alt:'A blood test is like checking a bank account’s cash today. Bone is the savings account: deposits made years ago are still sitting there, and some can come back out.',
   ui:[{type:'range',key:'yrs',min:0,max:30,step:.5,val:0,label:'Time after the dust',fmt:v=>v<1?Math.round(v*12)+' months':v+' years',stops:[{v:0,l:'day 1'},{v:1,l:'1 year'},{v:10,l:'10 years'},{v:30,l:'30 years'}]}],
   todo:[{t:'Slide to 1 year',ok:S=>S.v.yrs>=1},{t:'Slide to 30 years',ok:S=>S.v.yrs>=30}],
   enter(S){S.v.yrs=0;S.bn=newBone();},tick(S,dt){boneTick(S.bn,dt,S.v.yrs);},
   draw(ctx,S){bg(ctx);const r=drawBone(ctx,S);
     Who.panel(ctx,'Where the lead is',[['🦴','in bone: '+r.inB+' dots'],['🩸','in blood: '+r.inBl+' dots'],['👧','child: ~73% in bone'],['🧓','adult: ~94% in bone'],['⏳','blood: about 1 month'],['⏳','bone: decades']],['Source: ATSDR Toxicological','Profile for Lead.']);}},

  {rail:'The brain',title:'Why kids’ brains are hit hardest',live:true,
   text(S){const Y=S.sy;if(!Y.fires)return 'Nerve cells talk with a burst of chemicals. Calcium rushing in through <b>calcium channels</b> is the trigger. <b>Send a signal.</b>';
     if(!Y.lead)return 'Calcium floods in, and bubbles of messenger chemicals empty into the gap: a strong signal. Now <b>add lead</b> and send it again.';
     return 'Lead sits in the calcium channels and blocks them. Less calcium gets in, so fewer bubbles release: <b>a weaker signal</b>. In a young child the brain is building its wiring, which is why the CDC says <b>no safe blood lead level</b> has been found.';},
   alt:'A doorbell needs a finger to press it. Calcium is the finger. Lead is gum stuck on the button: the button only half presses, so the bell rings quietly.',
   ui:[{type:'button',label:'⚡ Send a signal',pulse:true,act(S){fire(S.sy);}},{type:'seg',key:'lead',val:false,label:'Lead in the channels',opts:[{v:false,l:'No lead'},{v:true,l:'Add lead'}],on(S,v){S.sy.lead=v;}}],
   todo:[{t:'Send a signal with no lead',ok:S=>S.sy.released[0]>0},{t:'Add lead and send it again',ok:S=>S.sy.released[1]>0}],
   enter(S){S.sy=newSyn();S.v.lead=false;},tick(S,dt){synTick(S.sy,dt);},
   draw(ctx,S){drawSyn(ctx,S);const Y=S.sy;
     Who.panel(ctx,'Signal strength',[['⚪','calcium in: '+(Y.fires?(Y.lead?'low':'high'):'?')],['🟢','messenger, no lead: '+(Y.released[0]||'?')],['🟢','messenger, with lead: '+(Y.released[1]||'?')],['🧠','kids’ brains still wiring'],['🚫','no safe level found (CDC)'],['🩸','reference: 3.5 µg/dL']],['Sources: CDC (2021); ATSDR.','Counts are a model.']);}},

  {rail:'Who did it',title:'The scientist who got the lead out',live:true,
   links:[{t:'Getting the Lead Out: Clair Patterson’s story',u:'https://www.caltech.edu/news/getting-lead-out-47935',d:'Caltech: from dating the Earth to banning leaded gas'},{t:'CDC: why there is no safe blood lead level',u:'https://www.cdc.gov/lead-prevention/php/news-features/updates-blood-lead-reference-value.html',d:'the 3.5 µg/dL reference value, explained'},{t:'Why does lead jam an enzyme? (Raider BiochemLab)',u:'https://rjedtech.github.io/Raider-ChemLab/biochem/story/lead-enzyme.html',d:'one protein, close up'},{t:'Can you blow up lead? (Raider ChemLab)',u:'https://rjedtech.github.io/Raider-ChemLab/story/lead.html',d:'where the Iowa lead went'}],
   text(S){const y=S.v.year;return y<1980?'In the 1950s, geochemist <b>Clair Patterson</b> was measuring lead in rocks to find the age of the Earth (4.5 billion years). Lead was in everything in his lab, and in people. He traced it to leaded gasoline. <b>Slide the years.</b>':
     y<2000?'He kept speaking up, against strong opposition, until lead was phased out of U.S. gasoline. Watch young children’s blood lead fall with it.':
     'From <b>15.2</b> to <b>0.83 µg/dL</b>: a 94% drop in young children’s average blood lead. One chemist’s careful measurement, and the public action that followed, protected millions of kids’ brains.';},
   alt:'Patterson’s measurements were so clean that he could see lead nobody else could. He built one of the first “clean rooms” to keep lead out of his samples, and then asked where all that lead was coming from.',
   ui:[{type:'range',key:'year',min:1970,max:2014,step:1,val:1970,label:'Year',fmt:v=>String(v),stops:[{v:1976,l:'1976'},{v:1990,l:'1990'},{v:2014,l:'2014'}]}],
   todo:[{t:'Slide to 2014',ok:S=>S.v.year>=2014}],
   enter(S){S.v.year=1970;},
   draw(ctx,S){drawYears(ctx,S);}},

  {rail:'Tell it',title:'Now you tell the story',tell:true}
  ]});
})();
