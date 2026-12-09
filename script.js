(()=>{
 const demo=document.getElementById('sc-demo'); if(!demo)return;
 const grid=demo.querySelector('.sc-grid'),panel=document.getElementById('source-panel'),close=document.getElementById('close-source'),title=document.getElementById('sc-panel-title');
 const prog=document.getElementById('sc-progress'),res=document.getElementById('sc-results'),rows=document.getElementById('sc-rows'),reset=document.getElementById('sc-reset');
 const item=demo.querySelector('.sc-item[data-h="h2"]'),st=item.querySelector('[data-status]'),btn=item.querySelector('.sc-check');
 let cur=null;
 function open(h){cur=h;panel.hidden=false;grid.classList.add('open');title.textContent=h==='h1'?'Why it passed':'Review hypothesis';panel.querySelectorAll('[data-panel]').forEach(x=>x.hidden=x.dataset.panel!==h);close.focus({preventScroll:true});}
 function hide(){panel.hidden=true;grid.classList.remove('open');cur=null;}
 demo.querySelectorAll('[data-open]').forEach(b=>b.addEventListener('click',()=>open(b.dataset.open)));
 close.addEventListener('click',hide);document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden)hide();});
 const label={paper:'✓ Marked as from the paper',outside:'Outside source · labeled',removed:'✗ Removed'};
 const h1row='<div class="sc-row"><span class="chip sc-design">Implied by the study design</span><p><b>NoEffect = {0}</b> refuted ✓<br><small>Semaglutide changes body weight.</small></p></div>';
 panel.querySelectorAll('[data-decision]').forEach(b=>b.addEventListener('click',()=>{
  const d=b.dataset.decision; st.textContent=label[d]; st.className='sc-status '+d; item.classList.toggle('sc-struck',d==='removed'); btn.textContent='Change'; hide();
  prog.textContent='1 auto-passed · 1 reviewed.'; res.hidden=false; rows.innerHTML=h1row;
  if(d==='outside')rows.insertAdjacentHTML('beforeend','<div class="sc-row"><span class="chip sc-outside">Outside · FDA guidance</span><p><b>Ineffective = {n &lt; 5}</b> refuted ✓<br><small>The effect also clears the 5-point benchmark.</small></p></div>');
  if(d==='paper')rows.insertAdjacentHTML('beforeend','<div class="sc-row"><span class="chip">From the paper</span><p><b>Ineffective = {n &lt; 5}</b> refuted ✓<br><small>Reported as a finding about the paper, although the paper never states it.</small></p></div>');
  if(d==='removed')rows.insertAdjacentHTML('beforeend','<p class="sc-removed">H2 was removed. Results describe the paper only.</p>');
 }));
 reset.addEventListener('click',()=>{st.textContent='Waiting for review';st.className='sc-status';item.classList.remove('sc-struck');btn.textContent='Review';res.hidden=true;prog.textContent='1 auto-passed · 1 waiting for review. Lean results appear once every red or yellow hypothesis is resolved.';});
})();

document.addEventListener('click',function(e){var b=e.target.closest('.copy-email');if(!b)return;var t=b.getAttribute('data-copy'),st=b.parentNode.querySelector('.copy-status');function ok(){if(st){st.textContent='Copied!';setTimeout(function(){st.textContent=''},2000)}}function fb(){var a=document.createElement('textarea');a.value=t;a.style.position='fixed';a.style.opacity='0';document.body.appendChild(a);a.select();try{document.execCommand('copy');ok()}catch(x){if(st)st.textContent='Press Ctrl/Cmd+C'}document.body.removeChild(a)}if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(ok,fb)}else{fb()}});
