(() => {
  const root=document.querySelector('.showcase'), slides=root.querySelector('.slides');
  const play=root.querySelector('#show-play'), steps=root.querySelector('#show-steps');
  const features=[
    ["v1-2-0", "covers/v1-2-0.webp", "release"],
    ["v1-1-ccf-chinasoft", "img/feature/chinasoft.webp", "stage"],
    ["scis-2026", "img/feature/springer.webp", "journal"],
    ["v1-1-0", "img/s/guide.webp", "release"],
    ["tech-report-2026", "img/s/teaching.webp", "report"],
    ["v1-0-ccf-oscon", "articles/v1-0-ccf-oscon/01.webp", "cosc"],
    ["whitepaper-v0-1", "img/s/patrol.webp", "paper"]
  ];
  function headline(n){
    const title=L(n.t);
    if(LANG!=='zh')return title;
    return title.replace(' Science China Information Sciences', '<br>Science China<br>Information Sciences')
      .replace(' 在中国','<br>在中国').replace('新增多任务','新增<br>多任务')
      .replace('详解任务','详解<br>任务').replace('系统技术白皮书','系统<br>技术白皮书');
  }
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let current=0, paused=reduced.matches, visible=false, timer;
  const count=features.length+slides.children.length;
  const tr=pair=>pair[LANG==='zh'?0:1];
  function render(){
    slides.querySelectorAll('article.feature').forEach(el=>el.remove());
    const labels=[slides.querySelector('.incentive-hero h2').innerText.replace(/\s+/g,' ')];
    for (const [id,img,style] of features){
      const n=NEWS.find(n=>n.id===id);
      labels.push(L(n.t));
      slides.insertAdjacentHTML('beforeend',`<article class="feature ${style}" inert>
        <div class="wrap story">
          <div class="copy">
            <div class="kicker">${L(CATS[n.cat])} &nbsp; / &nbsp; ${n.date}</div>
            <h2>${headline(n)}</h2><p>${L(n.s)}</p>
            ${id==='v1-2-0'?`<div class="release-actions"><a href="#demo" class="btn" onclick="videoReady=true;vi=0;renderDemo();const v=document.getElementById('vid');v.muted=true;v.play().catch(()=>{});"><i data-lucide="play"></i>${tr(['观看视频','Watch video'])}</a>`:''}
            <a href="/news/${id}/" class="btn">${tr(['阅读全文','Read story'])}<i data-lucide="arrow-up-right"></i></a>
            ${id==='v1-2-0'?'</div>':''}
          </div>
          <div class="story-media${id==='v1-2-0'?' release-cover':''}">
            ${id==='v1-2-0'?'<span class="release-brand" aria-hidden="true">1.2</span>':''}
            <img draggable="false" src="${img}" alt="" decoding="async" loading="${labels.length<=2?'eager':'lazy'}">
        </div></div></article>`);
    }
    // Keep the introduction after the incentive and the latest release.
    slides.querySelector('article.feature').after(slides.querySelector('#hero'));
    labels.splice(2,0,'Robonix');
    steps.innerHTML=labels.map(()=>'<button type="button"></button>').join('');
    labels.forEach((label,i)=>{
      steps.children[i].setAttribute('aria-label',label);
      steps.children[i].onclick=()=>show(i,true);
    });
    root.querySelector('#show-prev').setAttribute('aria-label',tr(['上一页','Previous slide']));
    root.querySelector('#show-next').setAttribute('aria-label',tr(['下一页','Next slide']));
    show(current);
  }
  function schedule(){
    clearTimeout(timer);
    play.setAttribute('aria-label',paused?tr(['开始轮播','Play slideshow']):tr(['暂停轮播','Pause slideshow']));
    play.dataset.paused=paused;
    if(!paused && visible && !document.hidden) timer=setTimeout(()=>show(current+1),8000);
  }
  let moving=false, queued=null;
  function show(i,manual=false){
    if(moving && manual){queued=i;return}
    const before=current;
    const direction=Math.sign(i-before);
    if(manual) paused=true;
    current=(i+count)%count;
    [...slides.children].forEach((el,k)=>{
      el.inert=k!==current;
      el.style.visibility=k===current?'visible':'hidden';
      el.style.transform=k===current?'none':'translateX(110%)';
      steps.children[k].setAttribute('aria-current',String(k===current));
    });
    const upcoming=slides.children[(current+1)%count].querySelector('img');
    if(upcoming)upcoming.loading='eager';
    root.dataset.page=current;
    if(before!==current && !reduced.matches){
      const from=slides.children[before], to=slides.children[current];
      const timing={duration:580,easing:'cubic-bezier(.4,0,.2,1)'};
      moving=true;
      from.animate([{transform:'translateX(0)',visibility:'visible'},
        {transform:'translateX('+(-100*direction)+'%)',visibility:'visible'}],timing);
      to.animate([{transform:'translateX('+(100*direction)+'%)'},
        {transform:'translateX(0)'}],timing).finished.then(()=>{
          moving=false;
          if(queued!==null){const target=queued;queued=null;show(target,true)}
        });
    }
    schedule();
  }
  slides.addEventListener('mouseover',e=>{if(e.target.closest('a'))clearTimeout(timer)});
  slides.addEventListener('mouseout',e=>{if(e.target.closest('a'))schedule()});
  root.querySelector('#show-prev').onclick=()=>show(current-1,true);
  root.querySelector('#show-next').onclick=()=>show(current+1,true);
  play.onclick=()=>{paused=!paused;schedule()};
  root.addEventListener('keydown',e=>{
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
      e.preventDefault();
      if(slides.contains(e.target))play.focus({preventScroll:true});
      show(current+(e.key==='ArrowRight'?1:-1),true);
    }
  });
  slides.addEventListener('focusin',()=>{paused=true;schedule()});
  let start;
  slides.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0||e.target.closest('a'))return;
    start=[e.clientX,e.clientY];slides.setPointerCapture(e.pointerId);clearTimeout(timer);
  };
  slides.onpointercancel=()=>{start=null;schedule()};
  slides.onpointerup=e=>{
    if(!start)return;
    const dx=e.clientX-start[0],dy=e.clientY-start[1];start=null;
    if(Math.abs(dx)>44&&Math.abs(dx)>Math.abs(dy))show(current-Math.sign(dx),true);
    else schedule();
  };
  new IntersectionObserver(([e])=>{visible=e.isIntersecting;schedule()}).observe(root);
  document.addEventListener('visibilitychange',schedule);
  document.addEventListener('langchange',render);
})();
