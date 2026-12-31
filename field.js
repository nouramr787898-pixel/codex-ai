// Language, colours and menu for the field landing pages (/gym/, /clinics/ ...).
(() => {
 const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],store={get(k){try{return localStorage.getItem(k)}catch{return null}},set(k,v){try{localStorage.setItem(k,v)}catch{}}};
 const saved=store.get('codexa-lang'),browser=(navigator.languages||[navigator.language||'ar']).map(l=>l.slice(0,2)).find(l=>l==='ar'||l==='en');
 let lang=['ar','en'].includes(saved)?saved:browser||'ar';
 function setLang(v){lang=v;const h=document.documentElement;h.lang=v;h.dir=document.body.dir=v==='ar'?'rtl':'ltr';$('#langBtn').textContent=v==='ar'?'EN':'عربي';$('#langBtn').setAttribute('aria-label',v==='ar'?'Switch to English':'التبديل إلى العربية');all('[data-en-href]').forEach(a=>{a.dataset.arHref??=a.href;a.href=v==='ar'?a.dataset.arHref:a.dataset.enHref})}
 function setTheme(v){document.body.dataset.theme=v;$('#themeBtn').textContent=v==='dark'?'☀':'☾'}
 $('#langBtn').addEventListener('click',()=>{const v=lang==='ar'?'en':'ar';store.set('codexa-lang',v);setLang(v)});
 $('#themeBtn').addEventListener('click',()=>{const v=document.body.dataset.theme==='dark'?'light':'dark';store.set('codexa-theme',v);setTheme(v)});
 $('#menuBtn').addEventListener('click',()=>{const open=$('#navigation').classList.toggle('open');$('#menuBtn').setAttribute('aria-expanded',String(open))});
 const theme=store.get('codexa-theme');if(['dark','light'].includes(theme))setTheme(theme);$('#year').textContent=new Date().getFullYear();setLang(lang);
})();
