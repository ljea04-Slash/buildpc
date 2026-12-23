function redirectContact(){
  if(location.hash==='#contacto')location.replace(document.getElementById('contact-link').href)
}
window.addEventListener('hashchange',redirectContact)
redirectContact()
const input=document.getElementById('q')
if(input){
 const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()
 function match(){
  const keys=norm(input.value).split(' ').filter(Boolean)
  let count=0
  for(const block of document.querySelectorAll('.topic')){
   let hits=0
   for(const item of block.querySelectorAll('details')){
    const text=norm(block.querySelector('h3').textContent+' '+item.textContent+' '+item.dataset.tags)
    item.hidden=!keys.every(key=>text.includes(key))
    if(!item.hidden)hits++
    item.open=keys.length>0&&!item.hidden
   }
   count+=hits
   block.hidden=hits===0
  }
  document.getElementById('count').textContent=keys.length?(count===1?'1 resultado':count+' resultados'):''
  document.getElementById('empty').hidden=count!==0
 }
 input.addEventListener('input',match)
 document.getElementById('reset').addEventListener('click',()=>{input.value='';match();input.focus()})
 if(input.value)match()
}

if(input){
 function reveal(){
  const item=document.getElementById(location.hash.slice(1))
  if(!item?.matches('.topic details'))return
  if(input.value){
   input.value=''
   input.dispatchEvent(new Event('input'))
  }
  item.open=true
  item.querySelector('summary').focus({preventScroll:true})
  item.scrollIntoView({block:'center'})
 }
 window.addEventListener('hashchange',reveal)
 for(const link of document.querySelectorAll('.quick a')){
  link.addEventListener('click',event=>{
   if(link.hash===location.hash&&!event.metaKey&&!event.ctrlKey&&!event.shiftKey){
    event.preventDefault()
    reveal()
   }
  })
 }
 reveal()
}
const address=document.getElementById('address')
if(address){
 const reason=document.getElementById('reason')
 const compose=document.getElementById('compose')
 const copy=document.getElementById('copy-mail')
 const status=document.getElementById('copy-status')
 function subject(){
  compose.href=address.href+'?subject='+encodeURIComponent('Soporte BuildPC'+(reason.value?' · '+reason.value:''))
 }
 document.getElementById('choose').hidden=false
 reason.addEventListener('change',subject)
 subject()
 if(window.isSecureContext&&navigator.clipboard?.writeText){
  copy.hidden=false
  copy.addEventListener('click',async()=>{
   try{
    await navigator.clipboard.writeText(address.textContent.trim())
    status.textContent='Dirección copiada.'
   }catch{
    const range=document.createRange()
    range.selectNodeContents(address)
    const selection=window.getSelection()
    selection?.removeAllRanges()
    selection?.addRange(range)
    status.textContent='Copia la dirección manualmente desde el enlace de arriba.'
   }
  })
 }
}
