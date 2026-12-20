// Desktop keeps all entries visible. Only the compact layout uses these controls.
function mobileButton(text, action) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = text;
  button.onclick = action;
  return button;
}

function mobileSections() {
  document.querySelectorAll('.mobile-controls:not(#hwx *)').forEach(el=>el.remove());
  function switchCards(selector,labels,selected) {
    const row=document.querySelector(selector);
    const cards=[...row.children];
    const controls=document.createElement('div');
    controls.className='mobile-controls choices';
    row.before(controls);
    function show(index) {
      cards.forEach((card,i)=>{
        card.classList.toggle('mobile-away',i!==index);
        controls.children[i].setAttribute('aria-pressed',String(i===index));
      });
    }
    cards.forEach((card,i)=>controls.append(mobileButton(labels[i],()=>show(i))));
    show(selected);
  }
  switchCards('.badiag',L({zh:['传统方式','使用 Robonix'],en:['Without Robonix','With Robonix']}),1);
  switchCards('.scen',[...document.querySelectorAll('.sc-case h3')].map(h=>h.textContent),0);
}
document.addEventListener('langchange',mobileSections);

// Late fonts and diagram sizing can move the destination after native fragment navigation.
const landingSection = document.getElementById(location.hash.slice(1));
if (landingSection?.matches('section')) {
  const initialHash = location.hash;
  const pending = new AbortController();
  for (const event of ['pointerdown','touchstart','wheel','keydown','hashchange']) {
    window.addEventListener(event,()=>pending.abort(),{once:true,passive:true,signal:pending.signal});
  }
  window.addEventListener('load',async()=>{
    await document.fonts.ready;
    requestAnimationFrame(()=>requestAnimationFrame(()=>{
      if (!pending.signal.aborted && location.hash===initialHash) landingSection.scrollIntoView();
      pending.abort();
    }));
  },{once:true});
}
