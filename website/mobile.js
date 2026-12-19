// Desktop keeps all entries visible. Only the compact layout uses these controls.
function mobileButton(text, action) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = text;
  button.onclick = action;
  return button;
}

function pageCards(grid, size) {
  const cards = [...grid.children];
  if (cards.length <= size) return;
  const pages = Math.ceil(cards.length / size);
  let current = 0;
  const controls = document.createElement('div');
  controls.className = 'mobile-controls pager';
  const status = document.createElement('span');
  status.setAttribute('aria-live','polite');
  const back = mobileButton(L({zh:'上一页',en:'Previous'}),()=>show(current-1));
  const next = mobileButton(L({zh:'下一页',en:'Next'}),()=>show(current+1));
  controls.append(back,status,next);
  grid.after(controls);
  function show(page) {
    current = page;
    cards.forEach((card,i)=>card.classList.toggle('mobile-away',Math.floor(i/size)!==page));
    status.textContent = (current+1)+' / '+pages;
    back.disabled = current===0;
    next.disabled = current===pages-1;
  }
  show(0);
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
  const list=document.querySelector('.why ol');
  const more=mobileButton('',()=>toggle(list.classList.contains('mobile-away')));
  more.className='mobile-controls more';
  list.before(more);
  function toggle(open) {
    more.setAttribute('aria-expanded',String(open));
    more.textContent=open?L({zh:'收起解决方案 −',en:'Hide solutions −'}):L({zh:'查看四项解决方案 +',en:'Explore four solutions +'});
    list.classList.toggle('mobile-away',!open);
  }
  toggle(false);
  document.querySelectorAll('.logos').forEach(grid=>pageCards(grid,6));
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
