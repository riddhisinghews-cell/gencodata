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
// Resolve routes relative to the site, including GitHub Pages subdirectories.
(() => {
 const root = new URL('../', document.currentScript.src);
 document.querySelectorAll('header a[href$="#people"],footer a[href$="#people"]').forEach(a=>a.href=new URL('people/',root));
 const nav=document.querySelector('#navlinks');
 const links=[...nav.querySelectorAll(':scope > a')];
 const solutions=[...nav.querySelectorAll('#gmPanel .gmGrid a')];
 function refresh(){
   const page=location.pathname.slice(root.pathname.length).replace(/index[.]html$/,'').replace(/[/]$/,'');
   const hash=location.hash;
   const item=({about:links[1],pricing:links[2],people:solutions[0],crm:solutions[1]})[page]
    || (['#contact','#genco-sales'].includes(hash)?links[3]:
        hash.startsWith('#industr')?nav.querySelector('#indBtn'):
        hash==='#solutions'?nav.querySelector('#gmBtn'):
        solutions.find(a=>a.hash && a.hash===hash)||links[0]);
   nav.querySelectorAll('[aria-current]').forEach(el=>el.removeAttribute('aria-current'));
   item.setAttribute('aria-current',page||item===links[0]?'page':'location');
   nav.querySelector('#gmBtn').classList.toggle('current-section',!!item.closest('#gmPanel'));
 }
 refresh();
 addEventListener('hashchange',refresh);
})();
