'use strict';
const $=s=>document.querySelector(s), form=$('#request'),fields=form.elements, hero=$('.hero'), photo=$('#cover'), menu=$('#menu');
const frames=['front.webp','seat.webp','rear.webp'],responsive=photo.srcset;
let index=0;
function slide(step){
 index=(index+step+frames.length)%frames.length;
 const mobile=$('#mobile-cover');if(mobile&&!index)mobile.media='(max-width:700px)';
 photo.srcset=index?'':responsive;photo.src=frames[index];
 if(mobile&&index)mobile.media='not all';
 hero.classList.toggle('alternate',index!==0);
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
