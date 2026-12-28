import {skeleton} from './skeleton.mjs';
import {cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const source = join(root,'website');
const site = join(root,'site');
const {NEXT_PUBLIC_ICP: icp, NEXT_PUBLIC_POLICE: police, NEXT_PUBLIC_DEFAULT_LOCALE: locale} = process.env;
const mainland = locale === 'zh' && !!icp;
if (mainland && !police?.match(/\d+/)) throw Error('Missing police filing');
if (!existsSync(join(source,'index.html'))) throw Error('Missing homepage');
rmSync(site,{recursive:true,force:true});
cpSync(source,site,{recursive:true});
cpSync(join(root,'public/images'),join(site,'images'),{recursive:true});
writeFileSync(join(site,'CNAME'), mainland ? 'robonix.cn' : 'robonix.ai');
writeFileSync(join(site,'.nojekyll'),'');

// Resolve the preferred theme without a blocking request before the skeleton.
const theme = readFileSync(join(source,'theme.js'),'utf8');
for (const name of readdirSync(source)) {
  if (!/\.(html|js|css)$/.test(name)) continue;
  const path = join(site,name);
  let text = readFileSync(path,'utf8');
  // The announcement is public. Keep registration forms closed here; allow section links and the Hub event page.
  if (name === 'incentive.html' && /<form\b|<a\s[^>]*href=["'](?!\/incentive\/#|\/events\/[a-z0-9-]+\.pdf\b|https:\/\/hub\.robonix\.(?:ai|cn)\/events\/incentive\b)/i.test(text)) {
    throw Error('The incentive page may link only to its own sections or the Hub event page');
  }
  if (name.endsWith('.html')) {
    text = text.replace('<div id="top"></div>', () => skeleton(name));
    text = text.replace(/<script src="theme\.js[^"]*"><\/script>/, () => `<script>${theme}</script>`);
  }
  if (!mainland) {
    if (name.endsWith('.html')) writeFileSync(path,text);
    continue;
  }
  text = text.replace(/(?<!国际站 https:\/\/)(?<![\w.-])((?:(?:packages|hub|book|ci-reports)\.)?robonix)\.ai(?![\w.-])/g,'$1.cn');
  if (name === 'site.css') text = text.replace(/^@import url\('https:\/\/fonts.googleapis.com.*$/m,'');
  if (name === 'common.js') {
    text = text.replace(/^let LANG = .*$/m, "let LANG = localStorage.getItem('lang') || 'zh';");
  }
  if (name.endsWith('.html')) {
    const code = police.match(/\d+/)[0];
    const filing = `<span class="filing">
      <a href="https://beian.miit.gov.cn/" target="_blank" rel="noopener">${icp}</a>
      <a href="https://beian.mps.gov.cn/#/query/webSearch?code=${code}" target="_blank" rel="noopener"><img src="images/police-filing.png" width="16" height="16" alt="">${police}</a>
    </span>`;
    text = text.replace('<div id="bottom"></div>', '<div id="bottom">'+filing+'</div>');
    if (!text.includes(icp) || !text.includes(police)) throw Error('Missing filing: '+name);
  }
  writeFileSync(path,text);
}

// Directory routes work on both static hosts, including direct visits and reloads.
function page(route, html) {
  const dir = join(site,route);
  mkdirSync(dir,{recursive:true});
  writeFileSync(join(dir,'index.html'),html);
}
for (const route of ['papers','news','incentive']) {
  page(route,readFileSync(join(site,route+'.html'),'utf8'));
}
const detail = readFileSync(join(site,'news-item.html'),'utf8');
const data = readFileSync(join(site,'common.js'),'utf8').split('const NEWS = [')[1].split('];')[0];
const ids = [...data.matchAll(/\bid\s*:\s*['"]([a-z0-9-]+)['"]/g)].map(m=>m[1]);
if (!ids.length || new Set(ids).size !== ids.length || ids.length !== (data.match(/\bid\s*:/g)||[]).length) {
  throw Error('Invalid or duplicate news route');
}
for (const id of ids) page('news/'+id,detail);
for (const [route,target] of Object.entries({resources:'/papers/','coming-soon':'/'})) {
  page(route,`<!doctype html><meta charset="utf-8"><meta http-equiv="refresh" content="0;url=${target}"><a href="${target}">Robonix</a>`);
}
