// Desde la raíz de la web compilada, ejecuta este archivo con Node y Playwright.
// PLAYWRIGHT_DIR y CHROMIUM permiten usar instalaciones locales. Solo se sirve dist en bucle local.
// Se comprueba la creación del reproductor autorizado sin transmitir datos a YouTube.
const {chromium}=require(process.env.PLAYWRIGHT_DIR || 'playwright'), fs=require('node:fs'),path=require('node:path'),http=require('node:http'),assert=require('node:assert/strict');
const root=path.resolve('dist');
const types={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.json':'application/json','.webp':'image/webp','.jpg':'image/jpeg','.svg':'image/svg+xml','.woff2':'font/woff2'};
const server=http.createServer((req,res)=>{
 let f=path.join(root,decodeURIComponent(new URL(req.url,'http://localhost').pathname));
 if(f.endsWith('/')) f+='index.html';
 if(!f.startsWith(root+'/')||!fs.existsSync(f)||!fs.statSync(f).isFile()){res.writeHead(404);res.end();return}
 res.setHeader('content-type',types[path.extname(f)]||'application/octet-stream');fs.createReadStream(f).pipe(res);
});
const pages={gl:'/catalogosdd/glosario/',gu:'/catalogosdd/guia/',doc:'/conocimiento-agentico/documentacion.html',arq:'/conocimiento-agentico/arquitectura.html',lib:'/redes.html',sdd:'/sdd-videos.html',emp:'/empresa.html',for:'/formacion.html',map:'/conocimiento-agentico/mapa-de-activos.html'};
const ruta=(k,l)=> (/^(lib|sdd|emp|for)$/.test(k)?(l==='es'?'':'/en')+pages[k]:pages[k]+'?lang='+l);
server.listen(0,'127.0.0.1',async()=>{const origin='http://127.0.0.1:'+server.address().port;
const browser=await chromium.launch({executablePath:process.env.CHROMIUM});
const errors=[];const outside=[];
async function tab(width,scale=1){
 const p=await browser.newPage({viewport:{width,height:width<600?875:945},deviceScaleFactor:scale,locale:'es-ES'});
 p.on('pageerror',e=>errors.push([p.url().slice(origin.length),e.message]));p.on('response',r=>{if(r.status()>=400&&r.url().startsWith(origin))errors.push([r.status(),r.url().slice(origin.length)])});
 await p.route('**/*',r=>{if(r.request().url().startsWith(origin+'/'))return r.continue();outside.push(r.request().url().slice(0,90));return r.abort()});p.setDefaultTimeout(4200);return p;
}
async function go(p,k,l,fragment=''){await p.goto(origin+ruta(k,l)+fragment,{waitUntil:'load'});if(k==='gl')await p.waitForSelector('[data-panel] h2:visible');await p.evaluate(async()=>{ await document.fonts.ready; await Promise.all([...document.images].filter(im=>im.getBoundingClientRect().width>0&&im.getBoundingClientRect().y>=0&&im.getBoundingClientRect().y<innerHeight*1.1).map(im=>{im.loading='eager';return im.decode().catch(()=>{})}))})}
try{

const once = (p,selector)=>p.locator(selector).first().waitFor({state:'visible'});
const hash = async(p,id) => { await p.evaluate(id=>{location.hash=id},id); await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))) };
for(const l of ['es','en']){
 const p=await tab(1366);
 await go(p,'gl',l);
 const stats=await p.locator('[data-total]').innerText();assert.match(stats,/349.*18/);
 const groups=new Set(), targets=new Set();
 for(let i=1;i<=8;i++){
  await hash(p,'uso/'+i);
  await p.waitForFunction(i=>document.querySelector('[data-paso]')?.value===String(i),i);
  for(const a of await p.locator('.gl-temas-paso a').evaluateAll(as=>as.map(a=>a.hash)))groups.add(a);
  for(const a of await p.locator('.gl-preguntas a').evaluateAll(as=>as.map(a=>a.hash)))targets.add(a);
 }
 assert.equal(groups.size,18); assert.equal(targets.size,24);
 await p.locator('[data-modo=categorias]').click();await once(p,'.gl-categorias .gl-tema');
 assert.equal(await p.locator('.gl-categorias .gl-tema').count(),18);
 const coll=new Intl.Collator(l,{sensitivity:'base',numeric:true});
 const names=await p.locator('.gl-categorias .gl-tema b').allTextContents();
 assert.deepEqual(names,names.slice().sort(coll.compare));
 let n=0;
 for(const link of groups){
  await hash(p,link);await once(p,'.definiciones');
  const terms=await p.locator('.definiciones [data-ficha]').allTextContents();
  assert.ok(terms.length);assert.deepEqual(terms,terms.slice().sort(coll.compare));n+=terms.length;
 }
 assert.equal(n,349);
 await p.locator('[data-modo=az]').click();await once(p,'.gl-letra');
 const ids=await p.locator('.gl-lista [data-ficha]').evaluateAll(nodes=>nodes.map(a=>a.dataset.ficha));
 assert.equal(ids.length,349); assert.equal(new Set(ids).size,349);
 for(const id of targets){
  assert.ok(ids.includes(id.slice(1)),id);
  await hash(p,id);await once(p,'.ficha h2');
  assert.ok((await p.locator('.ficha h2').first().textContent()).length>1);
 }
 await p.locator('[data-filtro]').fill('CAP-0067');
 await once(p,'.gl-resultados [data-ficha="CAP-0067"]');
 await p.locator('input[data-filtro]').fill(l==='es'?'peticion':'prompt');await once(p,'.gl-resultados');
 await p.locator('[data-limpiar]').click();assert.equal(await p.locator('[data-filtro]').inputValue(),'');
 console.log(l,'Glosario. 8 pasos, 24 preguntas, 349 entradas y 18 categorías.');
 await go(p,'doc',l);
 assert.equal(await p.locator('.tipos-activo dt').count(),4);
 await p.context().grantPermissions(['clipboard-write','clipboard-read'],{origin});
 await p.locator('#persona [data-copiar], #persona .copiar').first().click();
 await p.waitForFunction(async()=> (await navigator.clipboard.readText()).length>120);
 const copied = await p.evaluate(()=>navigator.clipboard.readText());
 assert.ok(copied.includes(l==='es'?'pádel':'padel'));
 await p.locator('#persona .prueba-resultado a').click();
 await once(p,'.gl-preguntas');assert.equal(await p.locator('[data-paso]').inputValue(),'4');
 await go(p,'arq',l);
 assert.equal(await p.locator('article[data-adr]').count(),13);assert.equal(await p.locator('.decision-niveles li').count(),3);
 assert.equal(await p.locator('[data-pagina=arquitectura] .tipos-activo dt').count(),4);
 const direct=await p.locator('.hm-proyecto-nav a').last().getAttribute('href');
 assert.equal(direct.replace("?lang="+l,""),ruta('lib',l)+'#sdd');
 await p.locator('.hm-proyecto-nav a').last().click();await once(p,'[data-video-grid]');
 assert.equal(await p.locator('[data-video-card]:visible').count(),13);
 assert.equal(await p.locator('[data-video-card]:visible [data-play-video]:visible').count(),11);
 assert.equal(await p.locator('iframe').count(),0);
 await p.locator('#sdd-3 h3 a').click();await once(p,'dialog[open]');
 await p.locator('[data-reject-video]').click();assert.equal(await p.locator('iframe').count(),0);
 await p.locator('#sdd-3 [data-play-video]').click();await p.locator('[data-accept-video]').click();
 assert.equal(await p.locator('#sdd-3 iframe').count(),1);
 const id=await p.locator('#sdd-3 [data-play-video]').getAttribute('data-play-video');
 assert.ok((await p.locator('#sdd-3 iframe').getAttribute('src')).includes('/'+id+'?'));
 await p.locator('#sdd-3 [data-revoke-video]').click();assert.equal(await p.locator('iframe').count(),0);
 await p.locator('.vl-switch').click();
 assert.ok(await p.locator('[data-video-filter=todos]').isVisible());
 await p.locator('.vl-back').click();await once(p,'.vl-divider');
 assert.equal(await p.locator('[data-video-card]:visible').count(),33);assert.equal(await p.locator('.vl-divider:visible').count(),8);
 await p.locator('.vl-search input').fill('Claude Code');assert.ok(await p.locator('[data-video-card]:visible').count()>=1);
 await p.locator('[data-video-filter=sdd]').click();assert.equal(await p.locator('[data-video-card]:visible').count(),13);
 await p.locator('#sdd-3 .vl-exercise').click();await once(p,'#sdd-video-3:visible');
 assert.equal(await p.locator('#sdd-video-3 [data-play-video]').getAttribute('data-play-video'),id);
 await go(p,'sdd',l);
 assert.ok(await p.locator('#sdd-video-1 .lesson-screen img').evaluate(i=>i.naturalWidth>0));
 await p.goto(origin+'/conocimiento-agentico/videos.html?lang='+l).catch(e=>{if(!e.message.includes('interrupted'))throw e});await once(p,'h1#vl-results-title');assert.equal(await p.locator('[data-video-filter=sdd][aria-current]').count(),1);assert.equal(await p.locator('[data-video-card]:visible').count(),13);
 console.log(l,'Arquitectura, salto directo, 33 vídeos, 8 secciones, 13 en el filtro unido, capítulo y consentimiento correctos.');
 await go(p,'gu',l);await p.locator('[data-video-play]').click();await once(p,'dialog[open]');await p.keyboard.press('Escape');
 assert.equal(await p.locator('iframe').count(),0);
 assert.equal(await p.locator('main [data-video]').count(),1);
 await go(p,'emp',l);assert.equal(await p.locator('.hm-portraits img').count(),2);
 await go(p,'for',l);assert.equal(await p.locator('.hm-practica img').count(),3);
 for (const w of [360,820,1366]) {
  await p.setViewportSize({width:w,height:850});
  for (const k of Object.keys(pages)) {
   await go(p,k,l);
   if(k==='doc')await p.locator('details.manual').evaluateAll(ds=>ds.forEach(d=>d.open=true));
   const over=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
   if(over>1)throw Error('Ancho: '+[w,k,l,over]);
   if(k==='sdd')assert.ok(await p.locator('#sdd-video-1 .lesson-screen img').isVisible());
  }
 }
 console.log(l,'Sin desbordamiento en 9 páginas, anchos de 360, 820 y 1366 px.');
 // El enlace de la categoría antigua abre la unida.
 await go(p,'lib',l,'#activos-agenticos');
 assert.equal(await p.locator('[data-video-filter=sdd][aria-current]').count(),1);
 assert.equal(await p.locator('[data-video-card]:visible').count(),13);
 assert.equal(await p.locator('.vl-back:visible').count(),1);
 await p.close();
}

} catch(e){console.error(e.message.slice(0,380),e.stack?.split('\n').filter(a=>a.includes('.cjs:')).slice(-2));process.exitCode=1}
finally {if(errors.length){console.error('ERRORES',errors.slice(0,3));process.exitCode=1}if(outside.length)console.log('Peticiones externas bloqueadas',outside.length,[...new Set(outside)].slice(0,2));await browser.close();server.close()}})
