import {readFile,writeFile} from 'node:fs/promises';
const root=new URL('../',import.meta.url);
const files={'/index.html':['web/index.html','text/html; charset=utf-8'],'/style.css':['web/style.css','text/css; charset=utf-8'],'/app.js':['web/app.js','text/javascript; charset=utf-8'],'/hotel.js':['web/hotel.js','text/javascript; charset=utf-8'],'/map.js':['web/map.js','text/javascript; charset=utf-8'],'/assets/hero.webp':['web/assets/hero.webp','image/webp','base64'],'/assets/destinations.webp':['web/assets/destinations.webp','image/webp','base64'],'/assets/hotel.webp':['web/assets/hotel.webp','image/webp','base64']};
const assets={};for(const [url,[path,type,encoding]] of Object.entries(files)){const b=await readFile(new URL(path,root));assets[url]={type,encoding:encoding||'utf8',content:b.toString(encoding==='base64'?'base64':'utf8')}};
const worker=await readFile(new URL('worker/handler.js',root),'utf8');await writeFile(new URL('worker/index.js',root),'const ASSETS = '+JSON.stringify(assets)+';\n'+worker);
console.log('Bundled HTML, JS, CSS and optimized imagery into Worker.');
