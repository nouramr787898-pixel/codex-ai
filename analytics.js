// Visitor statistics (Google Analytics 4). Described on the privacy page; empty the ID to switch it off.
(() => {
 const ID='G-BSZC5N3YEF';
 if(!/^G-[A-Z0-9]+$/.test(ID)||!/(^|\.)codexaai\.online$/.test(location.hostname))return;
 window.dataLayer=window.dataLayer||[];
 const gtag=window.gtag=function(){dataLayer.push(arguments)};
 // No statistics cookies for visitors from Europe, where consent is needed first.
 gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',region:['AT','BE','BG','HR','CY','CZ','DK','EE','FI','FR','DE','GR','HU','IE','IT','LV','LT','LU','MT','NL','PL','PT','RO','SK','SI','ES','SE','IS','LI','NO','GB','CH']});
 gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'});
 gtag('js',new Date());gtag('config',ID,{allow_google_signals:false,allow_ad_personalization_signals:false});
 const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+ID;document.head.append(s);
 // Which page made people get in touch. Only the page is sent, never what the visitor typed.
 document.addEventListener('click',e=>{const a=e.target.closest?.('a[href]');if(!a)return;const name=/^https:\/\/wa\.me\//.test(a.href)?'whatsapp_click':/^tel:/.test(a.href)?'call_click':'';if(name)gtag('event',name,{page:location.pathname})});
 document.addEventListener('submit',e=>{if(e.target.id==='requestForm')gtag('event','request_form',{page:location.pathname})});
})();
