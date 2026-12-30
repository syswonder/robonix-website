// 新闻数据。内容来自 syswonder.org 动态与论文报告页、GitHub Release；img 用原始来源的图，links 为参考链接。
const NEWS = [
  {id:'v1-2-0',"t": {"zh": "Robonix 1.2 发布", "en": "Robonix 1.2 Released"}, "s": {"zh": "Robonix 首次支持室外建图、定位与导航。室内建图可以从已有地图继续，新增的通用抓取技能能根据夹爪反馈确认物体是否抓稳。", "en": "Robonix now supports outdoor mapping, localization and navigation. Robots can extend existing indoor maps, and the new grasping skill uses gripper feedback to check for a secure hold."}, "date": "2026-12-29", "img": "covers/v1-2-0.webp", "cat": "release", "links": [{"t": {"zh": "GitHub v1.2.0 发布页", "en": "GitHub Release v1.2.0"}, "u": "https://github.com/syswonder/robonix/releases/tag/v1.2.0"}]},
  {id:'scis-2026',fig:'articles/scis-fig1.webp',date:'2026-11-30',cat:'coverage',img:'img/feature/springer.webp',links:[{t:{zh:'Springer 报道原文',en:'Springer Nature Link'},u:'https://link.springer.com/article/10.1007/s11432-026-5252-4'},{t:{zh:'报道原文（SciEngine）',en:'Article (SciEngine)'},u:'https://www.sciengine.com/SCIS/doi/10.1007/s11432-026-5252-4'}],
   t:{"zh": "Robonix 研究进展发表于 Science China Information Sciences", "en": "Science China Information Sciences reports on Robonix"},
   s:{"zh": "该刊在 News & Views 栏目刊发报道，介绍了 Robonix 具身智能操作系统的架构，以及系统如何将自然语言指令转化为机器人可执行的任务。", "en": "The News & Views article describes the architecture of Robonix and how a large language model, a task planner and an executor work together to carry out robot tasks."}},
  {id:'v1-1-ccf-chinasoft',date:'2026-11-07',cat:'conf',img:'covers/v1-1-ccf-chinasoft.webp',links:[{t:{zh:'公众号：Robonix v1.1 在 2026 CCF 中国软件大会发布',en:'WeChat: Robonix v1.1 at CCF ChinaSoft 2026'},u:'https://mp.weixin.qq.com/s/hoDV_YABeTwIjThtlv74AA'},{t:{zh:'公众号：Robonix：一种智能体式具身智能操作系统',en:'WeChat: Robonix, an agentic embodied AI OS'},u:'https://mp.weixin.qq.com/s/Ci-8ZLsULkUfX_v_IxNstA'},{t:{zh:'报告：Robonix 具身智能操作系统 v1.1（曹东刚）',en:'Slides: Robonix v1.1 (Donggang Cao)'},u:'files/20261107-robonix-cdg.pdf'},{t:{zh:'报告：Robonix：一种智能体式具身智能操作系统（韩喻泷）',en:'Slides: Robonix, an agentic embodied AI OS (Yulong Han)'},u:'files/20261107-robonix-hyl.pdf'},{t:{zh:'报告：具身智能系统软件体系的探索和开源实践（陈康）',en:'Slides: Exploring embodied AI system software (Kang Chen)'},u:'files/20261106-robonix-ck.pdf'}],
   t:{"zh": "Robonix v1.1 在中国软件大会发布", "en": "Robonix v1.1 presented at CCF ChinaSoft 2026"},
   s:{"zh": "在天津举行的 2026 CCF 中国软件大会开幕式上，曹东刚代表 CCF 泛在操作系统开放社区和矽望开源社区发布了 Robonix v1.1。", "en": "Donggang Cao presented Robonix v1.1 at the opening ceremony in Tianjin on behalf of the CCF Ubiquitous OS Open Community and the Syswonder community."}},
  {id:'v1-1-0',date:'2026-11-05',cat:'release',img:'covers/v1.1.0.webp',links:[{t:{zh:'GitHub Release v1.1.0',en:'GitHub Release v1.1.0'},u:'https://github.com/syswonder/robonix/releases/tag/v1.1.0'}],
   t:{"zh": "Robonix v1.1.0 新增多任务规划与流式执行", "en": "Robonix v1.1.0 adds multi-task planning and streaming execution"},
   s:{"zh": "v1.1.0 版本说明显示，Pilot 可在同一会话中管理多个任务。Executor 可在模型生成 RTDL 程序的过程中执行已就绪的步骤。", "en": "The v1.1.0 release notes describe how Pilot manages multiple tasks in one session and how Executor runs ready steps while the model is still generating the RTDL program."}},
  {id:'tech-report-2026',pdf:'files/20261104-robonix-detail.pdf',date:'2026-11-04',cat:'report',img:'covers/tr.webp',links:[{t:{zh:'报告下载',en:'Download'},u:'files/20261104-robonix-detail.pdf'}],
   t:{"zh": "Robonix 技术报告详解任务执行机制", "en": "Robonix technical report explains how robots execute tasks"},
   s:{"zh": "报告结合源码介绍了自然语言指令的执行流程。模型生成机器人任务描述语言（RTDL）程序，Pilot 逐步解析程序，Executor 调度已就绪的步骤。", "en": "The report traces a natural language request through the code. A model generates a program in RTDL, Pilot parses it incrementally and Executor schedules the steps that are ready to run."}},
  {id:'v1-1-beta',date:'2026-10-01',cat:'release',img:'covers/v1.1.0-beta.1.webp',links:[{t:{zh:'GitHub Release v1.1.0-beta.1',en:'GitHub Release v1.1.0-beta.1'},u:'https://github.com/syswonder/robonix/releases/tag/v1.1.0-beta.1'}],
   t:{"zh": "Robonix v1.1.0-beta.1 面向 Robonix Hub 邀测用户发布", "en": "Robonix v1.1.0-beta.1 released for the Robonix Hub private beta"},
   s:{"zh": "该预发布版本配合 Robonix Hub 邀请测试推出，受邀用户可通过网页控制台安装、配置和运行 Robonix。", "en": "This pre-release lets invited testers install, configure and run Robonix through the Robonix Hub web console."}},
  {id:'v1-0-ccf-oscon',date:'2026-08-15',cat:'conf',img:'covers/v1-0-ccf-oscon.webp',links:[{t:{zh:'公众号：Robonix 在 2026 CCF 中国开源大会正式发布',en:'WeChat: Robonix released at CCF ChinaOSC 2026'},u:'https://mp.weixin.qq.com/s/Vco2Lp38hQlzdNCJ_4eb2Q'},{t:{zh:'报告：具身智能操作系统 Robonix 原理与架构（陈康）',en:'Slides: Robonix principles and architecture (Kang Chen)'},u:'files/20260815-robonix-ck.pdf'}],
   t:{"zh": "Robonix v1.0 在中国开源大会亮相", "en": "Robonix v1.0 open-sourced at CCF ChinaOSC 2026"},
   s:{"zh": "在重庆举行的 2026 CCF 中国开源大会上，矽望开源社区组织研发的 Robonix v1.0 在 CCF 泛在操作系统开放社区正式开源。", "en": "At the China Open Source Conference in Chongqing, the CCF Ubiquitous OS Open Community announced the open-source release of Robonix v1.0, developed by the Syswonder community."}},
  {id:'ccf-oscon-forum',date:'2026-08-15',cat:'conf',img:'covers/ccf-oscon-forum.webp',links:[{t:{zh:'公众号：分论坛介绍',en:'WeChat: forum introduction'},u:'https://mp.weixin.qq.com/s/GPfMCB1U6LjSJbZkR3OL6A'},{t:{zh:'大会官网',en:'Conference website'},u:'https://chinaosc.ccf.org.cn'}],
   t:{"zh": "2026 CCF 中国开源大会 Robonix 分论坛议程", "en": "Robonix forum program at CCF ChinaOSC 2026"},
   s:{"zh": "分论坛定于 8 月 15 日在重庆举行，议题包括如何统一模型、技能与机器人本体的接口，以及如何降低跨平台适配成本。", "en": "The August 15 forum in Chongqing was scheduled to cover common interfaces for models, skills and robots, and ways to reduce the work of porting software across platforms."}},
  {id:'v1-0-0',date:'2026-08-14',cat:'release',img:'covers/v1.0.0.webp',links:[{t:{zh:'GitHub Release v1.0.0',en:'GitHub Release v1.0.0'},u:'https://github.com/syswonder/robonix/releases/tag/v1.0.0'}],
   t:{"zh": "Robonix 首个正式版本 v1.0.0 发布", "en": "Robonix v1.0.0 marks the first official release"},
   s:{"zh": "Robonix 发布首个正式版本。版本说明提供了开发文档和软件包目录的访问入口。", "en": "The first official release of Robonix includes links to the developer documentation and the package catalog."}},
  {id:'v0-1-rc1',date:'2026-05-15',cat:'release',img:'covers/v0.1-rc1.webp',links:[{t:{zh:'GitHub Release v0.1-rc1',en:'GitHub Release v0.1-rc1'},u:'https://github.com/syswonder/robonix/releases/tag/v0.1-rc1'}],
   t:{"zh": "Robonix 发布候选版本 v0.1-rc1", "en": "Robonix v0.1-rc1 release candidate now available"},
   s:{"zh": "该候选版本按系统架构重组了代码，修复了部分线程安全问题，并增加了节点参数支持。", "en": "This release candidate reorganizes the code around the system architecture, fixes thread safety issues and adds support for node parameters."}},
  {id:'whitepaper-v0-1',date:'2026-01-29',cat:'report',img:'covers/whitepaper-v0-1.webp',links:[{t:{zh:'白皮书 PDF',en:'Whitepaper PDF'},u:'https://robonix.cn/_robonix/media/migration-1222/syswonder/Syswonder_EAIOS_whitepaper-v0.1.pdf'},{t:{zh:'公众号：CCF 开源发展技术委员会',en:'WeChat: CCF Open Source Development Committee'},u:'https://mp.weixin.qq.com/s/bwhBaF-eplYMF_YonkyFaw'},{t:{zh:'公众号：泛在操作系统',en:'WeChat: Ubiquitous OS'},u:'https://mp.weixin.qq.com/s/wqoFFljtTtTNVpRNd4ZpRQ'}],
   t:{"zh": "《具身智能操作系统技术白皮书》发布", "en": "CCF community releases white paper on operating systems for embodied AI"},
   s:{"zh": "CCF 泛在操作系统开放社区发布了由矽望开源社区组织编写的白皮书。白皮书分析了具身智能软件开发面临的问题，并提出了操作系统设计方案。", "en": "The CCF Ubiquitous OS Open Community released a white paper prepared by the Syswonder community. It examines challenges in embodied AI software development and proposes an operating system design."}},
];
// Keep old bookmarks usable without a second page request.
if (location.pathname.endsWith('.html')) {
  const url = new URL(location.href);
  url.pathname = url.pathname.replace(/\/(?:index|news|papers|incentive)\.html$/, file =>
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
const CATS={event:{zh:'活动',en:'Event'},coverage:{zh:'报道',en:'Coverage'},report:{zh:'报告',en:'Report'},conf:{zh:'大会',en:'Conference'},release:{zh:'发布',en:'Release'}};

// Both sites use the browser preference unless the visitor chose a language.
function preferredLanguage(){
  try {
    const saved=localStorage.getItem('lang');
    if(saved==='zh'||saved==='en')return saved;
  } catch {}
  return /^zh/i.test(navigator.languages?.[0]||navigator.language) ? 'zh' : 'en';
}
let LANG=preferredLanguage();
const L = o => (o && typeof o==='object') ? (o[LANG] ?? o.zh) : o;

function applyI18n(){
  document.documentElement.lang = LANG==='zh'?'zh-CN':'en';
  document.querySelectorAll('[data-zh]').forEach(el=>{ el.innerHTML = el.dataset[LANG]; });
  document.querySelectorAll('.lang').forEach(b=>{ b.innerHTML = `<i data-lucide="languages"></i><span>${LANG==='zh'?'EN':'中文'}</span>`; b.title = LANG==='zh'?'Switch to English':'切换到中文'; });
  siteTheme.apply();
  document.dispatchEvent(new Event('langchange'));
}
function toggleLang(){
  LANG=LANG==='zh'?'en':'zh';
  try { localStorage.setItem('lang',LANG); } catch {}
  applyI18n();
}

async function suggestMainlandSite(){
  if(!/^(www\.)?robonix\.ai$/.test(location.hostname))return;
  const key='robonix.mainlandDismissed';
  try { if(sessionStorage.getItem(key))return; } catch {}
  try {
    const response=await fetch('https://robonix.cn/region.json',{
      credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store'
    });
    if(!response.ok||(await response.json())?.cn!==true)return;
  } catch { return; }

  const notice=document.createElement('div');
  notice.className='mainland-suggestion';
  notice.setAttribute('role','status');
  notice.innerHTML='<div><span></span> <a rel="noreferrer"></a></div><button type="button">×</button>';
  const link=notice.querySelector('a'),close=notice.querySelector('button');
  function updateLink(){
    link.href='https://robonix.cn'+location.pathname+location.search+location.hash;
  }
  function translate(){
    notice.querySelector('span').textContent=L({zh:'在中国大陆访问时，国内站可能更快。',en:'In mainland China, our local site may load faster.'});
    link.textContent=L({zh:'前往 robonix.cn',en:'Visit robonix.cn'});
    close.setAttribute('aria-label',L({zh:'关闭提示',en:'Dismiss suggestion'}));
  }
  translate();
  updateLink();
  document.addEventListener('langchange',translate);
  window.addEventListener('hashchange',updateLink);
  link.addEventListener('click',updateLink);
  close.addEventListener('click',()=>{
    try { sessionStorage.setItem(key,'1'); } catch {}
    document.removeEventListener('langchange',translate);
    window.removeEventListener('hashchange',updateLink);
    notice.remove();
  });
  document.body.append(notice);
}

const HEADER = active => `
${active==='incentive'?'':`<a class="topbar" href="https://hub.robonix.cn/events/incentive"><div class="wrap">
  <i data-lucide="trophy" aria-hidden="true"></i>
  <div class="tx"><span data-zh="Robonix 具身智能开源创新激励计划" data-en="Robonix Open Innovation Incentive"></span>
    <span class="registration-status" data-zh="报名进行中" data-en="Registration open"></span>
  </div>
  <span class="mo"><span data-zh="立即报名" data-en="Apply now"></span><i data-lucide="arrow-right" aria-hidden="true"></i></span>
</div></a>`}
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
    <a href="/incentive/" class="navinc${active==='incentive'?' on':''}"><i data-lucide="trophy" aria-hidden="true"></i><span data-zh="激励计划" data-en="Incentive"></span></a>
  </nav>
  <div class="right">
    <a class="iconbtn" href="https://github.com/syswonder/robonix" aria-label="GitHub"><svg class="gh" viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg></a>
    <a class="iconbtn osredm" href="https://www.gitlink.org.cn/syswonder/robonix" aria-label="GitLink（镜像）" title="GitLink（镜像）"><img src="logos/gitlink.png" alt="GitLink"></a>
    <a class="iconbtn osredm" href="https://www.osredm.com/syswonder/robonix" title="红山开源（镜像）" aria-label="红山开源（镜像）"><img src="logos/osreadm_.svg" alt="红山开源"></a>
    <button class="iconbtn menu" aria-expanded="false" aria-label="menu"><i data-lucide="menu"></i></button>
    <button class="iconbtn theme" type="button" onclick="siteTheme.toggle()">
      <i data-lucide="sun" aria-hidden="true"></i><i data-lucide="moon" aria-hidden="true"></i>
    </button>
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
      <a href="https://github.com/syswonder/robonix"><svg class="gh" viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg><span>GitHub</span></a><a href="https://www.gitlink.org.cn/syswonder/robonix"><i data-lucide="git-branch"></i><span>GitLink</span></a><a href="https://github.com/syswonder/robonix/discussions"><i data-lucide="message-circle"></i><span data-zh="讨论区" data-en="Discussions"></span></a><a href="https://syswonder.org/"><i data-lucide="users"></i><span data-zh="矽望泛在操作系统开源社区" data-en="Syswonder Community"></span></a></div>
  </div>
  <div class="copy">
    <span>© 2026 Syswonder Community</span>
    <a href="#" class="back-top"><span data-zh="返回顶部" data-en="Back to top"></span><i data-lucide="arrow-up"></i></a>
  </div>
</div></footer>`;

function mountChrome(active){
  document.getElementById('top').innerHTML = HEADER(active);
  const bottom = document.getElementById('bottom');
  const filing = document.querySelector('.filing');
  bottom.innerHTML = FOOTER;
  bottom.querySelector('.back-top').href = location.pathname + location.search + '#';
  if (filing) bottom.querySelector('.back-top').before(filing);
  applyI18n();
  suggestMainlandSite();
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
