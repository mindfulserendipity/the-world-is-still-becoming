// The album passes only the aggregate of the visitor's unpredicted movements.
if(parent!==window){
 const incoming=parent.albumInput||{}, energy=incoming.from?.energy||0
 window.albumTrace=()=>stays.slice(1,7).some(x=>x>.05)?{times:Array.from(stays.slice(1,7)),elapsed}:null
 let chinese=document.documentElement.lang.startsWith('zh')
 parent.albumPref?.(chinese)
 if(incoming.from){
  window.albumEnergy=energy*.56;petal=4+Math.round(energy*5)
  const a=el('enter').onclick, b=el('tour').onclick
  async function start(fn){await fn();hint(chinese?'上一个展览里的意外，改变了蜡盘的转速与花瓣的数量。':'Your unexpected movements set the spin of the disc and the number of petals.',5700)}
  el('enter').onclick=()=>start(a);el('tour').onclick=()=>start(b)
 }
 const check=()=>parent.albumPref?.(undefined,!muted)
 new MutationObserver(check).observe(el('sound'),{attributes:true,attributeFilter:['aria-pressed']})
 if(incoming.sound)el('sound').click()
}
