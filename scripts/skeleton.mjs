// Render in the initial HTML. mountChrome replaces #top in the same task
// as the page content, so no extra request, timer or load event gates paint.
const bar = (width = '100%', height = 14) =>
  `<i style="width:${width};height:${height}px"></i>`;
const lines = () => bar()+bar('96%')+bar('72%');
const heading = bar('28%',12)+bar('86%',34);
const preview = '<i class="sk-image"></i>';
const filters = `<div class="sk-row">${bar('16%',32).repeat(4)}</div>`;
const pages = {
  index: `<div class="sk-pair sk-hero"><div>${bar('44%')}${bar('72%',68)}${bar('94%',25)}${lines()}
    <div class="sk-row">${bar('32%',44).repeat(3)}</div></div>${preview}</div>`,
  incentive: `<div class="sk-pair sk-hero"><div>${bar('56%',20)}${heading}${lines()}
    <div class="sk-row">${bar('32%',44).repeat(2)}</div></div>${preview}</div>${heading}${lines()}`,
  news: `${bar('22%',44)}${filters}<div class="sk-pair">${preview}<div>${heading}${lines()}</div></div>
    <div class="sk-cards">${('<div>'+preview+bar('70%')+'</div>').repeat(3)}</div>`,
  papers: `${bar('36%',44)}${bar('58%')}${filters}${('<div class="sk-paper">'+bar('48px',48)+'<div>'+bar('25%',12)+bar('78%',22)+bar('94%')+'</div></div>').repeat(4)}`,
  'news-item': `<div class="sk-pair sk-article"><div>${heading}${bar('20%',12)}${lines()}${preview}${lines()}</div>
    <div>${bar('40%',20)}${lines()}${bar('48%',20)}${lines()}</div></div>`
};

export function skeleton(name) {
  const body = pages[name.replace(/\.html$/, '')];
  if (!body) throw Error('Missing skeleton for '+name);
  return `<div id="top"><div class="sk" aria-hidden="true">
    <div class="wrap"><div class="sk-row sk-nav">${bar('94px',24)}${bar('40%',16)}${bar('96px',32)}</div>
    ${body}</div></div></div>
    <noscript><style>.sk{display:none}#top:has(> .sk) ~ #bottom{display:block}</style>请启用 JavaScript 查看页面。 Please enable JavaScript to view this page.</noscript>
    <script>
    // A failed bundle must not leave visitors staring at a loading animation.
    document.addEventListener('DOMContentLoaded', () => {
      const sk = document.querySelector('#top > .sk');
      if (!sk) return;
      sk.className = 'wrap';
      const retry = document.createElement('a');
      retry.href = location.href;
      let saved;
      try { saved = localStorage.getItem('lang'); } catch {}
      const zh = saved === 'zh' || (saved !== 'en' && /^zh/i.test(navigator.languages?.[0] || navigator.language));
      retry.textContent = zh ? '页面加载失败，点击重试' : 'Page failed to load. Retry';
      sk.removeAttribute('aria-hidden');
      sk.replaceChildren(retry);
    }, {once:true});
    </script>`;
}
