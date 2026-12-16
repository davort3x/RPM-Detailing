'use strict';
const $=s=>document.querySelector(s), form=$('#request'),fields=form.elements, hero=$('.hero'), photo=$('#cover'), menu=$('#menu');
const frames=['craft.webp','lamborghini.webp','chrome.webp'],responsive=photo.srcset;
let index=0;
function slide(step){
 index=(index+step+frames.length)%frames.length;
 const mobile=$('#mobile-cover');if(mobile&&!index)mobile.media='(max-width:700px)';
 photo.srcset=index?'':responsive;photo.src=frames[index];
 if(mobile&&index)mobile.media='not all';
 hero.classList.toggle('alternate',index!==0);
 photo.alt=['Machine polishing a black convertible at RPM','Silver Lamborghini under palm trees','Classic chrome and tail lights by the water'][index];
 $('#num').textContent='0'+(index+1);
 $('.track i').style.transform='translateX('+index*100+'%)';
}
$('#next').onclick=()=>slide(1);$('#prev').onclick=()=>slide(-1);
function toggle(open){$('#links').classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open))}
menu.onclick=()=>toggle(menu.getAttribute('aria-expanded')!=='true');
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){toggle(false);menu.focus()}});
new IntersectionObserver(([entry])=>$('.dock').classList.toggle('show',!entry.isIntersecting)).observe(hero);
const clear=()=>$('#result').textContent='';
document.querySelectorAll('[data-service]').forEach(link=>link.onclick=()=>{fields.service.value=link.dataset.service;clear()});
function area(){
 let away=['Check boundary','Other stop on US 1'].includes(fields.area.value);
 fields.town.readOnly=!away;fields.town.value=away?'':fields.area.value;
 $('#hint').textContent=(fields.area.value==='Check boundary'?'Travel availability needs confirmation. ':'')+'Private preview · Review only. No information will be sent or stored.';
}
area();fields.area.onchange=area;
document.querySelectorAll('[data-area]').forEach(link=>link.onclick=()=>{fields.area.value=link.dataset.area;area();clear()});
form.oninput=()=>{clear();fields.phone.setCustomValidity('')};
form.onsubmit=e=>{
 e.preventDefault();
 const data=Object.fromEntries(new FormData(form));
 if(!/^[+() .0-9-]+$/.test(data.phone)||!/^\d{10,15}$/.test(data.phone.replace(/\D/g,''))){
 fields.phone.setCustomValidity('Enter a phone number with 10 to 15 digits.');fields.phone.reportValidity();return;
 }
 const summary=['Quote request preview',data.service+' · '+data.vehicle,data.town+(data.area==='Check boundary'?' · Check availability':''),data.customer+' · '+data.phone,data.notes,'Nothing sent. No appointment booked.'];
 $('#result').textContent=summary.filter(Boolean).join('\n');$('#result').focus();
};
const shots=Array.from(document.querySelectorAll('.shot')), viewer=$('#viewer');
let active=0, startX;
function displayPhoto(n){
 active=(n+shots.length)%shots.length;
 const img=shots[active].querySelector('img');
 $('#large').src=img.src;$('#large').alt=img.alt;
 $('#caption').textContent=(active+1)+' / '+shots.length+' · '+(shots[active].querySelector('span')?.firstChild.textContent.trim()||'Interior detailing');
}
shots.forEach((b,i)=>b.onclick=()=>{displayPhoto(i);viewer.showModal()});
$('#dismiss').onclick=()=>viewer.close();
$('#forward').onclick=()=>displayPhoto(active+1);
$('#backward').onclick=()=>displayPhoto(active-1);
viewer.onclick=e=>{if(e.target===viewer)viewer.close()};
viewer.onkeydown=e=>{if(e.key==='ArrowRight')displayPhoto(active+1);if(e.key==='ArrowLeft')displayPhoto(active-1)};
viewer.ontouchstart=e=>startX=e.touches[0].clientX;
viewer.ontouchend=e=>{let dx=e.changedTouches[0].clientX-startX;if(Math.abs(dx)>55)displayPhoto(active-Math.sign(dx))};
