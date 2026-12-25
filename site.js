(() => {
 const btn=document.getElementById('language');
 if(!btn) return;
 const elements=[...document.querySelectorAll('[data-zh]')];
 elements.forEach(el=>el.dataset.en=el.textContent);
 let lang='en';
 try{ if(localStorage.getItem('eigenroam-language')==='zh') lang='zh'; }catch{}
 function apply(){
  document.documentElement.lang=lang==='zh'?'zh-CN':'en';
  elements.forEach(el=>el.textContent=el.dataset[lang]);
  btn.textContent=lang==='zh'?'EN':'中文';
  btn.setAttribute('aria-label',lang==='zh'?'Switch to English':'切换至中文');
  try{localStorage.setItem('eigenroam-language',lang);}catch{}
 }
 btn.hidden=false;
 btn.addEventListener('click',()=>{lang=lang==='zh'?'en':'zh';apply();});
 apply();
})();
