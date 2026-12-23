import p from 'puppeteer-core';
const b=await p.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true});const errs=[];
for(const w of [1280,375]){const g=await b.newPage();g.on('pageerror',e=>errs.push(e.message));g.on('console',m=>['error','warn'].includes(m.type())&&errs.push(m.text()));await g.setViewport({width:w,height:900});await g.goto('http://localhost:5180/guide/y999-jazzcash-easypaisa-deposit',{waitUntil:'networkidle0'});
console.log(w,JSON.stringify(await g.evaluate(()=>({of:document.documentElement.scrollWidth-innerWidth,t:document.title,h1:document.querySelector('h1').textContent,inl:[...document.querySelectorAll('main .inline-link')].map(a=>a.textContent)}))));
await g.addStyleTag({content:'.header,.scroll-fab{visibility:hidden!important}'});await g.screenshot({path:`jz-${w}.png`});const a=await g.$('.app-guide');await a.screenshot({path:`jz-app-${w}.png`});}
console.log('errors',errs);await b.close();
