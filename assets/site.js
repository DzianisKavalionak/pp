'use strict';
const q=s=>document.querySelector(s), rows=[...document.querySelectorAll('[data-entry]')];
const count=q('#count'), input=q('#filter'), select=q('#kind'), msg=q('#status');
const fold=s=>s.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
function filter(){
 let n=0;
 for(const row of rows){
   const match=fold(row.innerText||row.textContent).includes(fold(input.value.trim()))&&(!select.value||row.dataset.entry===select.value);
   row.hidden=!match; if(match)n++;
 }
 count.textContent=n===rows.length?String(n):n+' / '+rows.length;
 q('#empty').hidden=n!==0;
}
input.addEventListener('input',filter);select.addEventListener('change',filter);
q('#tools').hidden=false;filter();
let timer;
const copy=q('#copy');
if(copy&&navigator.clipboard){
 copy.hidden=false;
 copy.addEventListener('click',async()=>{
   try{await navigator.clipboard.writeText(document.querySelector('link[rel=canonical]').href);msg.textContent='Link copied';}
   catch{msg.textContent='Copy this page’s address from your browser.';}
   clearTimeout(timer);timer=setTimeout(()=>{msg.textContent=''},2600);
 });
}