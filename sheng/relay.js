if(parent!==window){
 const incoming=parent.albumInput||{}
 if(incoming.from){
  const {gaps,notes}=incoming.from
  branch=(gaps.reduce((s,x,i)=>s+x*(i+1),0)+notes.length)%5
  bend=gaps.filter(Boolean).length/gaps.length
  phrase=notes.slice(-9);river=.08+.84*bend
  const old=go
  go=function(k){old(k);if(k===0&&!entries)toast(tr('Your silences have shaped the ink and the riverbed.','你的留白变成了纸上的分枝与河床。'),5000)}
 }
 window.albumTrace=()=>({rule,phrase:phrase.slice(),branch,bend,river})
 muted=!incoming.sound
 if(!muted)enable()
 const pref=()=>parent.albumPref?.(!!lang,sound)
 $('lang').addEventListener('click',pref)
 new MutationObserver(pref).observe($('sound'),{attributes:true,attributeFilter:['aria-pressed']})
}
