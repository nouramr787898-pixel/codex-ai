(() => {
 const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],store={get(k){try{return localStorage.getItem(k)}catch{return null}},set(k,v){try{localStorage.setItem(k,v)}catch{}}};
 const norm=s=>String(s).normalize('NFKD').replace(/\p{M}/gu,'').replace(/[أإآٱ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/ـ/g,'').toLowerCase().trim();
 const saved=store.get('codexa-lang'),browser=(navigator.languages||[navigator.language||'ar']).map(l=>l.slice(0,2)).find(l=>l==='ar'||l==='en');
 let lang=['ar','en'].includes(saved)?saved:browser||'ar',cat='';
 const input=$('#sysSearch'),chips=all('#sysChips button'),sections=all('.sys-cat').map(el=>({el,cat:el.dataset.cat,head:norm(el.querySelector('h2').textContent),cards:[...el.querySelectorAll('.sys-card')].map(c=>({el:c,text:norm(c.querySelector('h3').textContent+' '+c.querySelector('ul').textContent),name:norm(c.querySelector('h3').textContent)}))}));
 // Everyday words people type that differ from the names on the cards.
 const same={'دكتور':'عياد','دكاتره':'عياد','صالون':'صالون','كافيه':'كافيه','قهوه':'كافيه','بقاله':'سوبر','ماركت':'سوبر','محامي':'محاما','محاسب':'محاسب','سنتر':'سنتر','لبس':'ملابس','عربيات':'سيار','سياره':'سيار','شقق':'شق','بيوتي':'تجميل','كوافير':'تجميل','حلاق':'حلاق','مرتبات':'مرتبات','موظفين':'موظف','اتش ار':'hr','بلايستيشن':'بلايستيشن','نادي':'اندي','مدرسه':'مدارس','مصنع':'مصانع','مطعم':'مطاعم','صيدليه':'صيدلي','مستشفي':'مستشفي','عياده':'عياد','فندق':'فنادق','مزرعه':'مزارع','مغسله':'مغاسل','معمل':'معامل','مخزن':'مخازن','جزار':'جزار','مخبز':'مخابز','فرن':'مخابز','حضانه':'حضان'};
 function filter(){const q=norm(input.value),words=(same[q]||q).split(/\s+/).filter(Boolean).map(w=>same[w]||w);let shown=0;for(const s of sections){let n=0;for(const c of s.cards){const ok=(!cat||cat===s.cat)&&words.every(w=>c.text.includes(w)||s.head.includes(w));c.el.hidden=!ok;if(ok)n++}s.el.hidden=!n;shown+=n}
  $('#sysCount').textContent=lang==='ar'?(shown?`ظاهر ${shown} من 200 سيستم`:'مفيش نتيجة بالكلمة دي، بس نقدر نعملهولك.'):(shown?`Showing ${shown} of 200 systems`:'No match for that word, but we can build it for you.')}
 function setCat(v){cat=v;chips.forEach(b=>{const on=b.dataset.cat===v;b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on))});filter()}
 function setLang(v){lang=v;const h=document.documentElement;h.lang=v;h.dir=document.body.dir=v==='ar'?'rtl':'ltr';$('#langBtn').textContent=v==='ar'?'EN':'عربي';$('#langBtn').setAttribute('aria-label',v==='ar'?'Switch to English':'التبديل إلى العربية');input.dataset.phAr??=input.placeholder;input.placeholder=v==='ar'?input.dataset.phAr:input.dataset.phEn;all('.sys-ask').forEach(a=>{a.dataset.arHref??=a.href;a.href=v==='ar'?a.dataset.arHref:a.dataset.enHref});filter()}
 function setTheme(v){document.body.dataset.theme=v;$('#themeBtn').textContent=v==='dark'?'☀':'☾'}
 input.addEventListener('input',()=>{if(cat)setCat('');else filter()});chips.forEach(b=>b.addEventListener('click',()=>{input.value='';setCat(b.dataset.cat)}));
 $('#langBtn').addEventListener('click',()=>{const v=lang==='ar'?'en':'ar';store.set('codexa-lang',v);setLang(v)});
 $('#themeBtn').addEventListener('click',()=>{const v=document.body.dataset.theme==='dark'?'light':'dark';store.set('codexa-theme',v);setTheme(v)});
 $('#menuBtn').addEventListener('click',()=>{const open=$('#navigation').classList.toggle('open');$('#menuBtn').setAttribute('aria-expanded',String(open))});
 const theme=store.get('codexa-theme');if(['dark','light'].includes(theme))setTheme(theme);$('#year').textContent=new Date().getFullYear();
 input.value=(new URLSearchParams(location.search).get('q')||'').slice(0,60);setLang(lang);
})();
