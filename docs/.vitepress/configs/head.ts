import type { HeadConfig } from 'vitepress'

const SKIN_INIT_SCRIPT = `(function(){try{var d=document.documentElement;var raw=localStorage.getItem('blog:site-custom-palette');if(raw){var c=JSON.parse(raw);if(c&&c.vars){d.dataset.skin='custom';if(c.id)d.dataset.skinCustom=c.id;for(var k in c.vars)d.style.setProperty(k,c.vars[k]);d.classList.toggle('dark',c.polarity==='dark');return;}}var s=localStorage.getItem('blog:site-skin');var light={'xuan-gold':1,'studio-cinnabar':1,'jiangnan-celadon':1};var dark={'lacquer-gold':1,'obsidian-cobalt':1,'night-pine':1};if(s&&(light[s]||dark[s])){d.dataset.skin=s;d.classList.toggle('dark',!!dark[s]);}}catch(e){}})();`

export const head: HeadConfig[] = [
  ['script', { id: 'blog-skin-init' }, SKIN_INIT_SCRIPT],
  ['meta', { name: 'theme-color', content: '#3eaf7c' }],
  ['meta', { name: 'mobile-web-app-capable', content: 'yes' }],
  ['meta', { name: 'apple-mobile-web-app-status-bar-style', content: 'black' }],
  ['link', { rel: 'apple-touch-icon', href: '/favicon.ico' }],
  ['link', { rel: 'mask-icon', href: '/favicon.ico', color: '#3eaf7c' }],
  ['meta', { name: 'msapplication-TileImage', content: '/favicon.ico' }],
  ['meta', { name: 'msapplication-TileColor', content: '#000000' }],
]
