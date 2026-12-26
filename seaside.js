/* Pocket Pop • gifts and album. Each toy owns its playhead. None owns the wallet. */
(()=>{
'use strict';
const code=['yue','zh','en','es','pt','ja','ko'],tags=['yue-Hant-HK','zh-Hans-CN','en','es','pt-BR','ja','ko'],names=['粵語','简体中文','English','Español','Português','日本語','한국어'];
const copy={
 lastToy:'分享最後一件玩具|分享最后一个玩具|Share last toy|Compartir el último juguete|Enviar o último brinquedo|最後のおもちゃを贈る|마지막 장난감 보내기',
 listen:'撳吓聽聲|点一下听声音|Tap to listen|Toca para escuchar|Toque para ouvir|タップして聞く|눌러서 듣기',
 replay:'再玩一次，唔計金幣|再玩一次，不计金币|Replay for fun · no coins|Repetir sin monedas|Rejogar sem moedas|コインなしでもう一度|코인 없이 다시 하기',
 sendPop:'最後嗰粒，想留畀邊個？|最后一个泡泡，想留给谁？|Who gets the last pop?|¿Para quién es la última burbuja?|Pra quem vai a última bolha?|最後のひとつ、誰にあげる？|마지막 하나는 누구에게 줄까요?',
 chooseReply:'揀份回禮|选择回礼|Choose a gift to send back|Elige otro regalo|Escolha um presente de volta|お返しを選ぼう|답례 선물 고르기',
 finished:'今日七下，玩晒喇！|今天的七次都完成啦！|All seven done!|¡Completaste los siete!|Você fez os sete!|7つ全部クリア！|일곱 번 모두 성공!',
 pop:'最後嗰粒留咗畀你篤！|最后一个泡泡，留给你戳！|I saved the last pop for you.|La última burbuja es para ti.|A última bolha é sua.|最後のひとつ、残しておいたよ！|마지막 하나는 네 거야!',
 gear:'最後個齒輪，交畀你喇！|最后一个齿轮交给你！|One last gear. Make it tick!|¡Falta una rueda! Dale vida.|Falta uma engrenagem!|最後の歯車をはめてね！|마지막 톱니바퀴를 끼워 줘!',
 heart:'推冧第一塊，睇吓會點！|推倒第一块，看看会怎样！|Tip the first domino.|Tira la primera ficha.|Derrube a primeira peça.|最初のドミノを倒してね。|첫 도미노를 밀어 봐.',
 wish:'點着支蠟燭啦！|点亮蜡烛吧！|Light the candle.|Enciende la vela.|Acenda a vela.|ろうそくに火をつけてね。|초에 불을 켜 줘.',
 mix:'送個聲音小禮物畀你！|送你一份声音小礼物！|A little sound just for you.|Un sonido para ti.|Um som só pra você.|音のプレゼントだよ。|너만을 위한 소리야.',
 go:'玩餅仔嘅故事|玩饼干的故事|Play Biscuit’s story|Jugar con Biscuit|Brincar com Biscuit|ビスケと遊ぶ|비스킷과 놀기',
 thanks:'有你真係開心！|有你真开心！|You made my day!|¡Me alegraste el día!|Você alegrou meu dia!|うれしい、ありがとう！|덕분에 행복해!',
 gift:'留粒泡泡畀朋友|给朋友留个泡泡|Save a pop for someone|Regala una burbuja|Dê uma bolha de presente|友だちにひとつ残す|친구에게 하나 남기기',
 share:'送畀朋友|送给朋友|Send to a friend|Enviar a alguien|Enviar a um amigo|友だちに贈る|친구에게 보내기',
 reply:'回送小禮物|回送小礼物|Send a gift back|Devolver el regalo|Retribuir o presente|お返しを贈る|답례 보내기',
 copied:'已複製連結|已复制链接|Link copied|Enlace copiado|Link copiado|リンクをコピーしました|링크 복사 완료',
 again:'再玩一次|再玩一次|Play again|Otra vez|Jogar de novo|もう一度|다시 하기',
 watch:'齒輪|齿轮|Gear|Rueda|Engrenagem|歯車|톱니',
 dom:'心心骨牌|爱心骨牌|Dominoes|Dominó|Dominó|ドミノ|도미노',
 bubble:'泡泡|泡泡|Pop|Burbuja|Bolha|ぷちっ|거품',
 gifts:'送份小禮物|送份小礼物|Playable gifts|Regalos para jugar|Presentes para jogar|遊べるギフト|놀이 선물',
 candle:'心意卡|心意卡|Wishes|Deseos|Desejos|お祝い|축하',
 happy:'生日快樂！|生日快乐！|Happy birthday!|¡Feliz cumpleaños!|Feliz aniversário!|お誕生日おめでとう！|생일 축하해!',
 thank:'多謝你呀！|谢谢你！|Thank you!|¡Gracias!|Obrigado!|ありがとう！|고마워!',
 think:'掛住你呀！|想你啦！|Thinking of you!|¡Pienso en ti!|Saudades de você!|元気にしてる？|보고 싶어!',
 music:'聲音卡|声音卡|Sound card|Postal sonora|Cartão sonoro|音のカード|소리 카드',
 day:'今日小遊戲|今日小游戏|Daily toy|Juego del día|Jogo do dia|今日の遊び|오늘의 놀이',
 clip:'整段短片|制作短片|Make a clip|Crear vídeo|Criar vídeo|動画を作る|영상 만들기',
 movie:'儲存短片|保存短片|Save video|Guardar vídeo|Salvar vídeo|動画を保存|영상 저장',
 photo:'儲存心意卡|保存心意卡|Save card|Guardar tarjeta|Salvar cartão|カードを保存|카드 저장',
 imageHint:'呢度整唔到短片。長撳張卡就可以儲存。|这里无法录制视频。长按图片即可保存卡片。|Video unavailable here. Hold or right-click the card to save it.|Aquí no se puede grabar vídeo. Mantén pulsada la tarjeta para guardarla.|Vídeo indisponível aqui. Segure a imagem para salvar o cartão.|ここでは録画できません。画像を長押しすると保存できます。|여기서는 영상을 만들 수 없어요. 카드를 길게 눌러 저장하세요.',
 shareFile:'分享檔案|分享文件|Share file|Enviar archivo|Enviar arquivo|ファイルを共有|파일 공유',
 openGift:'打開禮物|打开礼物|Open gift|Abrir regalo|Abrir presente|ギフトを開く|선물 열기',
 copyLink:'複製禮物連結|复制礼物链接|Copy gift link|Copiar enlace|Copiar link|リンクをコピー|선물 링크 복사',
 holdLink:'長撳複製連結|长按复制链接|Select and copy the link|Selecciona y copia el enlace|Selecione e copie o link|リンクを選択してコピー|링크를 선택해 복사하세요',
 ready:'準備緊…|准备中…|Getting ready…|Preparando…|Preparando…|準備中…|준비 중…',
 close:'返回|返回|Back|Volver|Voltar|戻る|돌아가기',
 sound:'聲音|声音|Sound|Sonido|Som|音|소리',
 play:'試聽|试听|Listen|Escuchar|Ouvir|試聴|미리 듣기',
 on:'開|开|On|Activado|Ligado|オン|켬',
 off:'關|关|Off|Desactivado|Desligado|オフ|끔',
 scenes:'迷你回憶|迷你回忆|Tiny memories|Mini recuerdos|Lembrancinhas|小さな思い出|작은 추억',
 layers:'揀兩把聲，再加一下點綴。|选两种声音，再加一个点缀。|Pick two textures and a finishing touch.|Elige dos texturas y un toque final.|Escolha dois sons e um toque final.|音を２つと仕上げの音を選ぼう。|두 가지 소리와 마무리 효과를 골라 봐.',
 water:'水聲|水声|Water|Agua|Água|水|물',foam:'泡泡|泡泡|Bubbles|Burbujas|Bolhas|泡|거품',brush:'輕擦|轻擦|Brush|Cepillo|Escova|ブラシ|솔질',tap:'輕敲|轻敲|Taps|Toques|Toques|トントン|톡톡',crunch:'鬆脆|清脆|Crunch|Crujido|Crocante|サクサク|바삭',metal:'金屬|金属|Metal|Metal|Metal|金属|금속',
 choose:'揀禮物|选择礼物|Choose a gift|Elige un regalo|Escolha um presente|ギフトを選ぶ|선물 고르기',
 fail:'未載入到，撳多次試吓。|加载失败，请再试一次。|Couldn’t load. Tap to retry.|No se pudo cargar. Inténtalo otra vez.|Toque para tentar de novo.|もう一度タップしてね。|다시 눌러 주세요.',
 chain:'連擊|连击|Chain|Racha|Sequência|コンボ|연속',
 mute:'靜音|静音|Mute|Silencio|Silenciar|消音|음소거',
 light:'開聲|开声|Sound on|Activar sonido|Ativar som|音をオン|소리 켜기'
};
const tr=(n,k)=>(copy[k]||'').split('|')[n]||k;
const types=['pop','gear','heart','wish','mix'],labels=['bubble','watch','dom','candle','music'];
const colours=['#ff5269','#ff943f','#ffcf33','#52d788','#38c7ed','#9185ff','#f77bd5'];
const tau=Math.PI*2,{sin,cos,max,min,abs,round,floor}=Math;
const clip=n=>min(1,max(0,n)),ease=n=>1-(1-clip(n))**3;
function toy(c,type,t,age,still=false,seed=0){
 const hit=age>=0,q=ease(age/.3),pulse=still?0:(sin(t*5)+1)/2;
 const fill=f=>{c.fillStyle=f;c.fill()},edge=(s,w)=>{c.strokeStyle=s;c.lineWidth=w;c.stroke()};
 function grad(x,y,X,Y,...colors){let g=c.createLinearGradient(x,y,X,Y);colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g}
 function disc(x,y,r,f,s,w=1){c.beginPath();c.arc(x,y,r,0,tau);if(f)fill(f);if(s)edge(s,w)}
 function rect(x,y,w,h,r,f,s,b=1){c.beginPath();c.roundRect(x,y,w,h,r);if(f)fill(f);if(s)edge(s,b)}
 function line(x,y,x1,y1,s,w){c.beginPath();c.moveTo(x,y);c.lineTo(x1,y1);edge(s,w)}
 function place(x,y,a,fn,z=1){c.save();c.translate(x,y);c.rotate(a);c.scale(z,z);fn();c.restore()}
 function heart(x,y,r,f){place(x,y,0,()=>{c.beginPath();c.moveTo(0,1);c.bezierCurveTo(-2,-.45,-.6,-1.6,0,-.6);c.bezierCurveTo(.6,-1.6,2,-.45,0,1);fill(f)},r)}
 function glow(x,y,r){
  disc(x,y,r+4+pulse*4,null,'#ffef7a',4);disc(x,y,r+1,null,'white',2.6);
  for(let i=0;i<8;i++)place(x,y,i*tau/8,()=>line(r+10,0,r+14+pulse*5,0,'#fffdd7',3))
 }
 function gear(x,y,r,a,gold=true){
  place(x,y,a,()=>{
   let color=gold?['#fff7bc','#ffbd44','#c1621e']:['#fcffff','#a0dee9','#4184bd'],g=grad(-r,-r,r,r,...color);
   for(let i=0;i<14;i++)place(0,0,i*tau/14,()=>rect(-r*.105,-r*1.12,r*.21,r*.4,2,g,'#543c39',1.4))
   disc(0,0,r*.9,g,'#61374a',1.5);disc(0,0,r*.74,'#223653','#fff7bc',2);
   for(let j=0;j<6;j++)place(0,0,j*tau/6,()=>line(0,0,0,r*.76,g,r*.13));
   disc(0,0,r*.29,g);disc(0,0,r*.14,'#29446a','#fff',1.8)
  })
 }
 c.save();c.lineCap=c.lineJoin='round';c.shadowColor='#00448855';c.shadowBlur=16;c.shadowOffsetY=9;
 if(type==='pop'){
  rect(20,13,340,354,44,'#2077a7','#fff',7);c.shadowColor='transparent';
  const k=20+seed%3;
  for(let j=0;j<7;j++){
   const y=43+j*48.6,b=colours[(j+seed)%7];
   rect(20,y-24,340,52,j===0?[32,32,0,0]:j===6?[0,0,32,32]:0,grad(20,y-25,20,y+29,'#ffffff',b,b));
   for(let i=0;i<6;i++){
    const x=57+i*53.1,idx=j*6+i;
    const a=idx===k?(hit?q:0):hit||still?1:ease((t-.24-.033*(j*6+(j%2?5-i:i)))/.16);
    const r=22-2*a;let g=c.createRadialGradient(x-6+a*9,y-12+a*30,0,x,y,r+1);
    g.addColorStop(0,a>.55?'#ffffffbd':'#fff');g.addColorStop(.46,b);g.addColorStop(1,a>.55?'#1b1b3799':'#68174388');
    disc(x,y+2,r+1,'#ffffff88');disc(x,y,r,g,'#54164244',1.5);
    if(a<.5){disc(x-8,y-10,4.1,'#ffffffeb');disc(x-2,y-14,1.8,'white')}
   }
  }
  if(!hit){const x=57+(k%6)*53.1;glow(x,188.8,21);heart(x,190,10,'white')}
 }else if(type==='gear'){
  const g=grad(20,20,335,310,'#fff7bc','#ffbf41','#b95b14','#ffec92');
  disc(190,157,142,g,'white',5);c.shadowColor='transparent';disc(190,157,124,'#203555','#813e25',4);
  for(let j=0;j<60;j++)place(190,157,j*tau/60,()=>line(0,-116,0,j%5?-111:-104,j%5?'#ccd5de':'#ffdf83',j%5?1.5:4));
  const turn=hit&&!still?max(0,age-.25)*1.3:0;
  gear(131,127,42,-turn);gear(240,102,30,-turn,false);gear(233,209,37,-turn,false);
  if(!hit)glow(190,156,42);
  line(190,157,181,90,'#fff2bf',6);line(190,157,238,145,'white',4);
  place(190,157,turn,()=>line(0,15,0,-94,'#ff635e',3));
  gear(190,337-181*q,36,turn+q*2);
  if(!hit){for(let j=0;j<3;j++)disc(190,236+18*j,4,'#fff');glow(190,337,35)}
 }else if(type==='heart'){
  disc(190,191,176,grad(0,0,290,328,'#2374bb','#163374'),'white',6);c.shadowColor='transparent';
  let n=42,top=hit?floor(clip(age/1.45)*n):-1;
  heart(190,185,hit?20+30*ease((age-1)/.5):20,'#ff6694');
  for(let i=0;i<n;i++){
   let a=i/n*tau+Math.PI,x=190+140*sin(a)**3,y=166-8.6*(13*cos(a)-5*cos(2*a)-2*cos(3*a)-cos(4*a));
   let done=i<=top;
   place(x,y,(done?1.25:0)+.35*sin(a),()=>{
    rect(-6,-17,13,31,4,'#12224e');
    rect(-6,-22,13,31,4,done?'#ff5381':colours[(floor(i/6)+seed)%7],'white',1.4);
    line(-4,-6,4,-6,'#fff9',1);disc(0,-13,2,'white');disc(0,1,1.8,'white')
   })
  }
  if(!hit)glow(190,309,20)
 }else if(type==='wish'){
  disc(190,190,167,grad(0,0,290,330,'#4f7bfb','#69227b'),'white',6);c.shadowColor='transparent';
  rect(57,285,266,21,10,'#40bfce','#fff',4);rect(80,181,220,105,18,grad(80,180,80,286,'#ff97a4','#ffd974','#ff9478'),'#fff',4);
  rect(81,236,218,14,3,'#fff2cb');rect(79,177,222,34,16,'#fff7db');
  for(let i=0;i<9;i++)rect(81+i*24.7,189,21,20+sin(i*5)*8,11,'#fff7db');
  rect(180,100,20,84,8,'#ff5377','white',3);
  for(let i=0;i<4;i++)line(184,117+i*18,196,110+i*18,'white',5);
  line(190,100,190,85,'#283044',3);
  if(!hit)glow(190,83,21);else{disc(190,74,42,'#ffee803e');place(190,85,.12*sin(still?0:t*6),()=>{c.beginPath();c.moveTo(0,-46);c.bezierCurveTo(-41,-4,8,14,14,-8);c.quadraticCurveTo(16,-21,0,-46);fill('#ffb631');disc(0,-9,8,'#fffce3')},q)}
  for(let i=0;i<3;i++)heart(125+i*65,264,9,'#ff5478')
 }else{
  disc(190,190,161,grad(20,30,300,300,'#1d7bd1','#182459'),'white',6);c.shadowColor='transparent';
  for(let i=0;i<52;i++)place(190,190,tau*i/52,()=>line(0,-75,0,-105-26*sin((still?0:t*5)+i*.62+seed),colours[i%7],7));
  disc(190,190,54,'white');if(hit)heart(190,194,30,'#ff496a');else{c.beginPath();c.moveTo(178,165);c.lineTo(215,190);c.lineTo(178,215);fill('#ff496a')}
 }
 if(hit&&!still&&age<1.36){
  let t=age;
  for(let j=0;j<55;j++){
   let a=j*2.4,x=190+cos(a)*(110+27*(j%8))*t,y=190+(sin(a)*160-250)*t+315*t*t;
   place(x,y,t*5+j,()=>{if(j%4)rect(-4,-8,8,16,3,colours[j%7]);else heart(0,0,10,'#ff6689')},1-clip(t-.32))
  }
 }
 c.restore()
}
const rootURL='https://dennis-nmlee.github.io/pocket-pop-v2/',qs=new URLSearchParams(typeof location==='object'?location.hash.slice(1):'');
const dayNumber=()=>floor(Date.now()/86400000),dailyType=()=>['pop','heart','gear','pop','wish','gear','heart'][dayNumber()%7];
const wishes=['happy','thank','think'],tones=['water','foam','brush','tap','crunch','metal'];
const $=id=>document.getElementById(id),el=(tag,cls,txt)=>{let e=document.createElement(tag);e.className=cls;if(txt)e.textContent=txt;return e};
let audio,session=0,voices=new Set(),buf=new Map(),assets='',current=null;
function stop(){
 session++;
 for(let a of voices)try{a.stop()}catch{}
 voices.clear()
}
async function readBytes(name){
 const ctrl=new AbortController(),timeout=setTimeout(()=>ctrl.abort(),6500);
 try{
  const r=await fetch(assets+name+'.mp3',{signal:ctrl.signal});
  if(!r.ok)throw Error('sound');
  return await r.arrayBuffer()
 }finally{clearTimeout(timeout)}
}
function startAudio(){
 try{
  if(!audio||audio.state==='closed'){
   try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch{}
   audio=new (window.AudioContext||window.webkitAudioContext)({latencyHint:'interactive'});buf.clear()}
  if(audio.state!=='running')audio.resume().catch(()=>{});
  return audio
 }catch{return null}
}
function load(name){
 if(buf.has(name))return buf.get(name);
 if(buf.size>3)buf.delete(buf.keys().next().value);
 let p=readBytes(name).then(data=>audio.decodeAudioData(data.slice(0))).catch(e=>{buf.delete(name);throw e});
 buf.set(name,p);return p
}
function voice(ctx,b,offset,d,vol,at,out,fade=.04){
 const src=ctx.createBufferSource(),amp=ctx.createGain();src.buffer=b;src.connect(amp);amp.connect(out);
 amp.gain.setValueAtTime(0,at);amp.gain.linearRampToValueAtTime(vol,at+min(d*.18,.012));amp.gain.setValueAtTime(vol,at+d-min(d*.45,fade));amp.gain.linearRampToValueAtTime(0,at+d);
 src.start(at,offset,d);voices.add(src);src.onended=()=>{voices.delete(src);amp.disconnect();src.disconnect()}
}
function drop(ctx,out,at,type='pop',v=.65){
 const o=ctx.createOscillator(),amp=ctx.createGain(),metal=type==='gear'||type==='heart',d=metal?.08:.19;
 o.type=metal?'triangle':'sine';o.frequency.setValueAtTime(metal?1370:740,at);o.frequency.exponentialRampToValueAtTime(metal?415:144,at+d*.46);
 amp.gain.setValueAtTime(.0001,at);amp.gain.linearRampToValueAtTime(.37*v,at+.003);amp.gain.exponentialRampToValueAtTime(.0001,at+d);
 o.connect(amp);amp.connect(out);o.start(at);o.stop(at+d+.01);voices.add(o);o.onended=()=>{voices.delete(o);amp.disconnect()}
}
function soundEffect(type,ctx,out,at){
 drop(ctx,out,at,type);
 let n=type==='heart'?27:type==='gear'?4:type==='wish'?3:1;
 for(let i=1;i<n;i++)drop(ctx,out,at+i*(type==='gear'?.28:type==='heart'?.053:.095),type,.28);
}
async function texture(recipe,out,ctx=audio,at,sz=3.8){
 const snap=session,[l,r,k]=recipe;
 let [a,b,accent]=await Promise.all([load('swipe'+l),load('swipe'+r),load('taps')]);
 if(snap!==session||!ctx||document.hidden)return;
 let t=at??ctx.currentTime+.03;
 voice(ctx,a,6*(r%4)+.14,sz,.53,t,out,.45);voice(ctx,b,6*((l+1)%4)+.14,sz-.45,.47,t+.35,out,.56);
 let [s,d]=cues[[3,19,32,42,61,75][k]];voice(ctx,accent,s+(accent.duration>41.85?.034:0),d,.57,t+sz-.52,out)
}
function mount(config={}){
 if(current)current();
 let {type,lang=0,light=false,mute=false,fromSite=false,onClose=()=>{},messages=0,seed=0,isDay=false,create=false}=config;
 assets=fromSite?'../../':'';
 let roundNo=0;
 const turns=Array.from({length:7},(_,i)=>['pop','gear','heart','wish','pop','heart','gear'][(seed+i)%7]);
 if(isDay)type=turns[0];
 let explicit=false,pendingMix=false,replying=false;
 const recipeKey='pocket.pop.v2.recipe.1';
 function readRecipe(){
  try{let r=localStorage.getItem(recipeKey);if(/^[0-5]{3}$/.test(r||''))return Array.from(r,Number)}catch{}
  return [0,2,1]
 }
 let recipe=config.recipe||(fromSite?[0,2,1]:readRecipe()),phase='toy',id=0,version=0,af=0,closing=false,tt=0,hit=-1,animator=null;
 const incoming={type,messages,recipe:recipe.slice()};
 function restore(){
  if(phase!=='choose'){choose();return}
  replying=false;create=false;type=incoming.type;messages=incoming.messages;recipe=incoming.recipe.slice();paintTop();done()
 }
 const ui=el(fromSite?'section':'dialog','ppg'),trn=k=>tr(lang,k),hero=new Image(),url=()=>rootURL+'g/'+type+'/#v=1&lang='+code[lang]+(type==='mix'?'&r='+recipe.join(''):type==='wish'?'&m='+messages:'');
 hero.src=assets+'birthday.webp';
 const popRoot=el('div','pp-inner'),top=el('div','pp-top'),body=el('div','pp-body');
 document.body.append(ui);ui.append(popRoot);popRoot.append(top,body);if(!fromSite)ui.showModal();
 function clear(){version++;pendingMix=false;cancelAnimationFrame(af);clearTimeout(id);animator?.();animator=null;stop();body.replaceChildren();body.classList.remove('pp-export');ui.scrollTop=0}
 const shut=()=>{if(closing)return;closing=true;clear();current=null;if(!fromSite)ui.close();ui.remove();onClose()};
 current=shut;
 ui.addEventListener('cancel',ev=>{ev.preventDefault();shut()});
 function btn(parent,label,cb,cl='pp-button'){let b=el('button',cl,label);b.type='button';b.onclick=cb;parent.append(b);return b}
 function select(parent,options,sel,cb,label){
  let a=el('select','pp-select');a.setAttribute('aria-label',label);
  options.forEach((v,j)=>{let o=el('option','',v);o.value=j;a.append(o)});a.selectedIndex=sel;a.onchange=()=>cb(a.selectedIndex);parent.append(a);return a
 }
 function title(k){body.append(el('div','pp-caption',trn(k)))}
 function change(){if(phase==='choose')choose();else if(phase==='done')done();else render()}
 function paintTop(){
  top.replaceChildren();ui.lang=tags[lang];
  if(fromSite){
   if(replying)btn(top,'‹ '+trn('close'),restore,'pp-control pp-back');
   document.title='Pocket Pop • '+trn(type);
   select(top,names,lang,j=>{explicit=true;lang=j;document.documentElement.lang=tags[j];paintTop();change()},'Language')
  }
  else btn(top,'‹ '+trn('close'),shut,'pp-control');
  let sound=btn(top,(mute?'◌ ':'♪ ')+trn(mute?'off':'on'),()=>{mute=!mute;stop();if(!mute)startAudio();paintTop();
   if(pendingMix){if(mute)done();else render()}
   if(fromSite)try{localStorage.setItem('pocket.pop.v2.gift.mute',String(mute))}catch{}},'pp-control');
  sound.setAttribute('aria-label',trn(mute?'light':'mute'));sound.setAttribute('aria-pressed',String(!mute))
 }
 async function copyGift(){
  const link=url(),turn=version;
  body.querySelector('.pp-copy')?.remove();
  const line=el('div','pp-copy');line.setAttribute('role','status');
  const parent=body.querySelector('.pp-options')||body;
  parent.append(line);
  try{
   await navigator.clipboard.writeText(link);
   if(turn!==version||!line.isConnected)return;
   line.textContent=trn('copied')+' ✓'
  }catch{
   if(turn!==version||!line.isConnected)return;
   const field=el('input','pp-url');field.value=link;field.readOnly=true;
   field.setAttribute('aria-label',trn('copyLink'));field.onclick=()=>field.select();
   line.append(el('span','',trn('holdLink')),field);field.focus();field.select()
  }
  if(parent===body)line.append(giftLink());
  line.scrollIntoView({block:'nearest'})
 }
 function giftLink(){
  const a=el('a','pp-control',trn('openGift')+' ↗');
  a.href=url();a.target='_blank';a.rel='noopener noreferrer';return a
 }
 async function send(){
  const turn=version,link=url(),data={title:'Pocket Pop',text:trn(type==='wish'?wishes[messages]:type),url:link};
  if(window.PocketPopShare){window.PocketPopShare(link);return}
  if(navigator.share)try{await navigator.share(data);return}catch(e){if(e.name==='AbortError')return}
  if(version===turn)return copyGift()
 }
 function choose(){
  clear();phase='choose';popRoot.classList.remove('pp-finish');title(replying?'chooseReply':'choose');const grid=el('div','pp-grid');body.append(grid);
  types.forEach((item,index)=>{
   let b=btn(grid,'',()=>{type=item;create=true;if(replying){if(item==='mix')recipe=readRecipe();paintTop()}render()},'pp-tile');
   let can=el('canvas','pp-small');can.width=can.height=380;toy(can.getContext('2d'),item,2,-1,true);b.append(can,el('span','',trn(labels[index])))
  })
 }
 function mixer(){
  let card=el('div','pp-mixer');body.append(card);card.append(el('div','',trn('layers')));let row=el('div','pp-layers');card.append(row);
  recipe.forEach((v,j)=>select(row,tones.map(trn),v,q=>{stop();recipe[j]=q;try{localStorage.setItem(recipeKey,recipe.join(''))}catch{}},trn('sound')+' '+(j+1)));
  btn(card,'▶  '+trn('play'),async ev=>{let b=ev.currentTarget;stop();if(mute){mute=false;paintTop()}let ctx=startAudio();if(!ctx){b.textContent=trn('fail');return}b.textContent=trn('ready');try{await texture(recipe,ctx.destination);b.textContent='▶  '+trn('play')}catch{b.textContent=trn('fail')}},'pp-control')
 }
 function done(){
  clear();phase='done';popRoot.classList.add('pp-finish');
  title(isDay?'finished':type==='wish'?wishes[messages]:'thanks');
  if(isDay)body.lastChild.textContent='7/7  ·  '+trn('finished');
  // Keep the finished toy visible while the reward art downloads.
  const spacer=el('div','pp-space');body.append(spacer);
  const tile=el('canvas','pp-final');tile.width=tile.height=760;
  const c=tile.getContext('2d');c.scale(2,2);toy(c,type,2,2,true,seed);spacer.append(tile);
  const showHero=()=>{if(phase==='done'&&spacer.isConnected&&hero.naturalWidth){
   tile.remove();hero.alt='';hero.className='pp-hero';spacer.append(hero)
  }};
  hero.onload=showHero;showHero();
  const tail=el('div','pp-tail');body.append(tail);
  if(fromSite)btn(tail,trn('go')+'  ›',()=>{location.assign('../../#play='+code[lang]+(explicit?'&select=1':'')+(mute?'&quiet=1':''))});
  else btn(tail,trn('again'),()=>{if(isDay){roundNo=0;type=turns[0]}render()});
  const row=el('div','pp-row');tail.append(row);
  if(fromSite)btn(row,'↻ '+trn('again'),render,'pp-control');
  if(fromSite&&!replying)btn(row,'♡ '+trn('reply'),()=>{replying=true;paintTop();choose()},'pp-control');
  else btn(row,'♡ '+trn(isDay?'lastToy':'share'),send,'pp-control');
  if(!window.PocketPopNative)btn(row,(videoFormat()?'▷ '+trn('clip'):'↓ '+trn('photo')),makeClip,'pp-control')
 }
 function render(){
  clear();phase='toy';popRoot.classList.remove('pp-finish');hit=-1;
  let badge=el('div','pp-mark',isDay?trn('day')+'  '+(roundNo+1)+'/7':'Pocket ');if(!isDay)badge.append(el('span','','Pop'));body.append(badge);
  if(type==='mix'&&create){mixer()}
  else{
   const tap=btn(body,'',respond,'pp-toy');tap.setAttribute('aria-label',trn(type));let can=el('canvas','pp-board');can.width=can.height=760;tap.append(can);
   const c=can.getContext('2d');c.scale(2,2);
   if(type==='gear'){
    tap.onpointerdown=e=>{try{tap.setPointerCapture(e.pointerId)}catch{}};
    tap.onpointerup=e=>{if(e.pointerType==='touch'||e.pointerType==='pen')respond()}
   }
   const begin=performance.now();function draw(ts){
    tt=(ts-begin)/1000;let age=hit<0?-1:tt-hit;c.clearRect(0,0,380,380);toy(c,type,tt,age,light,seed);
    if(!light&&!(hit>=0&&tt-hit>2))af=requestAnimationFrame(draw)
   }
   draw(begin);if(type==='wish'&&create)select(body,wishes.map(trn),messages,n=>messages=n,trn('candle'));else title(type==='pop'&&(!fromSite||replying)&&!isDay?'sendPop':type);
   async function respond(){
    if(hit>=0)return;
    const turn=version;hit=tt;window.PocketPopTouch?.('success');
    if(light){c.clearRect(0,0,380,380);toy(c,type,2,2,true,seed)}
    const ctx=mute?null:startAudio();
    if(!mute&&type==='mix'){
     const caption=body.querySelector('.pp-caption');pendingMix=true;
     caption.textContent=trn('ready');
     try{
      if(!ctx)throw Error('audio');
      await texture(recipe,ctx.destination);
      if(version!==turn)return;
      pendingMix=false;caption.textContent=trn(type)
     }catch{
      if(version===turn){render();body.querySelector('.pp-caption').textContent=trn('fail')}
      return
     }
    }else if(ctx)soundEffect(type,ctx,ctx.destination,ctx.currentTime+.008);
    if(version===turn)id=setTimeout(()=>{
     if(isDay&&roundNo+1<turns.length){type=turns[++roundNo];render()}else done()
    },type==='mix'&&!mute?4380:light&&mute?420:type==='heart'?1830:1220)
   }
  }
  if(create){btn(body,'♡  '+trn('share'),send);if(!fromSite||replying)btn(body,trn('choose'),choose,'pp-control')}
  else if(!fromSite&&!isDay)btn(body,trn('share'),send,'pp-control')
 }
 function makeClip(){
  clear();phase='clip';popRoot.classList.remove('pp-finish');body.classList.add('pp-export');
  const guard=version,format=videoFormat(),canvas=el('canvas','pp-film'),panel=el('div','pp-options');
  // 9:16, at most 15 frames/s. Reduce encoder pressure on mobile devices.
  canvas.width=format?540:720;canvas.height=format?960:1280;body.append(canvas,panel);
  const status=el('div','pp-caption',trn('ready')),controls=el('div','pp-row');
  status.setAttribute('role','status');panel.append(status,controls);
  btn(controls,'‹ '+trn('close'),done,'pp-control');
  let link,check,preview,finished=false;
  const obsolete=()=>guard!==version;
  function actions(blob,ext){
   if(obsolete()||finished)return;
   finished=true;controls.replaceChildren();
   const name='Pocket-Pop-'+type+'.'+ext;
   if(blob){
    const save=el('a','pp-button',trn(ext==='png'?'photo':'movie'));
    save.href=link;save.download=name;controls.append(save);
    if(navigator.share&&navigator.canShare&&window.File)try{
     const data={files:[new File([blob],name,{type:blob.type})]};
     if(navigator.canShare(data))btn(controls,trn('shareFile'),async()=>{
      try{await navigator.share(data)}catch(e){
       if(!obsolete()&&e.name!=='AbortError'){status.textContent=trn('fail');status.hidden=false}
      }
     },'pp-control')
    }catch{}
   }
   btn(controls,trn('copyLink'),copyGift,'pp-control');controls.append(giftLink());
   btn(controls,'‹ '+trn('close'),done,'pp-control')
  }
  function image(card){
   if(obsolete()||finished)return;
   status.hidden=false;
   if(!card){status.textContent=trn('fail');actions(null,'png');return}
   link=URL.createObjectURL(card);
   const img=el('img','pp-film pp-card');img.alt=trn(type);img.src=link;
   canvas.replaceWith(img);status.textContent=trn('imageHint');actions(card,'png')
  }
  function ready(blob,ext){
   if(obsolete())return;
   if(!blob||ext==='png'){image(blob);return}
   const vid=preview=el('video','pp-film');
   vid.controls=true;vid.playsInline=true;vid.muted=true;vid.preload='auto';
   let decided=false;
   function result(ok){
    if(decided||obsolete())return;
    decided=true;clearTimeout(check);
    if(ok){
     vid.currentTime=0;vid.muted=false;canvas.replaceWith(vid);status.hidden=true;
     actions(blob,ext);return
    }
    URL.revokeObjectURL(link);link=null;
    canvas.toBlob(image,'image/png')
   }
   vid.onerror=()=>result(false);
   vid.onloadedmetadata=()=>{
    if(decided||obsolete())return;
    if(!vid.videoWidth||vid.duration<6){result(false);return}
    if(!vid.requestVideoFrameCallback||!Number.isFinite(vid.duration)){result(true);return}
    const target=vid.duration-.42;
    // Verify the ending. A compositor can still have frame zero queued while seeking.
    vid.onseeked=()=>{
     if(decided||obsolete())return;
     vid.requestVideoFrameCallback((_,info)=>result(info.mediaTime>=target-.75))
    };
    vid.requestVideoFrameCallback((_,info)=>{if(info.mediaTime>=target-.75)result(true)});
    vid.currentTime=target
   };
   check=setTimeout(()=>result(false),4300);link=URL.createObjectURL(blob);vid.src=link;vid.load()
  }
  const cancel=movie(canvas,hero,type,seed,lang,messages,recipe,mute||!format?null:startAudio(),ready,format);
  animator=()=>{
   clearTimeout(check);cancel();
   if(preview){preview.pause();preview.removeAttribute('src');preview.load()}
   if(link)URL.revokeObjectURL(link)
  }
 }
 paintTop();if(!types.includes(type))choose();else render()
}
function standalone(){
 const host=$('pp-gift');if(!host)return;
 let saved={},muted=false;try{saved=JSON.parse(localStorage.getItem('pocket.pop.v2.story.1')||'{}')||{};muted=localStorage.getItem('pocket.pop.v2.gift.mute')==='true'}catch{}
 const l=max(0,code.indexOf(code.includes(saved.lang)?saved.lang:qs.get('lang'))),m=qs.get('m'),r=qs.get('r');
 const type=types.includes(host.dataset.toy)?host.dataset.toy:'pop';
 document.documentElement.lang=tags[l];document.title='Pocket Pop • '+tr(l,type);
 mount({type,lang:l,light:!!saved.light||matchMedia('(prefers-reduced-motion:reduce)').matches,mute:muted||saved.mode===0,fromSite:true,recipe:/^[0-5]{3}$/.test(r||'')?[...r].map(Number):undefined,messages:/^[0-2]$/.test(m||'')?Number(m):0})
}
window.Seaside={
 dismiss(){current?.()},
 label:tr,
 open(type,lang,light,mute,close){
  const day=type==='day';mount({type:day?dailyType():type,lang,light,mute,isDay:day,seed:day?dayNumber()%7:0,create:type==='mix',onClose:close})
 },
 album(n,l,names=[]){
  const imgs=['thumb4','thumb9','thumb14','mem-plate','mem-party'],ids=[4,9,14,19,25];
  return '<div class="pp-actions"><button data-do="gifts">♡ '+tr(l,'gifts')+'</button><button data-do="day">☀ '+tr(l,'day')+'</button></div>'+
   (n>=5?'<h3>'+tr(l,'scenes')+' · '+tr(l,'listen')+'</h3><div class="pp-mem">'+ids.map((j,i)=>n>=j+1?'<button aria-label="'+tr(l,'listen')+' · '+(names[i]||tr(l,'scenes')+' '+(i+1))+'" data-do="mem'+i+'"><img src="'+imgs[i]+'.webp" alt=""><span>♪</span></button>':'').join('')+'</div>':'')
 },
 draw:toy
};
if(typeof location!=='undefined'&&typeof document!=='undefined'){
 standalone();window.addEventListener('pocketpopactive',e=>{if(!e.detail)stop()});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
}
function videoFormat(){
 try{
  if(!window.MediaRecorder||!window.HTMLCanvasElement?.prototype.captureStream)return '';
  return ['video/mp4;codecs=avc1.42E01E,mp4a.40.2','video/webm;codecs=vp8,opus','video/mp4','video/webm'].find(v=>MediaRecorder.isTypeSupported(v))||''
 }catch{return ''}
}
// Deterministic, private replay. Only generated toy audio enters the clip.
function movie(canvas,hero,type,seed,lang,msg,recipe,ctx,complete,mime){
 const c=canvas.getContext('2d'),tap=type==='mix'?1.25:2.35;let recorder,raf,stream,timer,halt=false;
 c.scale(canvas.width/720,canvas.height/1280);
 function frame(t){
  const g=c.createLinearGradient(0,0,0,1280);g.addColorStop(0,'#038bf6');g.addColorStop(.58,'#56e5ee');g.addColorStop(1,'#08acd4');c.fillStyle=g;c.fillRect(0,0,720,1280);
  const done=t>(type==='mix'?5.4:4.5)&&hero.naturalWidth>0;
  if(done){c.drawImage(hero,-67,0,854,1280);for(let i=0;i<22;i++){c.fillStyle=colours[i%7];c.fillRect((i*139+t*38)%720,(i*287+t*150)%1280,10,18)}}else{
   for(let i=0;i<21;i++){c.strokeStyle='#ffffff4d';c.lineWidth=4;c.beginPath();c.arc(i*241%770,1300-((i*131+t*36)%1420),20+i%4*12,0,tau);c.stroke()}
   c.save();c.translate(18,235);c.scale(1.8,1.8);toy(c,type,t,t-tap,false,seed);c.restore()
  }
  c.textAlign='center';c.font='700 88px Pop,sans-serif';c.lineWidth=15;c.lineJoin='round';c.strokeStyle='#073674';c.fillStyle='white';
  const line=done?tr(lang,type==='wish'?wishes[msg]:'thanks'):'Pocket Pop';c.strokeText(line,360,165,643);c.fillText(line,360,165,643);
  c.fillStyle='#fffcef';c.beginPath();c.roundRect(42,1015,636,141,45);c.fill();
  c.fillStyle='#073674';c.font='700 46px Pop,sans-serif';c.fillText(done?'Pocket Pop':tr(lang,type==='wish'?wishes[msg]:type),360,1101,580)
  c.save();c.font='700 29px Pop,sans-serif';c.lineWidth=6;c.strokeStyle='#064575';c.fillStyle='#fff';
  const path='dennis-nmlee.github.io/pocket-pop-v2/g/'+type+'/'+(type==='mix'?'#r='+recipe.join(''):type==='wish'?'#m='+msg:'');
  c.strokeText(path,360,1210,638);c.fillText(path,360,1210,638);c.restore()
 }
 function finish(blob,ext){if(halt)return;cancel();complete(blob,ext)}
 function fallback(){
  if(halt)return;
  cancel();frame(2.24);
  try{canvas.toBlob(b=>complete(b,'png'),'image/png')}catch{complete(null,'png')}
 }
 function cancel(){
  if(halt)return;
  halt=true;clearTimeout(timer);cancelAnimationFrame(raf);
  try{if(recorder?.state==='recording')recorder.stop()}catch{}
  stream?.getTracks().forEach(t=>t.stop())
 }
 async function record(){
  try{
   if(!mime)return fallback();
   frame(0);
   if(type==='mix'&&ctx)await Promise.all([load('swipe'+recipe[0]),load('swipe'+recipe[1]),load('taps')]);
   if(halt)return;
   stream=canvas.captureStream(15);let mix;
   if(ctx){mix=ctx.createMediaStreamDestination();stream.addTrack(mix.stream.getAudioTracks()[0])}
   let draws=0;const data=[];recorder=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:1800000});
   recorder.ondataavailable=e=>{if(e.data?.size)data.push(e.data)};
   recorder.onerror=fallback;
   recorder.onstop=()=>{if(halt)return;if(!data.length||draws<40)return fallback();finish(new Blob(data,{type:mime.split(';')[0]}),mime.includes('mp4')?'mp4':'webm')};
   recorder.start();const ts=performance.now();
   if(mix){if(type==='mix')await texture(recipe,mix,ctx,ctx.currentTime+tap);else soundEffect(type,ctx,mix,ctx.currentTime+tap)}
   function loop(now){
    if(halt)return;const t=(now-ts)/1000;
    // Bound the work on slower phones so that the encoder can keep up with sound.
    if(now-(loop.last||0)>=65){frame(t);draws++;loop.last=now}
    if(t<7.35)raf=requestAnimationFrame(loop);else if(recorder.state==='recording')recorder.stop()
   }
   raf=requestAnimationFrame(loop)
  }catch{fallback()}
 }
 timer=setTimeout(fallback,13600);record();return cancel
}
})();
