(() => {
  const root=document.querySelector('.showcase'), slides=root.querySelector('.slides');
  const play=root.querySelector('#show-play'), steps=root.querySelector('#show-steps');
  const features=[
    ['v1-1-ccf-chinasoft','img/feature/chinasoft.webp','stage',
      ['Robonix v1.1<br>在中国软件大会发布','Robonix v1.1 launches at CCF ChinaSoft 2026'],
      ['在天津举行的 2026 CCF 中国软件大会开幕式上，曹东刚代表 CCF 泛在操作系统开放社区和矽望开源社区发布了 Robonix v1.1。','On November 7 in Tianjin, Donggang Cao presented Robonix v1.1 at the opening ceremony on behalf of the CCF Ubiquitous OS Open Community and Syswonder.']],
    ['scis-2026','img/feature/springer.webp','journal',
      ['Robonix 论文发表于<br>Science China<br>Information Sciences','Science China Information Sciences publishes Robonix paper'],
      ['论文在期刊的 News &amp; Views 栏目上线，介绍了 Robonix 的系统架构，以及如何将模型和技能与机器人硬件解耦。','Published online on November 30 in the News &amp; Views section, the paper describes the design of Robonix and how it connects models, skills and hardware.']],
    ['v1-1-0','img/feature/hub.webp','release',
      ['Robonix v1.1 新增<br>多任务管理与流式执行','Robonix v1.1 adds multitasking and RTDL streaming'],
      ['新版执行器可以在模型生成完整任务程序前启动已就绪的步骤。本次更新还改进了建图与导航服务，并推出 Robonix Hub 和 Robonix Console。','The executor can start ready steps before the model finishes generating the task. The release also improves mapping and navigation and introduces Robonix Hub and Robonix Console.']],
    ['tech-report-2026','img/feature/report.webp','report',
      ['Robonix 技术报告详解<br>任务执行机制','Robonix technical report details task execution'],
      ['报告结合源码介绍了自然语言指令的执行流程。模型将用户目标写成 RTDL 程序，Pilot 逐步解析程序，Executor 调度已就绪的任务节点。','The report traces a natural language request through the source code. A model generates an RTDL program, Pilot parses it incrementally and Executor schedules ready nodes.']],
    ['v1-0-ccf-oscon','articles/v1-0-ccf-oscon/01.webp','cosc',
      ['Robonix v1.0<br>在中国开源大会发布','Robonix v1.0 released at the CCF China Open Source Conference'],
      ['8 月 15 日，Robonix 在重庆举行的中国开源大会上正式开源。北京大学信息技术高等研究院作为核心贡献单位参与了系统研发。','Robonix was released as open source on August 15 in Chongqing. The Advanced Institute of Information Technology, Peking University, was a core contributor.']],
    ['whitepaper-v0-1','img/feature/whitepaper.webp','paper',
      ['《具身智能操作系统<br>技术白皮书》发布','Whitepaper on operating systems for embodied AI released'],
      ['CCF 泛在操作系统开放社区发布了矽望社区编写的白皮书。白皮书梳理了具身智能软件开发面临的问题，并提出一种面向具身智能的操作系统设计。','Written by Syswonder and published by the CCF Ubiquitous OS Open Community, the whitepaper examines software development challenges and proposes an operating system design for embodied AI.']]
  ];
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let current=0, paused=reduced.matches, visible=false, timer;
  const count=features.length+1;
  const tr=pair=>pair[LANG==='zh'?0:1];
  function render(){
    slides.querySelectorAll('article').forEach(el=>el.remove());
    const labels=['Robonix'];
    for (const [id,img,style,title,desc] of features){
      const n=NEWS.find(n=>n.id===id);
      labels.push(L(n.t));
      slides.insertAdjacentHTML('beforeend',`<article class="feature ${style}" inert>
        <div class="wrap story">
          <div class="copy">
            <div class="kicker">${L(CATS[n.cat])} &nbsp; / &nbsp; ${n.date}</div>
            <h2>${tr(title)}</h2><p>${tr(desc)}</p>
            <a href="/news/${id}/" class="btn">${tr(['阅读全文','Read story'])}<i data-lucide="arrow-up-right"></i></a>
          </div>
          <div class="story-media">${style==='paper'?'<img class="inside" src="img/feature/inside.webp" alt="">':''}<img draggable="false" src="${img}" alt="" decoding="async" loading="${labels.length<=3?'eager':'lazy'}">
        </div></div></article>`);
    }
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
