// 新闻数据。内容来自 syswonder.org 动态与论文报告页、GitHub Release；img 用原始来源的图，links 为参考链接。
const NEWS = [
  {id:'scis-2026',fig:'articles/scis-fig1.webp',date:'2026-11-30',cat:'paper',img:'covers/scis.webp',links:[{t:{zh:'论文主页（SciEngine）',en:'Paper (SciEngine)'},u:'https://www.sciengine.com/SCIS/doi/10.1007/s11432-026-5252-4'}],
   t:{zh:'Robonix 论文在 SCIENCE CHINA Information Sciences 发表',en:'Robonix paper published in SCIENCE CHINA Information Sciences'},
   s:{zh:'论文 Robonix: an agentic operating system for embodied artificial intelligence 以 NEWS &amp; VIEWS 形式在线发表（2026, 69(12): 227101），介绍了智能体式具身智能操作系统 Robonix 的设计。',en:'The paper “Robonix: an agentic operating system for embodied artificial intelligence” was published online as NEWS &amp; VIEWS (2026, 69(12): 227101). It describes the design of Robonix, an agentic operating system for embodied AI.'}},
  {id:'v1-1-ccf-chinasoft',date:'2026-11-07',cat:'conf',img:'covers/v1-1-ccf-chinasoft.webp',links:[{t:{zh:'公众号：Robonix v1.1 在 2026 CCF 中国软件大会发布',en:'WeChat: Robonix v1.1 at CCF ChinaSoft 2026'},u:'https://mp.weixin.qq.com/s/hoDV_YABeTwIjThtlv74AA'},{t:{zh:'公众号：Robonix：一种智能体式具身智能操作系统',en:'WeChat: Robonix, an agentic embodied AI OS'},u:'https://mp.weixin.qq.com/s/Ci-8ZLsULkUfX_v_IxNstA'},{t:{zh:'报告：Robonix 具身智能操作系统 v1.1（曹东刚）',en:'Slides: Robonix v1.1 (Donggang Cao)'},u:'files/20261107-robonix-cdg.pdf'},{t:{zh:'报告：Robonix：一种智能体式具身智能操作系统（韩喻泷）',en:'Slides: Robonix, an agentic embodied AI OS (Yulong Han)'},u:'files/20261107-robonix-hyl.pdf'},{t:{zh:'报告：具身智能系统软件体系的探索和开源实践（陈康）',en:'Slides: Exploring embodied AI system software (Kang Chen)'},u:'files/20261106-robonix-ck.pdf'}],
   t:{zh:'具身智能操作系统 Robonix v1.1 在 CCF 中国软件大会开源发布',en:'Robonix v1.1 released at CCF ChinaSoft 2026'},
   s:{zh:'在 2026 CCF 中国软件大会上，矽望社区发布了具身智能操作系统 Robonix v1.1，并预告将推出 Robonix 开源创新激励计划。韩喻泷作技术分享，介绍 Robonix v1.1 新特性。',en:'At CCF ChinaSoft 2026, the Syswonder community released Robonix v1.1 and previewed the Robonix Open Innovation Incentive. Yulong Han gave a talk on what is new in v1.1.'}},
  {id:'v1-1-0',date:'2026-11-05',cat:'release',img:'covers/v1.1.0.webp',links:[{t:{zh:'GitHub Release v1.1.0',en:'GitHub Release v1.1.0'},u:'https://github.com/syswonder/robonix/releases/tag/v1.1.0'}],
   t:{zh:'Robonix v1.1.0 发布',en:'Robonix v1.1.0 released'},
   s:{zh:'',en:''}},
  {id:'tech-report-2026',pdf:'files/20261104-robonix-detail.pdf',date:'2026-11-04',cat:'report',img:'covers/tr.webp',links:[{t:{zh:'报告下载',en:'Download'},u:'files/20261104-robonix-detail.pdf'}],
   t:{zh:'Robonix 技术报告：设计原理、RTDL 执行与源码实践',en:'Robonix technical report: design, RTDL execution and source walkthrough'},
   s:{zh:'',en:''}},
  {id:'v1-1-beta',date:'2026-10-01',cat:'release',img:'covers/v1.1.0-beta.1.webp',links:[{t:{zh:'GitHub Release v1.1.0-beta.1',en:'GitHub Release v1.1.0-beta.1'},u:'https://github.com/syswonder/robonix/releases/tag/v1.1.0-beta.1'}],
   t:{zh:'Robonix v1.1.0-beta.1 预发布',en:'Robonix v1.1.0-beta.1 pre-release'},
   s:{zh:'',en:''}},
  {id:'v1-0-ccf-oscon',date:'2026-08-15',cat:'conf',img:'covers/v1-0-ccf-oscon.webp',links:[{t:{zh:'公众号：Robonix 在 2026 CCF 中国开源大会正式发布',en:'WeChat: Robonix released at CCF COSC 2026'},u:'https://mp.weixin.qq.com/s/Vco2Lp38hQlzdNCJ_4eb2Q'},{t:{zh:'报告：具身智能操作系统 Robonix 原理与架构（陈康）',en:'Slides: Robonix principles and architecture (Kang Chen)'},u:'files/20260815-robonix-ck.pdf'}],
   t:{zh:'具身智能操作系统 Robonix v1.0 在 CCF 中国开源大会开源发布',en:'Robonix v1.0 open-sourced at CCF China Open Source Conference'},
   s:{zh:'矽望社区研发的具身智能操作系统 Robonix 在 2026 CCF 中国开源大会上宣布开源发布 v1.0 版本。',en:'Robonix, developed by the Syswonder community, released v1.0 as open source at the 2026 CCF China Open Source Conference.'}},
  {id:'ccf-oscon-forum',date:'2026-08-15',cat:'conf',img:'covers/ccf-oscon-forum.webp',links:[{t:{zh:'公众号：分论坛介绍',en:'WeChat: forum introduction'},u:'https://mp.weixin.qq.com/s/GPfMCB1U6LjSJbZkR3OL6A'},{t:{zh:'大会官网',en:'Conference website'},u:'https://chinaosc.ccf.org.cn'}],
   t:{zh:'2026 CCF 中国开源大会分论坛：Robonix 具身智能操作系统',en:'CCF COSC 2026 forum: Robonix embodied AI operating system'},
   s:{zh:'8 月 15 日，重庆山城国际会议中心。论坛主席曹东刚（北京大学）、张羽（西北工业大学）。梅宏院士、王怀民院士致辞，刘云浩院士作报告，陈康教授介绍 Robonix 原理与架构，并举行 Robonix 战略合作揭牌仪式。',en:'15 August, Chongqing. Chaired by Donggang Cao (Peking University) and Yu Zhang (Northwestern Polytechnical University), with addresses by academicians Hong Mei and Huaimin Wang, a keynote by academician Yunhao Liu, Kang Chen on the Robonix architecture, and the Robonix strategic partnership ceremony.'}},
  {id:'v1-0-0',date:'2026-08-14',cat:'release',img:'covers/v1.0.0.webp',links:[{t:{zh:'GitHub Release v1.0.0',en:'GitHub Release v1.0.0'},u:'https://github.com/syswonder/robonix/releases/tag/v1.0.0'}],
   t:{zh:'Robonix v1.0.0 发布',en:'Robonix v1.0.0 released'},
   s:{zh:'',en:''}},
  {id:'v0-1-rc1',date:'2026-05-15',cat:'release',img:'covers/v0.1-rc1.webp',links:[{t:{zh:'GitHub Release v0.1-rc1',en:'GitHub Release v0.1-rc1'},u:'https://github.com/syswonder/robonix/releases/tag/v0.1-rc1'}],
   t:{zh:'Robonix v0.1-rc1 预发布',en:'Robonix v0.1-rc1 pre-release'},
   s:{zh:'',en:''}},
  {id:'whitepaper-v0-1',date:'2026-01-29',cat:'report',img:'covers/whitepaper-v0-1.webp',links:[{t:{zh:'白皮书 PDF',en:'Whitepaper PDF'},u:'files/Syswonder_EAIOS_whitepaper-v0.1.pdf'},{t:{zh:'公众号：CCF 开源发展技术委员会',en:'WeChat: CCF Open Source Development Committee'},u:'https://mp.weixin.qq.com/s/bwhBaF-eplYMF_YonkyFaw'},{t:{zh:'公众号：泛在操作系统',en:'WeChat: Ubiquitous OS'},u:'https://mp.weixin.qq.com/s/wqoFFljtTtTNVpRNd4ZpRQ'}],
   t:{zh:'《具身智能操作系统技术白皮书 v0.1》发布',en:'Embodied AI Operating System Whitepaper v0.1 released'},
   s:{zh:'由矽望社区编写的白皮书由 CCF 泛在操作系统开放社区发布。白皮书梳理了当前具身智能软件系统开发中的问题，提出一种面向具身智能的新型操作系统设计。',en:'Written by the Syswonder community and published by the CCF Ubiquitous OS Open Community, the whitepaper reviews problems in today\'s embodied AI software and proposes a new operating system design for embodied AI.'}},
];
// Keep old bookmarks usable without a second page request.
if (location.pathname.endsWith('.html')) {
  const url = new URL(location.href);
  url.pathname = url.pathname.replace(/\/(?:index|news|papers)\.html$/, file =>
    file === '/index.html' ? '/' : file.slice(0,-5)+'/');
  if (url.pathname === '/news-item.html') {
    const id = url.searchParams.get('id') || NEWS[0].id;
    if (NEWS.some(item=>item.id===id)) {
      url.pathname = '/news/'+id+'/';
      url.searchParams.delete('id');
    } else location.replace('/news/');
  }
  if (url.href !== location.href) history.replaceState(history.state,'',url);
}
const CATS={event:{zh:'活动',en:'Event'},paper:{zh:'论文',en:'Paper'},report:{zh:'报告',en:'Report'},conf:{zh:'大会',en:'Conference'},release:{zh:'发布',en:'Release'}};

// 语言：用户手动切换过就用保存的，否则跟随系统语言
let LANG = localStorage.getItem('lang') || (/^zh/i.test((navigator.languages||[])[0]||navigator.language) ? 'zh' : 'en');
const L = o => (o && typeof o==='object') ? (o[LANG] ?? o.zh) : o;

function applyI18n(){
  document.documentElement.lang = LANG==='zh'?'zh-CN':'en';
  document.querySelectorAll('[data-zh]').forEach(el=>{ el.innerHTML = el.dataset[LANG]; });
  document.querySelectorAll('.lang').forEach(b=>{ b.innerHTML = `<i data-lucide="languages"></i><span>${LANG==='zh'?'EN':'中文'}</span>`; b.title = LANG==='zh'?'Switch to English':'切换到中文'; });
  const theme = document.querySelector('.theme select');
  theme.setAttribute('aria-label', LANG==='zh'?'外观':'Appearance');
  siteTheme.apply();
  document.dispatchEvent(new Event('langchange'));
}
function toggleLang(){ LANG = LANG==='zh'?'en':'zh'; localStorage.setItem('lang',LANG); applyI18n(); }

const HEADER = active => `
<header class="nav"><div class="wrap">
  <a class="logo" href="/"><img src="img/robonix-logo.svg" alt="Robonix"></a>
  <nav>
    <div class="section-links">
      <a href="/#why" data-zh="解决方案" data-en="Solutions"></a>
      <a href="/#architecture" data-zh="系统架构" data-en="Architecture"></a>
      <a href="/#scenarios" data-zh="应用场景" data-en="Scenarios"></a>
      <a href="/#demo" data-zh="演示视频" data-en="Demos"></a>
      <a href="/#hardware" data-zh="支持的硬件" data-en="Hardware"></a>
      <a href="/#team" data-zh="团队与社区" data-en="Community"></a>
    </div>
    <a href="https://book.robonix.ai/"><span data-zh="文档" data-en="Docs"></span><i data-lucide="arrow-up-right" class="ext"></i></a>
    <a href="https://packages.robonix.ai/"><span data-zh="软件包目录" data-en="Packages"></span><i data-lucide="arrow-up-right" class="ext"></i></a>
    <a href="https://hub.robonix.ai/" class="navhub"><i data-lucide="cloud"></i><span>Robonix Hub</span><i data-lucide="arrow-up-right" class="ext"></i></a>
    <a href="/news/" class="${active==='news'?'on':''}" data-zh="新闻" data-en="News"></a>
    <a href="/papers/" class="${active==='papers'?'on':''}" data-zh="论文与报告" data-en="Papers"></a>
  </nav>
  <div class="right">
    <a class="iconbtn" href="https://github.com/syswonder/robonix" aria-label="GitHub"><svg class="gh" viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg></a>
    <a class="iconbtn osredm" href="https://www.gitlink.org.cn/syswonder/robonix" aria-label="GitLink（镜像）" title="GitLink（镜像）"><img src="logos/gitlink.png" alt="GitLink"></a>
    <a class="iconbtn osredm" href="https://www.osredm.com/syswonder/robonix" title="红山开源（镜像）" aria-label="红山开源（镜像）"><img src="logos/osreadm_.svg" alt="红山开源"></a>
    <button class="iconbtn menu" aria-expanded="false" aria-label="menu"><i data-lucide="menu"></i></button>
    <label class="iconbtn theme">
      <i data-lucide="sun" aria-hidden="true"></i><i data-lucide="moon" aria-hidden="true"></i>
      <select onchange="siteTheme.choose(this.value)">
        <option value="system" data-zh="跟随系统" data-en="System"></option>
        <option value="light" data-zh="浅色" data-en="Light"></option>
        <option value="dark" data-zh="深色" data-en="Dark"></option>
      </select>
    </label>
    <button class="iconbtn lang" onclick="toggleLang()" aria-label="language"></button>
    <a class="btn dark sm" href="https://book.robonix.ai/"><span data-zh="快速开始" data-en="Get Started"></span><i data-lucide="arrow-right"></i></a>
  </div>
</div></header>`;

const FOOTER = `
<footer><div class="wrap">
  <div class="cols">
    <div class="footer-brand">
      <a href="/"><img src="img/robonix-logo.svg" alt="Robonix" height="32"></a>
      <p data-zh="开源的具身智能操作系统" data-en="An open-source operating system for embodied AI"></p>
    </div>
    <div><h4 data-zh="探索 Robonix" data-en="Explore"></h4>
      <a href="/#why" data-zh="解决方案" data-en="Solutions"></a><a href="/#architecture" data-zh="系统架构" data-en="Architecture"></a><a href="/#hardware" data-zh="支持的硬件" data-en="Hardware"></a><a href="/news/" data-zh="最新动态" data-en="News"></a></div>
    <div><h4 data-zh="开发者资源" data-en="Resources"></h4>
      <a href="https://book.robonix.ai/" data-zh="使用文档" data-en="Documentation"></a><a href="https://packages.robonix.ai/" data-zh="软件包目录" data-en="Package Catalog"></a><a href="https://ci-reports.robonix.ai/" data-zh="CI 报告" data-en="CI Reports"></a><a href="https://github.com/syswonder/template-rbnx" data-zh="模板仓库" data-en="Template Repository"></a></div>
    <div><h4 data-zh="参与社区" data-en="Community"></h4>
      <a href="https://github.com/syswonder/robonix"><svg class="gh" viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg><span>GitHub</span></a><a href="https://www.gitlink.org.cn/syswonder/robonix"><i data-lucide="git-branch"></i><span>GitLink</span></a><a href="https://github.com/syswonder/robonix/discussions"><i data-lucide="message-circle"></i><span data-zh="讨论区" data-en="Discussions"></span></a><a href="https://syswonder.org/"><i data-lucide="users"></i><span data-zh="矽望社区" data-en="Syswonder Community"></span></a></div>
  </div>
  <div class="copy">
    <span>© 2026 Syswonder Community</span>
    <a href="#" class="back-top"><span data-zh="返回顶部" data-en="Back to top"></span><i data-lucide="arrow-up"></i></a>
  </div>
</div></footer>`;

function mountChrome(active){
  document.getElementById('top').innerHTML = HEADER(active);
  const bottom = document.getElementById('bottom');
  bottom.innerHTML = FOOTER;
  bottom.querySelector('.back-top').href = location.pathname + location.search + '#';
  const filing = document.querySelector('.filing');
  if (filing) bottom.querySelector('.back-top').before(filing);
  applyI18n();
  // 导航栏：滚动后磨砂；首页滚过首屏按钮后才显示右上角“快速开始”
  const h=document.querySelector('header.nav'), hero=document.getElementById('hero');
  const menu=h.querySelector('.menu');
  function setMenu(open){
    document.body.classList.toggle('navopen',open);
    menu.setAttribute('aria-expanded',String(open));
  }
  menu.addEventListener('click',()=>setMenu(!document.body.classList.contains('navopen')));
  document.addEventListener('click',e=>{
    if(!menu.contains(e.target)) setMenu(false);
  });
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape' && document.body.classList.contains('navopen')){
      setMenu(false);
      menu.focus();
    }
  });
  if(hero){
    document.querySelectorAll('a[href^="/#"]').forEach(a=>a.setAttribute('href',a.hash));
  }
  const upd=()=>{h.classList.toggle('scrolled',scrollY>8);h.classList.toggle('past',!hero||hero.getBoundingClientRect().bottom<120);};
  addEventListener('scroll',upd,{passive:true}); upd();
}
// 30 天内发布的新闻标“新”
const isNew = n => (Date.now() - new Date(n.date)) < 30*864e5;
function thumb(n, compact=false) {
  if (!n.img) return '';
  const src = compact ? n.img.replace('covers/', 'thumbs/').replace(/\.jpg$/, '.webp') : n.img;
  return `background-image:url(${src})`;
}

// 图标：Lucide，页面内容变化后自动渲染新的图标
(function(){
  let q=false;
  const run=()=>{q=false; if(window.lucide && document.querySelector('i[data-lucide]')) lucide.createIcons({attrs:{'stroke-width':1.75}});};
  new MutationObserver(()=>{ if(!q){q=true;requestAnimationFrame(run);} }).observe(document.documentElement,{childList:true,subtree:true});
  addEventListener('load',run);
})();
