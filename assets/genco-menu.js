(()=>{
const b=document.querySelector('.menu'),n=document.querySelector('.links');b.addEventListener('click',()=>{const open=n.classList.toggle('open');b.setAttribute('aria-expanded',open)});n.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{n.classList.remove('open');b.setAttribute('aria-expanded','false')}));
function closeMobile(){n.classList.remove('open');b.setAttribute('aria-expanded','false')}

(()=>{
const desk=matchMedia('(min-width:1001px)'), menus=[...document.querySelectorAll('#gmDrop,#indDrop')];
let active=null,timer,hover=false;
function display(d,viaHover=false){
 clearTimeout(timer);active=d;hover=viaHover;
 for(const m of menus){m.lastElementChild.hidden=m!==d;m.firstElementChild.setAttribute('aria-expanded',String(m===d))}
}
for(const d of menus){
 const t=d.firstElementChild;
 d.onpointerenter=e=>{if(desk.matches&&e.pointerType==='mouse'){clearTimeout(timer);if(active!==d)display(d,true)}};
 d.onpointerleave=()=>{if(active===d&&hover)timer=setTimeout(()=>display(null),210)};
 t.onclick=e=>display(active===d&&!(hover&&e.detail)?null:d);
 d.querySelector('.dismiss').onclick=()=>{display(null);t.focus()};
}
document.addEventListener('click',e=>{if(!e.target.closest('.menu')&&(!active?.contains(e.target)||e.target.closest('a')))display(null)});
document.addEventListener('focusin',e=>{if(active&&!active.contains(e.target)&&!menus.some(m=>m.firstElementChild===e.target))display(null)});
document.addEventListener('keydown',e=>{if(active&&e.key==='Escape'){const t=active.firstElementChild;display(null);t.focus()}});
desk.onchange=()=>{display(null);closeMobile()};
document.addEventListener('click',e=>{if(!n.contains(e.target)&&!b.contains(e.target))closeMobile()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&n.classList.contains('open')){closeMobile();b.focus()}});
document.querySelector('.menu').addEventListener('click',()=>display(null));
})();

})();