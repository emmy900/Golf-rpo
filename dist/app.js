const $=s=>document.querySelector(s)
const menu=$('#menu'), links=$('#links')
menu.onclick=()=>menu.setAttribute('aria-expanded',links.classList.toggle('open'))
links.onclick=()=>menu.click()
const copy=$('#copy'), stories=[copy.innerHTML,'Pine Ridge brings golfers together for weekend rounds, junior lessons, and quiet evenings on the putting green.','Start with a few drives on the range, then try a nine-hole round or play the full course.']
document.querySelectorAll('.tabs button').forEach((b,i,all)=>b.onclick=()=>{
 all.forEach(t=>t.setAttribute('aria-pressed',t===b))
 copy.innerHTML=stories[i]
})
const faq=[
['How do I book a tee time?','Contact the club with your preferred day, start time, and number of players. Wait for confirmation before arriving.'],
['Do you have private coaches for beginners?','Yes. Ask for an introductory lesson covering grip, stance, and your first swing.'],
['Can I rent golf equipment?','Ask the golf shop to reserve a set when you arrange your round.'],
['Do I need to be a member to play?','Guests can request a visitor tee time through the club.'],
['What’s the dress code?','Wear a collared shirt, tailored shorts or trousers, and golf shoes with soft spikes.'],
['Where can I take junior lessons?','The academy offers junior coaching on the practice range. Include the player’s age and experience in your inquiry.']]
$('#questions').innerHTML=faq.map(([q,a],i)=>'<details '+(i?'':'open')+'><summary>'+q+'</summary><p>'+a+'</p></details>').join('')
const modal=$('dialog'), form=$('form')
document.querySelectorAll('main .cta,header .cta,.tags button,.grid button,.more,.mail').forEach(b=>b.onclick=()=>{
 const topic=b.querySelector('span')?.firstChild.textContent|| (b.closest('.tags')?b.textContent:b.closest('#shop')?'Club fitting':b.closest('#course')?'Playing lessons':b.closest('footer')?'Contact the club':'Membership')
 $('dialog h3').textContent=topic
 $('dialog p').textContent='Prepare a message for Pine Ridge. This preview copies your inquiry without sending it.'
 form.elements.message.value='I’d like to learn more about '+topic.toLowerCase()+'.'
 $('output').textContent=''
 modal.showModal()
})
$('#close').onclick=()=>modal.close()
form.onsubmit=async e=>{
 e.preventDefault()
 const message=form.elements.message.value+'\n'+form.elements.name.value
 try{await navigator.clipboard.writeText(message);$('output').textContent='Copied. No message was sent.'}
 catch{form.elements.message.value=message;form.elements.message.select();$('output').textContent='Copy the selected message manually.'}
}
