'use strict'
const fs=require('node:fs'),path=require('node:path')
const {webkit,chromium,devices}=require('playwright')
const engine=process.env.PP_ENGINE,apple=engine==='webkit',live=process.env.MODE==='live'
if(!['webkit','chromium'].includes(engine)) throw Error('engine')
const url=live?'https://dennis-nmlee.itch.io/pocket-pop-biscuits-birthday':'http://127.0.0.1:8912/wrapper.html'
const out=process.env.PP_OUT||'qa-live'
fs.mkdirSync(out,{recursive:true})
const report={engine,device:apple?'iPhone SE':'Pixel 5',target:live?'itch.io':'preflight',
  gestures:apple?'touch taps with synthetic pointer drags':'Chromium touch events',ok:false,failures:[]}
const file=n=>path.join(out,engine+'-'+n)
const save=()=>fs.writeFileSync(file('result.json'),JSON.stringify(report,null,2))
const check=(ok,k)=>{if(!ok)report.failures.push(k);save()}
const wait=t=>new Promise(r=>setTimeout(r,t))
let stage='launch',browser,p,f
const shot=name=>p.screenshot({path:file(name+'.jpg'),quality:78,timeout:5000})
const el=s=>f.locator(s).first()
const tap=async s=>el(s).tap()
const value=s=>el(s).innerText()
const hostOK=u=>live?/^https:\/\/[a-z0-9.-]+\.itch\.zone\//i.test(u):u.startsWith('http://127.0.0.1:8911/')
// Observe a parallel analyser off the game's final audio node. Never change the game mix.
function observeAudio(){
 const probe=window.__ppLiveQA={levels:[],tracks:0,loops:0,swipeMoves:0,taps:0}
 for(const name of ['pointerdown','pointermove'])document.querySelector('#game').addEventListener(name,e=>{
   if(e.isTrusted&&e.pointerType==='touch')probe[name==='pointermove'?'swipeMoves':'taps']++
 },{passive:true})
 const connect=AudioNode.prototype.connect,start=AudioBufferSourceNode.prototype.start
 AudioNode.prototype.connect=function(...args){
   const result=connect.apply(this,args),c=this.context
   if(args[0]===c.destination){
     const meter=c.createAnalyser();meter.fftSize=2048;connect.call(this,meter)
     const a=new Float32Array(meter.fftSize)
     setInterval(()=>{
       meter.getFloatTimeDomainData(a)
       let energy=0;for(const x of a)energy+=x*x
       probe.levels.push(c.state==='running'?Math.round(10*Math.log10(energy/a.length+1e-12)):-120)
     },50)
   }
   return result
 }
 AudioBufferSourceNode.prototype.start=function(...args){
   const result=start.apply(this,args)
   if(this.buffer?.duration>70)probe.tracks++
   if(this.loop&&this.buffer?.duration>5)probe.loops++
   return result
 }
}
async function load(reload){
 const t=Date.now()
 const opts={waitUntil:'domcontentloaded',timeout:30000}
 const response=await (reload?p.reload(opts):p.goto(url,opts))
 report[reload?'reloadStatus':'httpStatus']=response?.status()
 if(!response?.ok())throw Error('HTTP')
 if(live&&p.url().split(/[?#]/)[0].replace(/\/$/,'')!==url)throw Error('unexpected redirect')
 if(!reload&&live){
   report.donationPrompt=await p.locator('a[href$="/donate"]').count()>0||await p.getByText(/Support This Game/i).first().isVisible()
   report.comments=await p.locator('#comments').count()>0||await p.getByText(/Leave a comment|Log in .* to leave a comment/i).count()>0
   report.listingText=await p.getByText(/Biscuit wants a stick|Biscuit only wanted a stick/i).count()>0
   report.screenshots=await p.locator('.screenshot_list img, .screenshots img').count()
 }
 const launch=p.locator('.play_btn:visible, .load_iframe_btn:visible').or(p.getByText(/^(Run game|Play game|Tap to play|Play in browser|Launch game|Run anyway|Play anyway)$/i)).first()
 let launched=false;f=null
 for(let i=0;i<80;i++){
   if(/just a moment|verify you are human|access denied|attention required/i.test(await p.title()))throw Error('verification')
   if(live&&!launched&&await p.getByText(/not designed|not been designed|not optimized|may not work|not be compatible/i).first().isVisible())report.mobileWarning=true
   const frame=p.frames().find(fr=>hostOK(fr.url())&&!fr.isDetached()&&fr!==p.mainFrame())
   if(frame&&await frame.locator('#storyGo:enabled').isVisible().catch(()=>false)){f=frame;break}
   if(!launched&&await launch.isVisible()){
     launched=true;await launch.tap({timeout:6000})
   }
   await wait(250)
 }
 report.launchTap=launched
 if(!f){
   report.runPage=await p.getByText(/Run game|Play game|Tap to play/i).first().isVisible()
   throw Error('no visible player')
 }
 report[reload?'reloadMs':'listingToStartMs']=Date.now()-t
 if(!reload){
   report.hostedFrame=new URL(f.url()).hostname
   report.playerSize=await f.evaluate(()=>[innerWidth,innerHeight])
 }
 report.version=await f.locator('script[src]').evaluateAll(nodes=>{
   for(const s of nodes){
     const u=new URL(s.src)
     if(u.pathname.endsWith('/seaside.js'))return u.searchParams.get('v')
   }
 })
 if(report.version!=='33'||await f.locator('#coverExpand').count()!==1)throw Error('unexpected release')
 report.releaseConfirmed=true;save()
}
async function main(){
 browser=await (apple?webkit:chromium).launch()
 const ctx=await browser.newContext({...devices[report.device],hasTouch:true,isMobile:true,locale:'en-US',acceptDownloads:true})
 p=await ctx.newPage();p.setDefaultTimeout(9500)
 stage='listing and embedded player'
 await load(false)
 stage='start menu'
 await shot('opening')
 report.defaultLanguage=await f.evaluate(()=>document.documentElement.lang)
 check(report.defaultLanguage==='yue-Hant-HK','Cantonese start')
 await f.evaluate(observeAudio)
 await tap('#storyLang [data-language=en]')
 const t=Date.now();await tap('#storyGo')
 await el('#play:not([hidden]) #hint:not(:empty)').waitFor()
 report.startToHintMs=Date.now()-t
 check(await value('#title')==='Car Wash','English')
 stage='touch and soundtrack'
 const canvas=el('#game')
 await canvas.scrollIntoViewIfNeeded()
 const layout=await canvas.evaluate(e=>[e.clientWidth,e.clientHeight])
 await canvas.tap({position:{x:Math.round(layout[0]/2),y:Math.round(layout[1]/2)}})
 await wait(300)
 report.tapPercent=parseInt(await value('#pct'))
 check(report.tapPercent>0,'touch on car')
 await f.waitForFunction(()=>window.__ppLiveQA.tracks>0,null,{timeout:8500}).catch(()=>{})
 await wait(600)
 report.music=await f.evaluate(()=>({tracks:window.__ppLiveQA.tracks,db:Math.max(-120,...window.__ppLiveQA.levels.slice(-7))}))
 check(report.music.tracks>0&&report.music.db>-75,'music')
 stage='pause and languages'
 await tap('#pause');await shot('settings')
 report.languages=[]
 for(const code of ['zh','yue','es','pt','ja','ko','en']){
   await tap('#sheet [data-language='+code+']')
   report.languages.push([await f.evaluate(()=>document.documentElement.lang),await el('#title').textContent()])
 }
 check(new Set(report.languages.map(a=>a[0])).size===7&&new Set(report.languages.map(a=>a[1])).size===7,'seven languages')
 await tap('[data-do=music]')
 check(/Off/i.test(await value('[data-do=music]')),'music off')
 await tap('#sheet .close')
 await require('./gestures.cjs')({p,f,ctx,apple,canvas,layout,report,tap,el,value,wait,check,shot,stage:x=>{stage=x}})
 stage='reload and resume';await load(true)
 report.continueButton=await value('#storyGo')
 check(/Continue/.test(report.continueButton),'continue after reload')
 if(!/Continue/.test(report.continueButton))await tap('#storyLang [data-language=en]')
 await tap('#storyGo');await el('#play:not([hidden]) #hint:not(:empty)').waitFor()
 report.resumed=[await value('#title'),parseInt(await value('#coins'))]
 check(report.resumed[0]==='Tower Smash'&&report.resumed[1]===report.coins,'restored progress')
 await shot('resume')
 stage='display and gifts'
 await tap('#pause')
 check(await el('#expandGame').isVisible(),'in-game screen button')
 await tap('#expandGame')
 await f.waitForFunction(()=>document.fullscreenElement||document.webkitFullscreenElement||document.querySelector('.largeTab'),null,{timeout:3500}).catch(()=>{})
 if(await el('.largeTab').isVisible()){
   report.display='full tab offered'
   check(await el('.largeTab').getAttribute('href')==='https://dennis-nmlee.github.io/pocket-pop-v2/','safe new tab')
   await shot('fulltab')
   await tap('[data-do=pause]')
 }else if(await f.evaluate(()=>!!(document.fullscreenElement||document.webkitFullscreenElement))){
   report.display='fullscreen entered'
   await tap('#expandGame')
   await f.waitForFunction(()=>!document.fullscreenElement&&!document.webkitFullscreenElement)
   if(live){
     stage='itch.io restore after fullscreen exit'
     const restore=p.getByText('Restore game',{exact:true}).first()
     await restore.waitFor({state:'visible',timeout:2200}).catch(()=>{})
     if(await restore.isVisible()){
       await restore.tap()
       report.hostRestore=true
       await el('#sheet .close').waitFor()
       check(await value('#title')===report.resumed[0]&&parseInt(await value('#coins'))===report.coins,'restore from fullscreen')
       await shot('restored')
     }
   }
 }else{report.display='no response';check(false,'fullscreen or fallback')}
 await tap('#sheet .close')
 stage='export'
 await tap('#level');await tap('[data-do=gifts]');await tap('.pp-tile:nth-child(3)');await tap('.pp-toy')
 const exportButton='.pp-tail .pp-row .pp-control:last-child'
 report.exportLabel=await value(exportButton)
 await tap(exportButton)
 await el('.pp-options a[download]').waitFor({timeout:23000})
 report.export=await el('.pp-options a[download]').getAttribute('download')
 report.gift=await el('.pp-options a[target="_blank"]').getAttribute('href')
 check(report.gift.startsWith('https://dennis-nmlee.github.io/pocket-pop-v2/g/heart/'),'V2 only link')
 check(await el('.pp-options').getByText('Copy gift link').isVisible(),'copy link')
 if(report.export.endsWith('png')){
   await f.waitForFunction(()=>document.querySelector('.pp-card')?.naturalWidth>300)
   check(/Hold or right-click/.test(await value('.pp-options .pp-caption')),'image help')
 }else{
   await f.waitForFunction(()=>document.querySelector('video.pp-film')?.videoWidth>300)
   check(/\.(webm|mp4)$/.test(report.export),'video format')
 }
 await shot('gift')
 stage='download'
 const download=p.waitForEvent('download',{timeout:5500}).catch(()=>null)
 await tap('.pp-options a[download]')
 const item=await download
 report.downloadBytes=0
 if(item){
   const local=await item.path().catch(()=>null)
   if(local)report.downloadBytes=fs.statSync(local).size
   if(local&&report.downloadBytes){
     const header=fs.readFileSync(local).subarray(0,12).toString('hex')
     const format=header.startsWith('89504e470d0a1a0a')?'png':header.startsWith('1a45dfa3')?'webm':header.includes('66747970')?'mp4':'other'
     check(report.export.endsWith('.'+format),'export content type')
     report.downloadType=format
   }
   check(report.downloadBytes>1000&&item.suggestedFilename()===report.export,'valid export download')
 }else report.downloadState='browser did not expose a download'
 stage='copy gift link or select link manually'
 await el('.pp-options').getByText('Copy gift link').tap()
 await el('.pp-copy').waitFor()
 report.copyResult=await el('.pp-url').isVisible()?'selectable link':'clipboard'
 if(report.copyResult==='selectable link')check(await el('.pp-url').inputValue()===report.gift,'manual link')
 else check((await value('.pp-copy')).includes('✓'),'copied')
 stage='exit gifts'
 await tap('.ppg .pp-top button:first-child');await tap('#sheet .close')
 check(await value('#title')===report.resumed[0],'return from gift')
 report.ok=report.failures.length===0
}
main().catch(async e=>{
 report.failedAt=stage
 report.problem=e.message?.split('\n')[0]?.slice(0,85).replace(/https?:\/\/\S+/g,'[url]')
 report.line=e.stack?.match(/(?:itch-checks|gestures)\.cjs:\d+:\d+/g)?.slice(0,3)
 report.cause=['HTTP','verification','no visible player','unexpected release','unexpected redirect'].includes(e.message)?e.message:e.name
 if(f&&report.releaseConfirmed&&report.cause!=='verification')await shot('failure').catch(()=>{})
}).finally(async()=>{
 save();console.log(JSON.stringify(report))
 if(browser)await browser.close()
 if(!report.ok)process.exitCode=1
})
