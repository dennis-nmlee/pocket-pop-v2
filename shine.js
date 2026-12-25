/* Painted scenes have a transparent 400 x 420 interaction layer.
   The middle of the picture runs from logical -90 to 510. */
window.shine=function(index,round,api){
 const {cos,sin,PI,hypot,max,min,floor}=Math,TAU=2*PI;
 let seed=510+round*148+index,rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)),
 dot=(c,x,y,r,color)=>{c.beginPath();c.arc(x,y,max(.01,r),0,TAU);c.fillStyle=color;c.fill()},
 grad=(c,x,y,r,...cl)=>{let g=c.createRadialGradient(x-r*.28,y-r*.43,0,x,y,r);cl.forEach((v,i)=>g.addColorStop(i/(cl.length-1),v));return g},
 orb=(c,x,y,r,...colors)=>dot(c,x,y,r,grad(c,x,y,r,...colors)),
 lerp=(x,y,t)=>x+(y-x)*t,
 unit=v=>max(0,min(1,v)),
 surf=()=>{let d=document.createElement('canvas');d.width=800;d.height=840;let g=d.getContext('2d');g.scale(2,2);return g};
 const car=index===0,sheep=index===1,dog=index===2,shoe=index===3,plate=index===4,bones=index===5,fruit=index===6,frost=index===7;
 const layer=surf(),foam=surf();
 const light=()=>api.light?.()===true,stalled=()=>api.stalled?.()||0,assist=()=>stalled()>=15?1.44:1;
 let finalAt=-10,vel=0,dir=0,dLast=-10,peels=[],flow=[];
 let tool=0,kind,hits=0,t=0,complete=false,points=[],left=0,goal=0,down=false,oldX=0,oldY=0,last=0,fx=[],stepAt=-10,brush=23,p=0,score=0,drag=null;
 const path=new Path2D('M21 217 Q25 180 92 168 L120 119 Q134 90 205 88 Q301 79 325 124 L348 169 Q380 180 384 238 L370 236 Q371 297 327 299 L304 283 L267 296 Q253 352 219 340 L94 316 Q39 340 25 282 Z');
 const regions=[
 (x,y)=>layer.isPointInPath(path,x*2,y*2),
 (x,y)=>Math.hypot((x-170)/127,(y-218)/80)<1 && (x<211||y>199) && (x<247||y>253),
 (x,y)=>hypot((x-199)/101,(y-158)/101)<1 && !(hypot(x-157,y-145)<20||hypot(x-242,y-145)<20||hypot(x-199,y-174)<20),
 (x,y)=>x>25&&x<378&&y<314&&y>max(83,255-.52*x)&&!(x>335&&y<166),
 (x,y)=>hypot(x-198,y-206)<161,
 (x,y)=>hypot((x-202)/186,(y-204)/117)<1,
 (x,y)=>hypot((x-200)/144,(y-184)/108)<1,
 (x,y)=>x>29&&x<372&&y>68&&y<312
 ];
 function local(x,y){return regions[index](x,y)}
 const textures={soap:4,rinse:1,buff:10,wool:9,curls:8,mud:plate?0:11,sand:16,ice:19,mist:10};
 const pickup={tufts:9,leaves:8,rocks:15,apples:13,gold:13,fall:13};
 const plans=[
 [['Swipe to scrub','soap'],['Swipe to rinse','rinse'],['Rub each sparkle','buff']],
 [['Swipe to shear the wool','wool'],['Gather the loose tufts','tufts'],['Brush out the curls','curls']],
 [['Pick the leaves off the pup','leaves'],['Lather up the pup','soap'],['Pop the floating bubbles','bubbles']],
 [['Brush away the mud','mud'],['Trace the gold stripe along the sole','sole'],['Lace up by following the star','lace']],
 [['Wipe away the sauce','mud'],['Spin the plate with your finger','spin'],['Tap all six lemons on the rim','lemons']],
 [['Brush the sand away','sand'],['Tap each stone twice','rocks'],['Drag the pieces to matching numbers','bones']],
 [['Pick the ripe apples','apples'],['Gather the golden apples','gold'],['Catch the falling fruit','fall']],
 [['Swipe to scrape the frost','ice'],['Follow the star to draw a heart','heart'],['Tap each paw for a high five','paws']]
 ][index];
 function puff(c,x,y,r,wool=false){
  orb(c,x,y,r,...(wool?['#fff','#fffbed','#fff2d9','#ddbf92']:['#ffffff','#f8feff','#c8f7ff','#7bcaed']));
  if(!wool){dot(c,x-r*.4,y-r*.5,r*.19,'#fff');dot(c,x+r*.47,y+r*.47,r*.095,'#f3ffff')}
 }
 function cloud(c,x,y,r,wool=false){
  for(let i=0;i<5;i++)puff(c,x+cos(i*1.26)*r*.6,y+sin(i*1.26)*r*.57,r*(.51+rand()*.23),wool);
  puff(c,x-2,y-2,r*.81,wool)
 }
 function makePoints(gap){
  points=[];
  for(let y=24;y<=382;y+=gap)for(let x=14;x<398;x+=gap){
   let X=x+(rand()-.5)*gap*.65,Y=y+(rand()-.5)*gap*.6;
   if(local(X,Y))points.push({x:X,y:Y,id:rand(),n:0})
  }
 }
 function spaced(n,r,range){
  points=[];
  for(let k=0;k<2500&&points.length<n;k++){
   let x=24+rand()*352,y=43+rand()*298;
   if(range?range(x,y):local(x,y)){
    if(!points.some(q=>hypot(q.x-x,q.y-y)<r))points.push({x,y,n:0,id:rand()})
   }
  }
 }
 // New tools follow landmarks in the paintings, in logical playfield coordinates.
 const patterns={
  sole:[[29,281],[62,291],[107,296],[155,297],[207,292],[246,288],[288,283],[329,278],[368,275]],
  lace:[[127,203],[156,216],[154,186],[182,197],[173,162],[209,180],[193,134],[235,161],[199,128],[246,130]],
  heart:seq(28,i=>{const a=TAU*i/28;return [200+124*sin(a)**3,169-7.25*(13*cos(a)-5*cos(2*a)-2*cos(3*a)-cos(4*a))]}),
  paws:[[102,258],[186,257],[231,275],[305,275]],
  lemons:[[137,79],[263,79],[330,183],[261,328],[139,328],[68,183]],
  bones:[[99,146],[193,194],[247,245],[315,190]]
 };
 let spin=0,angle=null,turns=0;
 const special=()=>!!patterns[kind]||kind==='bubbles'||kind==='spin';
 const trace=()=>['heart','lace','sole'].includes(kind);
 function startSpecial(){
  drag=null;angle=null;spin=turns=0;
  if(patterns[kind])points=patterns[kind].map(([x,y],id)=>({x,y,id}));
  if(kind==='bubbles'){points=seq(15,id=>({id}));bubblePos()}
  if(kind==='spin')points=seq(24,id=>({id}));
 }
 function bubblePos(){
  for(let a of points){
   const i=a.id,u=t-stepAt;
   a.x=57+71*(i%5)+10*sin(u*1.65+i*3.1);
   a.y=248-73*floor(i/5)+18*cos(i*3.5+u*1.4)-10*sin(u*.72)
  }
 }
 function award(a,sound,texture){
  if(!a||a.done||complete)return;
  a.done=true;hits++;last=t;
  api.stroke?.(texture,a.x);
  add(a.x,a.y,kind==='bubbles'?'water':'spark',kind==='heart'||kind==='spin'?2:7);
  api.hit(a.x,a.y,(tool+hits/points.length)/3,sound);
  if(hits===points.length){
   if(tool===2){complete=true;finalAt=t;layer.clearRect(0,0,400,420);foam.clearRect(0,0,400,420);points=[]}
   else {tool++;start()}
  }
 }
 function touchSpecial(x,y,first){
  if(trace()){
   const a=points[hits];
   if(!a||hypot(x-a.x,y-a.y)>(kind==='heart'?36:29)*assist())return;
   if(kind==='heart')wipe(layer,a.x,a.y,32);
   award(a,kind==='lace'?41+hits%8:kind==='heart'?35:32,kind==='lace'?12:kind==='heart'?10:11);
   return
  }
  if(kind==='bubbles'||kind==='lemons'||kind==='paws'){
   if(kind==='paws'&&!first)return;
   let a=points.filter(a=>!a.done).sort((a,b)=>hypot(a.x-x,a.y-y)-hypot(b.x-x,b.y-y))[0];
   if(!a||hypot(x-a.x,y-a.y)>(kind==='paws'?39:35)*assist())return;
   if(kind==='bubbles'){wipe(foam,a.x,a.y,84);award(a,19+hits%4,7)}
   else if(kind==='lemons')award(a,27,10);
   else award(a,42+hits,13);
   return
  }
  if(kind==='spin'){
   let r=hypot(x-198,y-201);
   if(r<54||r>209){angle=null;return}
   const z=Math.atan2(y-201,x-198);
   if(!first&&angle!==null){
    const delta=Math.atan2(sin(z-angle),cos(z-angle));
    spin+=delta;api.stroke?.(10,x);
    // Either direction counts. Short strokes add up too.
    turns+=Math.abs(delta);
    if(turns>=TAU/12-.0001){turns-=TAU/12;award({x,y},35+hits%5,10)}
   }
   angle=z;return
  }
  if(kind==='bones'){
   if(first){
    let a=points.find(a=>!a.done&&hypot(56+a.id*96-x,364-y)<=44*assist());
    if(a){drag=a;api.sfx(44,x)}
   }else if(drag)api.stroke?.(16,x)
  }
 }
 function ring(c,x,y,r,color,w=3){
  c.beginPath();c.arc(x,y,r,0,TAU);c.lineWidth=w;c.strokeStyle=color;c.stroke()
 }
 function pathLine(c,pts,color,w,dash=[]){
  if(pts.length<2)return;
  c.beginPath();c.setLineDash(dash);for(let a of pts)c.lineTo(a.x,a.y);
  c.strokeStyle=color;c.lineWidth=w;c.stroke();c.setLineDash([])
 }
 function drawTrace(c){
  const focus=points[hits],z=sin(t*5);
  if(kind==='heart')c.drawImage(layer.canvas,0,0,400,420);
  let guide=points.slice(max(0,hits-1));
  pathLine(c,guide,'#16477899',5);pathLine(c,guide,'#fffce3',3,[3,8]);
  let line=points.slice(0,hits);
  pathLine(c,line,'#19396588',kind==='lace'?10:8);
  pathLine(c,line,kind==='heart'?'#fa6690':kind==='lace'?'#2b9de9':'#ffe146',kind==='lace'?8:6);
  pathLine(c,line,kind==='lace'?'#b5fbff':'#fff5af',2);
  if(kind!=='heart')for(let a of points){
   if(a.done)dot(c,a.x,a.y,5,'#fffed4');
   else{dot(c,a.x,a.y,7,'#215a80');ring(c,a.x,a.y,6,'white',2)}
  }
  if(focus){
   let {x,y}=focus;
   dot(c,x,y,22,'#0c699e66');ring(c,x,y,21+z,'#fff7c9',2);
   orb(c,x,y,15,'#fffbc5','#ffcc18','#ed7617');sparkle(c,x,y,8)
  }
 }
 function paintPlate(c){
  c.save();
  c.translate(198,201);c.rotate(spin);c.beginPath();c.arc(0,0,174,0,TAU);c.clip();
  c.drawImage(api.image('plate'),-198,-291,400,600);c.restore();
  let a=down&&angle!==null?angle:t*1.9;
  const arc=(start,end,color,w)=>{
   c.beginPath();c.arc(198,201,155,start,end);c.strokeStyle=color;c.lineWidth=w;c.stroke()
  };
  arc(0,TAU,'#00496e79',11);
  arc(-PI/2,-PI/2+TAU*hits/points.length,'#42eeac',8);
  c.drawImage(api.image('i5'),198+145*cos(a)-31,201+145*sin(a)-31,62,62);
  for(let i=0;i<2;i++){
   c.save();c.translate(198,201);c.rotate(a+.73+i*PI);
   c.beginPath();c.moveTo(130,-14);c.lineTo(145,7);c.lineTo(160,-14);
   c.strokeStyle='#096886';c.lineWidth=12;c.stroke();
   c.strokeStyle='#fff';c.lineWidth=6;c.stroke();c.restore()
  }
 }
 const tags=['#ee5041','#1096b9','#8f53c6','#229c68'];
 function fossilPiece(c,a,x,y){
  const r=31,col=tags[a.id];
  c.save();c.shadowColor='#50290480';c.shadowBlur=8;c.shadowOffsetY=5;
  dot(c,x,y,r+3,col);c.restore();
  c.save();c.beginPath();c.arc(x,y,r,0,TAU);c.clip();
  c.drawImage(api.image('fossil'),x-a.x,y-a.y-90,400,600);
  c.restore();ring(c,x,y,r,'#fff',2);
  stamp(c,x,y,r,col,a.id)
 }
 function stamp(c,x,y,r,col,id){
  dot(c,x,y+r-3,11,col);ring(c,x,y+r-3,11,'#fff',1.7);
  c.fillStyle='#fff';c.font='700 14px Pop,sans-serif';c.textAlign='center';c.textBaseline='middle';
  c.fillText(id+1,x,y+r-2)
 }
 function drawSpecial(c){
  c.save();c.lineJoin=c.lineCap='round';
  if(trace())drawTrace(c);
  if(kind==='spin')paintPlate(c);
  if(kind==='bubbles'){
   c.save();c.globalAlpha=.35*(1-hits/points.length);c.drawImage(foam.canvas,0,0,400,420);c.restore();bubblePos();
   for(let a of points)if(!a.done){
    let r=23+sin(t*2+a.id)*2;
    orb(c,a.x,a.y,r,'#acfaff44','#5ddbf28a','#81d3ffee','#f9f8fd');
    ring(c,a.x,a.y,r,'#fff',2);dot(c,a.x-r*.44,a.y-r*.44,r*.19,'white');dot(c,a.x+r*.39,a.y+r*.49,r*.1,'#fff5a4')
   }
  }
  if(kind==='lemons'||kind==='paws'){
   for(let a of points){
    if(a.done){sparkle(c,a.x,a.y,8);continue}
    let r=24+3*sin(t*3+a.id);
    let {x,y}=a;dot(c,x,y,r,'#fff5a531');ring(c,x,y,r,'#0864918a',6);ring(c,x,y,r,'#fffcd2',3);
    if(kind==='lemons')sparkle(c,x+16,y-16,10)
   }
  }
  if(kind==='bones'){
   for(let a of points)if(!a.done){
    const col=tags[a.id];
    orb(c,a.x,a.y,31,'#633a22','#864f23','#4c2b12');ring(c,a.x,a.y,32,col,4);
    if(a===drag)ring(c,a.x,a.y,37+2*sin(t*5),'#fff',3);
    stamp(c,a.x,a.y,31,col,a.id);
    if(a!==drag)fossilPiece(c,a,56+96*a.id,364)
   }
   if(drag)fossilPiece(c,drag,oldX,oldY)
  }
  c.restore()
 }
 function start(){
  kind=plans[tool][1];api.hint(plans[tool][0]);api.stage(tool);stepAt=t;
  brush=(kind==='wool'?21:kind==='ice'?29:27)-round*1.35;
  layer.clearRect(0,0,400,420);if(kind!=='rinse'&&kind!=='bubbles')foam.clearRect(0,0,400,420);
  makePoints(11);
  if(kind==='soap'){
   if(car){
    layer.save();layer.translate(0,-90);layer.clip(new Path2D('M13 365 Q12 355 20 353 L24 330 Q16 301 39 292 L56 285 Q65 272 95 262 L91 250 Q91 239 102 242 Q123 198 144 191 Q167 172 236 177 Q288 178 311 195 Q337 207 355 269 Q375 286 383 321 Q390 337 381 345 Q377 395 344 391 Q324 391 320 371 L266 385 Q263 430 232 430 L214 428 Q196 426 190 398 L91 397 Q82 417 48 411 Q30 410 25 377 Q13 375 13 365 Z'));layer.translate(0,90);
    layer.drawImage(api.image('mud'),0,-90,400,600);layer.restore()
   }
   // Leave visible dirt on the roof and glass as well as the lower body.
   if(car){
    for(const q of points)if(q.y<184&&q.id>.73){
     let r=3+5*((q.id-.73)/.27);
     dot(layer,q.x,q.y,r,'#552613b0');dot(layer,q.x-1,q.y-1,r*.86,'#99502a');
     dot(layer,q.x-r*.34,q.y-r*.5,r*.21,'#ffd591');
     dot(layer,q.x+r,q.y-r*.8,r*.35,'#713515')
    }
   }
   for(const q of points)if(rand()<.068&&(!car||q.y>175))puff(foam,q.x,q.y,3+rand()*7);
  }
  if(car&&kind==='rinse'){
   for(const q of points)if(q.id>.71)puff(foam,q.x,q.y,6+q.id*5)
  }
  if(kind==='wool'){
   for(const q of points.sort((a,b)=>b.y-a.y))if(rand()<.52)cloud(layer,q.x,q.y,14+rand()*11,true)
  }
  if(kind==='sand'||kind==='mud'){
   for(const q of points){
    if(kind==='mud'&&rand()<.72)continue;
    let r=9+rand()*13;
    let color=kind==='sand'?'#fdce7e':plate?'#e55723':'#854423';
    if(kind==='mud'){
     orb(layer,q.x,q.y,r,...(plate?['#ffae36','#f16826','#ca401c']:['#b27750','#854423','#632c1d']));
     dot(layer,q.x-.46*r,q.y-.53*r,.09*r,'#ffeeab99')
    }else dot(layer,q.x,q.y,r,color);
    for(let j=0;j<6;j++)dot(layer,q.x+rand()*32-16,q.y+rand()*32-16,rand()*(plate?4:1.9),j%3?'#9048214a':'#fff3bc85');
   }
  }
  if(kind==='ice'||kind==='heart'){
   layer.fillStyle=kind==='ice'?'#bfecf8de':'#eefcff95';layer.fillRect(22,60,356,259);
   for(const q of points){
    if(kind==='ice'){
     layer.save();layer.translate(q.x,q.y);layer.rotate(rand()*6);layer.strokeStyle='#fff8';layer.lineWidth=.8;
     for(let j=0;j<6;j++){layer.rotate(PI/3);layer.beginPath();layer.moveTo(0,0);layer.lineTo(0,rand()*23);layer.lineTo(2,6);layer.stroke()}
     layer.restore()
    }else if(rand()<.41)orb(layer,q.x,q.y,4*rand()+1,'#fff','#9bd8f37d','#256f977a')
   }
  }
  if(kind==='tufts')spaced(15+round,39,(x,y)=>y>294&&y<384);
  if(kind==='buff')spaced(10+round*2,42);
  if(kind==='curls')spaced(9+round,35);
  if(kind==='rocks')spaced(12+round,40);
  if(kind==='leaves')spaced(10+round,35);
  if(fruit)spaced(13+round*2,39);
  if(kind==='fall')points.forEach((a,i)=>{a.y=50-i*29;a.x=42+rand()*316});
  if(special())startSpecial();
  left=points.length;
  const wipe=['soap','rinse','ice','mist','sand','mud','wool'].includes(kind);
  goal=wipe?Math.ceil(left*(kind==='mud'?.84:.91)):left;hits=0;score=0;last=t;if(dog)keepFaceClear();
  if(tool>0)api.sfx(82,200)
 }
 function keepFaceClear(){
   wipe(foam,157,145,32);wipe(foam,242,145,32);wipe(foam,199,177,37)
 }
 function add(x,y,type,n=2){
  for(let i=0;i<n&&fx.length<84;i++)fx.push({x,y,type,r:3+rand()*8,vx:rand()*170-85,vy:-60-rand()*100,age:0})
 }
 function wipe(c,x,y,r){
  c.save();c.globalCompositeOperation='destination-out';let g=c.createRadialGradient(x,y,r*.76,x,y,r);g.addColorStop(0,'black');g.addColorStop(1,'#0000');dot(c,x,y,r,g);c.restore()
 }
 function touch(x,y,first){
  if(complete||t-stepAt<.12&&tool>0)return;
  if(special())return touchSpecial(x,y,first);
  let simple=['tufts','curls','rocks','leaves','buff','apples','gold','fall'].includes(kind);
  if(kind==='rocks'&&!first)return;
  // Rubbing an already clean patch still moves the tool across the surface.
  if(textures[kind]!=null&&local(x,y))api.stroke?.(textures[kind],x);
  let localHits=0, radius=(simple?29:brush)*assist();
  for(const a of points){
   if(a.done||hypot(x-a.x,y-a.y)>radius)continue;
   if(kind==='fall'&&(a.y<38||a.y>377))continue;
   if(pickup[kind]!=null)api.stroke?.(pickup[kind],a.x);
   if(kind==='rocks'&&a.n++<1){
    add(a.x,a.y,'chips',5);api.sfx(55,x);a.bump=t;break
   }
   if(kind==='buff'&&!first&&a.n++<2){a.bump=t;add(a.x,a.y,'spark',1);continue}
   a.done=true;localHits++;left--;hits++;
   if(simple){add(a.x,a.y,kind==='tufts'||kind==='curls'?'wool':kind==='rocks'?'chips':'spark',5);if(kind==='rocks')break}
  }
  if(!simple){
   if(kind==='rinse')wipe(foam,x,y,radius*1.5);
   else wipe(layer,x,y,radius*1.32);
   if(kind==='soap'&&localHits){
     if(car){
      // Keep a clear stripe between the two banks of foam.
      const width=24+vel*4;
      for(let k of [-1,1]){
       const u=x-sin(dir)*k*width,v=y+cos(dir)*k*width;
       if(local(u,v))puff(foam,u+rand()*8-4,v+rand()*8-4,(6+rand()*6)*(1-.32*vel))
      }
      wipe(foam,x,y,16)
     }else for(let i=0;i<min(4,localHits+1);i++)if(local(x,y)||i===0)puff(foam,x+rand()*29-14,y+rand()*30-15,6+rand()*13);
     if(dog)keepFaceClear();
   }
  }
  if(car&&!simple&&local(x,y)){
   if(flow.length>85)flow.shift();
   flow.push({x,y,angle:dir,t,r:18-7*vel,rinsing:kind==='rinse'})
  }
  if(!localHits)return;
  if(kind==='wool'&&peels.length<12&&(!peels.length||hypot(peels.at(-1).x-x,peels.at(-1).y-y)>30)){
   peels.push({x,y,at:t,angle:dir});
  }
  if(!simple)add(x,y,kind==='wool'?'wool':kind==='mud'||kind==='sand'||kind==='ice'?'chips':'water',2);
  let fraction=min(hits/goal,1),sound={ice:55,mist:36,wool:33,soap:14,rinse:5,buff:19,mud:35,tufts:38,curls:30,rocks:60,sand:39,leaves:31,apples:20,gold:22,fall:27}[kind];
  if(simple||fraction-score>.023||fraction===1){
   score=fraction;p=(tool+fraction)/3;api.hit(x,y,p,sound)
  }
  last=t;
  if(fraction===1){
   if(tool===2){complete=true;finalAt=t;layer.clearRect(0,0,400,420);foam.clearRect(0,0,400,420);points=[]}
   else {tool++;start()}
  }
 }
 function sample(x,y){
  if(!down)return;
  let d=hypot(x-oldX,y-oldY),n=min(64,Math.ceil(d/6));
  if(d>.01){dir=Math.atan2(y-oldY,x-oldX);vel=vel*.56+.44*unit(d/max(.016,t-dLast)/540);dLast=t}
  for(let i=1;i<=n;i++)touch(lerp(oldX,x,i/n),lerp(oldY,y,i/n),false);
  oldX=x;oldY=y
 }
 function sparkle(c,x,y,size){
  c.save();c.translate(x,y);c.scale(size,size);c.beginPath();c.moveTo(0,-1.3);
  for(let i=0;i<4;i++){c.quadraticCurveTo(.11,-.11,1.3,0);c.rotate(PI*.5)}
  c.fillStyle='#fff';c.fill();c.strokeStyle='#ffdf4f';c.lineWidth=.12;c.stroke();c.restore()
 }
 function afterglow(c){
  const age=t-finalAt,u=light()?1:unit(age/.88),rise=1-(1-u)**3;
  c.save();c.lineJoin=c.lineCap='round';
  if(car){
   c.save();c.clip(path);
   if(!light()){
    c.save();c.translate(-65+565*u,200);c.rotate(.45);
    let g=c.createLinearGradient(-54,0,54,0);
    ['#fff0','#fff6c7c7','#fff1','#fff8','#fff0'].forEach((v,i)=>g.addColorStop(i/4,v));
    c.fillStyle=g;c.fillRect(-54,-201,108,402);c.restore()
   }
   for(let i=0;i<4;i++)sparkle(c,[74,217,289,323][i],[244,102,203,145][i],9+7*rise);
   c.restore();
   c.save();c.globalAlpha=.68*rise;c.translate(125,131);c.transform(1,-.06,-.3,1,0,0);
   for(let j=0;j<5;j++){
    const x=j*12,h=[13,19,32,28,19][j];c.fillStyle='#274663';c.fillRect(x,16-h,11,h);
    for(let k=0;k<floor(h/6);k++){c.fillStyle='#fff9a8';c.fillRect(x+2,12-k*6,3,3);c.fillRect(x+7,12-k*6,2,3)}
   }
   c.restore()
  }else if(sheep){
   for(let i=0;i<4;i++)sparkle(c,78+i*47,181+sin(i)*15,5+5*rise)
   c.save();c.translate(269,273);c.rotate(.34);c.scale(rise,rise);
   c.fillStyle='#995733';c.beginPath();c.roundRect(-13,-45,26,90,8);c.fill();
   for(let y of [-39,32,39])dot(c,0,y,2,'#482316');
   orb(c,0,0,30,'#fff9cc','#ffdb61','#ad4923');dot(c,0,0,25,'#14345b');
   for(let i=0;i<12;i++)dot(c,20*sin(i*PI/6),20*cos(i*PI/6),i%3===0?2:1,'#fff4ab');
   pathLine(c,[{x:-10,y:-8},{x:0,y:0},{x:15,y:-10}],'#fff',3);
   dot(c,0,0,3,'#f86558');sparkle(c,21,-20,8);c.restore()
  }else if(dog){
   for(let i=0;i<32;i++){
    let a=(i+.15)*TAU/32,x=199+(135+53*sin(i*7))*cos(a)*rise,y=164+119*sin(a)*rise+79*u*u-290*u*(1-u);
    if(y<36||hypot(x-200,y-159)<88)continue;
    let r=4+i%6;
    orb(c,x,y,r,'#fff','#d2fbffa1','#55cffc86','#fffd');dot(c,x-r*.29,y-r*.32,1.5,'#fff')
   }
   sparkle(c,157,141,6*rise);sparkle(c,241,141,6*rise)
  }else if(shoe){
   pathLine(c,patterns.lace.map(([x,y],i)=>({x:x+(i%2?-1:1)*6*rise,y})),'#d8ffff',6);
   for(let j=0;j<5;j++){
    let x=216+(114*sin(j*5.1)+34)*rise,y=103+rise*(231+j%2*24)+17*cos(j*3)-310*u*(1-u);
    c.save();c.translate(x,y);c.rotate((j%2?-1:1)*rise*TAU+j);
    c.fillStyle='#8098b6';c.fillRect(-5,-1,10,24);
    for(let k=0;k<4;k++)pathLine(c,[{x:-6,y:7+k*4},{x:6,y:4+k*4}],'#fff',1.8);
    orb(c,0,0,12,'#fff','#becde5','#426288');c.fillStyle='#304460';c.fillRect(-7,-2,14,4);c.fillRect(-2,-7,4,14);
    c.restore()
   }
  }else if(plate){
   let a=(light()?0:age*1.98);
   for(let i=0;i<8;i++)sparkle(c,198+133*cos(a+i*TAU/8),201+133*sin(a+i*TAU/8),7+5*rise)
  }else if(bones){
   for(let [x,y] of patterns.bones){
    c.save();c.globalAlpha=1-u;ring(c,x,y,32+14*u,'#fffcd5',3);c.restore();sparkle(c,x,y,5+6*rise)
   }
  }else if(fruit){
   c.save();c.translate(191,243);c.rotate(-.44+(light()?0:.27*sin(age*14)*(1-u)));
   for(const [ink,width,dy] of [['#482918',13,3],['#9a562b',11,0],['#d4914a',4,-3]]){
    pathLine(c,[{x:0,y:dy},{x:74,y:dy-6},{x:129,y:dy+6}],ink,width)
   }
   for(let j=1;j<=4;j++){
    c.save();c.translate(29*j,j>2?3:-4);c.rotate(j%2===0?-1.2:1.35);
    c.beginPath();c.ellipse(20,0,20,10,0,0,TAU);c.fillStyle=grad(c,10,0,29,'#e5ff71','#7ac242','#35752a');c.fill();
    pathLine(c,[{x:0,y:0},{x:32,y:0}],'#efffaaad',1.6);c.restore()
   }
   c.restore();sparkle(c,312,197,9+4*rise)
  }else if(frost){
   let heart=patterns.heart.map(([x,y])=>({x,y}));
   heart.push(heart[0]);pathLine(c,heart,'#fff9f8b8',9);pathLine(c,heart,'#ff6099',4);
   for(let [x,y] of patterns.paws)sparkle(c,x,y-19,7+6*rise)
  }
  c.restore()
 }
 function materials(c){
  if(car){
   flow=flow.filter(a=>t-a.t<.37);
   if(flow.length&&!light()){
    c.save();c.clip(path);c.lineCap='round';
    for(let b of flow){
     const u=(t-b.t)/.37;c.globalAlpha=.49*(1-u);
     const x=b.x+sin(b.angle)*b.r*(.8-u),y=b.y-cos(b.angle)*b.r*(.8-u)+u*u*(b.rinsing?49:3);
     if(b.rinsing){dot(c,x,y,4,'#5ae8ff');dot(c,x+1,y-1,2,'#fff')}
     else pathLine(c,[{x,y},{x:x+7*cos(b.angle),y:y+7*sin(b.angle)}],'#fff2ae',3)
    }c.restore()
   }
  }
  if(sheep){
   peels=peels.filter(a=>t-a.at<.7);
   if(!light())for(let a of peels){
    const u=(t-a.at)/.7;
    c.save();c.globalAlpha=unit((1-u)*3);
    let q={x:a.x+12*sin(a.angle)*u,y:a.y+114*u*u};
    for(let i=0;i<7;i++){
     let theta=a.angle+u*4.8+i*.95,r=13-i;
     puff(c,q.x+r*cos(theta),q.y+r*sin(theta),8-i*.49,true)
    }
    c.restore()
   }
  }
 }
 function draw(c,T,dt){
  t=T;
  if(!complete){
   if((kind==='soap'&&car)||['wool','ice','mist','sand','mud'].includes(kind))c.drawImage(layer.canvas,0,0,400,420);
   if(kind==='soap'||kind==='rinse')c.drawImage(foam.canvas,0,0,400,420)
  }
  if(!complete&&special())drawSpecial(c);
  else for(let a of points){
   if(a.done)continue;
   let {x,y,id}=a;
   if(kind==='fall'){
    a.y+=dt*(69+round*10);if(a.y>380){a.y=16;a.x=40+rand()*320}
    if(y<36||y>380)continue;
   }
   let j=sin(t*3+id*15);
   if(fruit){
    let gold=kind==='gold'||(kind==='fall'&&id<.3);
    dot(c,x+2,y+5,17,'#15483569');
    c.save();c.translate(x,y+j);c.rotate(j*.15);c.fillStyle='#6f3d17';c.fillRect(-1,-22,3,13);
    c.beginPath();c.ellipse(6,-18,8,4,-.4,0,TAU);c.fillStyle='#9dee38';c.fill();
    for(let k of [-1,1])orb(c,4*k,0,13,...(gold?['#fff690','#ffd626','#f98905']:['#ff9e6e','#fe3039','#af092d']));
    dot(c,-8,-6,3,'#fff9');c.restore()
   }else if(kind==='rocks'){
    c.save();c.translate(x,y);c.rotate(id*5);c.scale(1.18,.91);
    orb(c,0,0,16,'#ffdda0','#b27348','#72412e');dot(c,5,4,2,'#66371a82');
    if(a.n){c.beginPath();c.moveTo(2,-15);c.lineTo(-4,-1);c.lineTo(2,0);c.lineTo(-6,14);c.strokeStyle='#5a2d22';c.lineWidth=2;c.stroke()}c.restore()
   }else if(kind==='buff'){
    let r=16+j*2;
    dot(c,x,y,r,grad(c,x,y,r,'#fffd9fcc','#fff79530','#fff1'));sparkle(c,x,y,10+j*1.4);
    c.beginPath();c.arc(x,y,17,-PI/2,-PI/2+TAU*(a.n? a.n/3:.98));c.strokeStyle=a.n?'#85ff89':'#fff8';c.lineWidth=2;c.stroke()
   }else if(kind==='tufts'||kind==='curls'){
    let r=kind==='curls'?13:18;
    puff(c,x+5,y+4,r*.7,true);puff(c,x-6,y+5,r*.7,true);puff(c,x,y-3,r*.8,true);
    c.beginPath();c.arc(x,y-2,r*.48,-PI*.8,PI*.7);c.strokeStyle='#d7aa76';c.lineWidth=2;c.stroke()
   }else if(kind==='leaves'){
    c.save();c.translate(x,y);c.rotate(id*6);c.beginPath();c.ellipse(0,0,10,19,0,0,TAU);c.fillStyle=grad(c,0,0,18,'#b3f451','#449a2d','#2f7d39');c.fill();c.fillStyle='#245724';c.fillRect(-1,-13,2,36);c.restore()
   }else if(car&&(kind==='soap'||kind==='rinse')&&(hits>goal*.68||hits>0&&t-last>2.4)){
    if(kind==='soap'){
     dot(c,x,y,4+id*2,'#582911');dot(c,x-.7,y-.9,3+id*2,'#a05128');dot(c,x-1,y-2,1.1,'#ffe1ad')
    }else puff(c,x,y,5+id*3);
   }else if((hits>goal*.69||hits>0&&t-last>3.5)&&id>.5){
    dot(c,x,y,3+j,'#fff9');dot(c,x,y,1.6,'#73dcff')
   }
  }
  if(complete)afterglow(c);else if(car||sheep)materials(c);
  for(let a of fx){
   a.age+=dt;a.x+=a.vx*dt;a.y+=a.vy*dt;a.vy+=dt*(a.type==='water'?290:410);let r=a.r*unit(1-a.age/.67);
   if(a.type==='spark')sparkle(c,a.x,a.y,r);
   else if(a.type==='chips')dot(c,a.x,a.y,r*.58,frost?'#bdfaff':'#df985a');
   else if(a.type==='wool')puff(c,a.x,a.y,r,true);
   else orb(c,a.x,a.y,r,'#fff','#beffff6b','#6fdafa9f','#fff')
  }
  fx=fx.filter(v=>v.age<.65);
  if(!car&&!complete&&down){
   if(kind==='soap'||kind==='rinse'||kind==='buff'){
    c.drawImage(api.image(kind==='soap'?'i3':kind==='rinse'?'i4':'i5'),oldX-31,oldY-34,62,62)
   }else if(kind==='wool'){
    c.save();c.translate(oldX,oldY);c.rotate(-.44);
    c.shadowColor='#6a3c2870';c.shadowOffsetY=5;c.shadowBlur=4;
    let body=c.createLinearGradient(-18,0,17,0);['#16476a','#19d5df','#0079aa'].forEach((col,i)=>body.addColorStop(i*.5,col));
    c.fillStyle=body;c.beginPath();c.roundRect(-16,-3,32,61,14);c.fill();c.shadowBlur=0;c.shadowOffsetY=0;
    c.fillStyle='#263b51';c.fillRect(-21,-5,42,14);
    for(let i=0;i<10;i++){c.fillStyle=i%2?'#fbfffd':'#a9c9d8';c.fillRect(-20+i*4+sin(t*53),-12,3,16)}
    dot(c,0,24,6,'#005c84');dot(c,0,24,3,'#95ffb2');c.restore()
   }
  }
  if(car&&!complete&&down){
   c.save();c.translate(oldX,oldY);
   if(tool===0){
    c.save();c.rotate(dir);c.lineCap='round';
    for(let k=-5;k<=5;k++){
     c.beginPath();c.moveTo(14,k*3.9);c.quadraticCurveTo(38,k*4,34+vel*6,k*4.2+2*sin(t*22+k));
     c.strokeStyle=k%2?'#ffdd58':'#fff7bb';c.lineWidth=3.7;c.stroke()
    }
    c.restore()
   }
   c.rotate(light()?0:.22*sin(t*12));
   c.drawImage(api.image('i'+(3+tool)),-36,-46,72,72);c.restore()
  }
  if(!complete&&stalled()>=4){
   let a=points.find(z=>!z.done&&z.y>=36&&z.y<=380);
   if(kind==='spin')a={x:339,y:201};
   if(a){
    let u=light()?.65:unit((t%1.6)/1.2);
    let x=a.x,y=a.y;
    ring(c,x,y,22,'#163669',5);
    ring(c,x,y,22,'#ffe864',3);
    if(stalled()>=8){
     if(kind==='spin'){x=198+141*cos(u*TAU);y=201+141*sin(u*TAU)}
     else if(kind==='bones'){x=lerp(56+a.id*96,x,u);y=lerp(364,y,u)}
     else if(trace()){const b=points[hits+1];if(b){x=lerp(x,b.x,u);y=lerp(y,b.y,u)}}
     else if(!special())x+=26*sin(u*TAU);
     c.save();c.globalAlpha=.84;c.drawImage(api.image('i6'),x-10,y-9,53,53);c.restore()
    }
   }
  }
 }
 start();
 return {draw,down(x,y){down=true;oldX=x;oldY=y;dir=vel=0;dLast=t;touch(x,y,true)},move:sample,up(x,y){if(Number.isFinite(x)&&Number.isFinite(y))sample(x,y);
   if(drag&&kind==='bones'&&hypot(x-drag.x,y-drag.y)<50*assist())award(drag,69+drag.id,21);
   down=false;drag=null;angle=null
  }}
};
