const clip=document.querySelector('video')
if(clip){
 const marks=Array.from(document.querySelectorAll('button[data-time]'))
 const jump=t=>{clip.currentTime=t;clip.play().catch(()=>{})}
 marks.forEach(b=>b.onclick=()=>jump(+b.dataset.time))
 const mark=()=>marks.forEach((b,i)=>b.setAttribute('aria-current',String(clip.currentTime>=+b.dataset.time&&(!marks[i+1]||clip.currentTime<+marks[i+1].dataset.time))))
 const fail=()=>{document.querySelector('.error').hidden=false;marks.forEach(b=>b.disabled=true)}
 clip.addEventListener('timeupdate',mark)
 clip.addEventListener('error',fail)
 mark()
 if(clip.error)fail()
 else if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&!navigator.connection?.saveData&&!document.hidden)clip.play().catch(()=>{})
 document.addEventListener('visibilitychange',()=>{if(document.hidden)clip.pause()})
}
if(self!==top)document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!document.fullscreenElement)parent.postMessage('et-close-film',location.origin)})
