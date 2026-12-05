/* Optional measurement limited to public language homepages. */
(function(){
  'use strict';
  var id='G-1Z3TYYSV87', key='leewoo-analytics-consent-v1';
  var paths={'/':'en','/index.html':'en','/ko.html':'ko','/zh.html':'zh'};
  var lang=paths[location.pathname];
  if(!lang)return;
  var consent=document.getElementById('site-analytics-consent');
  if(!consent)return;
  var allow=consent.querySelector('[data-analytics="allow"]'),deny=consent.querySelector('[data-analytics="deny"]');
  var started=false;
  function get(){try{return localStorage.getItem(key)}catch(e){return null}}
  function save(v){try{localStorage.setItem(key,v)}catch(e){}}
  function show(v){allow.setAttribute('aria-pressed',String(v==='yes'));deny.setAttribute('aria-pressed',String(v==='no'))}
  window['ga-disable-'+id]=true;
  function start(){
    if(started)return;started=true;
    window['ga-disable-'+id]=false;
    window.dataLayer=window.dataLayer||[];
    window.gtag=function(){window.dataLayer.push(arguments)};
    var g=window.gtag;
    g('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    g('js',new Date());
    var origin='https://leewjdent.kr', clean=origin+(lang==='en'?'/':lang==='ko'?'/ko.html':'/zh.html');
    var ref='';
    try{var host=new URL(document.referrer).hostname.toLowerCase();if(/(^|\.)naver\.com$/.test(host)||host==='naver.me')ref='https://naver.com/';else if(/(^|\.)google\.(com|co\.kr)$/.test(host))ref='https://google.com/';else if(/(^|\.)bing\.com$/.test(host))ref='https://bing.com/';else if(host==='leewjdent.kr')ref=origin+'/';}catch(e){}
    g('config',id,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,page_location:clean,page_title:'Clinic homepage - '+lang,page_referrer:ref,ignore_referrer:!ref});
    g('event','page_view',{page_location:clean,page_title:'Clinic homepage - '+lang,page_referrer:ref,language:lang});
    var tag=document.createElement('script');tag.async=true;tag.src='https://www.googletagmanager.com/gtag/js?id='+id;tag.referrerPolicy='no-referrer';document.head.appendChild(tag);
  }
  allow.addEventListener('click',function(){save('yes');show('yes');if(started){location.reload();return}start()});
  deny.addEventListener('click',function(){save('no');show('no');window['ga-disable-'+id]=true;if(started){window.gtag('consent','update',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});location.reload()}});
  var v=get();show(v);if(v==='yes')start();
})();