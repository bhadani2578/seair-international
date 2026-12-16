/* SEAIR International: Google Analytics 4 with consent + lead click tracking.
   Paste your Measurement ID below (looks like G-XXXXXXXXXX). Empty = tracking off. */
(function(){
  var GA_ID = 'GTM-5B9CD57J';
  if(!GA_ID) return;
  window.dataLayer = window.dataLayer || [];
  function gtag(){ dataLayer.push(arguments); }
  window.gtag = gtag;
  var KEY = 'seair_consent', choice = null;
  try { choice = localStorage.getItem(KEY); } catch(e) {}
  gtag('consent', 'default', { analytics_storage: choice === 'yes' ? 'granted' : 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
  var s = document.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID; document.head.appendChild(s);
  gtag('js', new Date()); if(GA_ID.indexOf('G-') === 0) gtag('config', GA_ID);

  function lead(method){ gtag('event', 'generate_lead', { method: method, page_path: location.pathname }); }
  document.addEventListener('click', function(e){
    var a = e.target.closest && e.target.closest('a'); if(!a) return;
    var h = a.getAttribute('href') || '';
    if(h.indexOf('https://wa.me') === 0) lead('whatsapp');
    else if(h.indexOf('mailto:') === 0) lead('email');
    else if(h.indexOf('#contact') !== -1) gtag('event', 'enquiry_click', { page_path: location.pathname });
  });
  document.addEventListener('submit', function(e){ if(e.target && e.target.id === 'f') lead('form'); });

  if(choice) return;
  function banner(){
    var b = document.createElement('div');
    b.setAttribute('role', 'dialog'); b.setAttribute('aria-label', 'Cookie choice');
    b.style.cssText = 'position:fixed;left:16px;right:16px;bottom:16px;max-width:560px;margin:0 auto;z-index:99;background:#24351f;color:#eef2ea;border-radius:14px;padding:16px 18px;font:15px/1.5 Inter,system-ui,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.25);display:flex;gap:12px;flex-wrap:wrap;align-items:center';
    b.innerHTML = '<span style="flex:1 1 260px">We use analytics cookies to see which products visitors look at. No advertising cookies.</span>';
    function btn(t, v, primary){ var x = document.createElement('button'); x.type = 'button'; x.textContent = t; x.style.cssText = 'min-height:42px;padding:0 18px;border-radius:999px;border:2px solid ' + (primary ? '#b58b4c' : 'rgba(255,255,255,.4)') + ';background:' + (primary ? '#b58b4c' : 'transparent') + ';color:#fff;font-weight:600;cursor:pointer';
      x.onclick = function(){ try { localStorage.setItem(KEY, v); } catch(e) {} if(v === 'yes') gtag('consent', 'update', { analytics_storage: 'granted' }); b.remove(); }; return x; }
    b.appendChild(btn('Decline', 'no', false)); b.appendChild(btn('Accept', 'yes', true));
    document.body.appendChild(b);
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', banner); else banner();
})();
