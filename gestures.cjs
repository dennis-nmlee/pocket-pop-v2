'use strict'
module.exports = async ({p,f,ctx,apple,canvas,layout,report,tap,el,value,wait,check,shot,stage})=>{
  stage('sustained swipe')
  await wait(950)
  const cdp=apple?null:await ctx.newCDPSession(p)
  const [w,h]=layout,wide=h<=560&&w/h>=1.4
  const scale=wide?Math.min((w-2*Math.min(206,Math.max(119,w*.228)))/400,(h-14)/313):Math.min(w/400,h/610)
  let box=await canvas.boundingBox()
  const pointer=async(phase,x,y)=>{
    const a=w/2+(x-200)*scale,b=h/2+(y-210)*scale
    if(cdp)await cdp.send('Input.dispatchTouchEvent',{type:'touch'+phase,touchPoints:phase==='End'?[]:[{x:box.x+a*box.width/w,y:box.y+b*box.height/h,force:.7,id:1}]})
    else await canvas.evaluate((g,{phase,a,b})=>{
      const rect=g.getBoundingClientRect()
      g.dispatchEvent(new PointerEvent('pointer'+({Start:'down',Move:'move',End:'up'})[phase],{bubbles:true,clientX:rect.left+a,clientY:rect.top+b,pointerId:51,pointerType:'touch',isPrimary:true,buttons:phase==='End'?0:1}))
    },{phase,a,b})
  }
  const index=await f.evaluate(()=>window.__ppLiveQA.levels.length)
  const before=Date.now()
  await pointer('Start',100,225)
  while(Date.now()-before<7200){
    await pointer('Move',200+110*Math.sin((Date.now()-before)*.005),225)
    await wait(37)
  }
  await pointer('End',200,225)
  report.swipe=await f.evaluate(i=>{
    const {loops,taps,swipeMoves,levels}=window.__ppLiveQA
    const a=levels.slice(i+10)
    return {loops,trustedDown:taps,trustedMoves:swipeMoves,windows:a.length,peakDb:Math.max(-120,...a),quietWindows:a.filter(x=>x<=-70).length}
  },index)
  report.swipe.ms=Date.now()-before
  report.swipe.percent=parseInt(await value('#pct'))
  check(report.swipe.trustedDown>0&&(apple||report.swipe.trustedMoves>0)&&report.swipe.percent>(report.tapPercent||0),'swipe progress')
  check(report.swipe.loops>0&&report.swipe.windows>15&&report.swipe.peakDb>-65&&report.swipe.quietWindows<report.swipe.windows*.1,'sustained ASMR signal')
  await shot('swipe')
  stage('sound shelf')
  await tap('#pause')
  await tap('[data-do=samples]')
  report.sounds=await f.locator('[data-do^=cue]').count()
  report.domains=await f.locator('#panel h3').count()
  check(report.sounds===80&&report.domains===6,'80 sounds across six domains')
  await tap('[data-do=cue79]')
  await f.waitForFunction(()=>/seconds/.test(document.querySelector('#sampleStatus')?.textContent||''),null,{timeout:12000})
  await wait(800)
  report.metal=await value('#sampleStatus')
  report.previewDb=await f.evaluate(()=>Math.max(-120,...window.__ppLiveQA.levels.slice(-6)))
  check(/Metal clicks 13/.test(report.metal)&&report.previewDb>-70,'last preview signal')
  await shot('shelf')
  await tap('#sheet .close')
  await wait(500)
  stage('finish Car Wash')
  await canvas.scrollIntoViewIfNeeded()
  box=await canvas.boundingBox()
  for(let round=0;round<5 && (await value('#pct'))!=='100%';round++){
    await wait(310)
    await pointer('Start',26,96)
    for(let row=0;row<7;row++){
      const y=96+row*39
      for(let i=0;i<=9;i++)await pointer('Move',row%2?371-i*38:29+i*38,y)
      if((await value('#pct'))==='100%')break
    }
    await pointer('End',369,330)
    report.finishPercent=parseInt(await value('#pct'))
  }
  await el('[data-do=next]').waitFor()
  report.coins=parseInt(await el('#coins').textContent())
  check(report.finishPercent===100&&report.coins>=100,'Car Wash completion and banked coins')
  await shot('reward')
}
