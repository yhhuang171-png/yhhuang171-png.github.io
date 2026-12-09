(()=>{
 const claim=document.getElementById('claim');
 const check=document.getElementById('check-source');
 const panel=document.getElementById('source-panel');
 const close=document.getElementById('close-source');
 const status=document.getElementById('demo-status');
 if(!claim||!panel)return;
 function open(){panel.hidden=false;claim.setAttribute('aria-expanded','true');close.focus({preventScroll:true});panel.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'nearest'});}
 function hide(){panel.hidden=true;claim.setAttribute('aria-expanded','false');claim.focus({preventScroll:true});}
 claim.addEventListener('click',open);check.addEventListener('click',open);close.addEventListener('click',hide);
 document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!panel.hidden)hide();});
 document.querySelectorAll('[data-decision]').forEach(button=>button.addEventListener('click',()=>{const removed=button.dataset.decision==='removed';claim.textContent=removed?'[Outside hypothesis removed]':'the FDA benchmark for weight-management drugs. [Outside the paper]';status.textContent=removed?'Demo: the outside hypothesis was removed.':'Demo: the hypothesis was kept and labeled as outside the paper.';hide();}));
})();
