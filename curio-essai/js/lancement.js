/* Lancement : Curio s'ouvre le lundi 14 décembre 2026 à 7 h 30 (Paris). Accès anticipé : ?acces=loris */
(function(){
 var T=Date.UTC(2026,11,14,6,30,0);
 try{ if(new URLSearchParams(location.search).get('acces')==='loris'){localStorage.setItem('curio-acces','1')}
      if(localStorage.getItem('curio-acces')==='1') return; }catch(e){}
 if(Date.now()>=T) return;
 var st=document.createElement('style');
 st.textContent='html.cg-lock,html.cg-lock body{overflow:hidden!important}'+
 '#cg{position:fixed;inset:0;z-index:2147483647;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:calc(24px + env(safe-area-inset-top,0px)) 24px calc(24px + env(safe-area-inset-bottom,0px));color:#f5f5f7;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Text","Helvetica Neue",system-ui,sans-serif;-webkit-font-smoothing:antialiased;letter-spacing:-.01em;'+
 'background:radial-gradient(80% 50% at 10% 0%,rgba(123,108,246,.5),rgba(123,108,246,0) 70%),radial-gradient(60% 40% at 100% 100%,rgba(31,181,163,.14),rgba(31,181,163,0) 70%),linear-gradient(160deg,#2f2873 0%,#16133a 60%,#0d0c1c 100%)}'+
 '#cg .lg{width:112px;height:112px;border-radius:26px;display:grid;place-items:center;background:radial-gradient(90% 90% at 25% 0%,rgba(123,108,246,.6),rgba(123,108,246,0) 100%),linear-gradient(160deg,#2f2873 0%,#16133a 60%,#0d0c1c 100%);box-shadow:0 0 0 1px rgba(255,255,255,.12),0 18px 44px rgba(8,6,24,.5);animation:cgIn .8s cubic-bezier(.2,.8,.2,1) both}'+
 '#cg img.lg{display:block;object-fit:cover}'+
 '#cg h1{margin:26px 0 0;font-size:36px;font-weight:600;letter-spacing:-.035em;background:linear-gradient(90deg,#c9c2ff,#8f82fa);-webkit-background-clip:text;background-clip:text;color:transparent;animation:cgIn .8s .08s cubic-bezier(.2,.8,.2,1) both}'+
 '#cg .k{margin-top:10px;font-size:12px;font-weight:600;letter-spacing:.2em;color:rgba(245,245,247,.55);animation:cgIn .8s .14s cubic-bezier(.2,.8,.2,1) both}'+
 '#cg .clk{display:flex;gap:10px;margin-top:28px;width:100%;max-width:340px;animation:cgIn .8s .2s cubic-bezier(.2,.8,.2,1) both}'+
 '#cg .u{flex:1;padding:16px 0 12px;border-radius:20px;background:rgba(255,255,255,.07);box-shadow:inset 0 0 0 1px rgba(255,255,255,.1)}'+
 '#cg .u b{display:block;font-size:36px;font-weight:600;letter-spacing:-.03em;font-variant-numeric:tabular-nums}'+
 '#cg .u span{display:block;margin-top:2px;font-size:11px;font-weight:600;letter-spacing:.08em;color:rgba(245,245,247,.55)}'+
 '#cg p{margin:26px 0 0;max-width:330px;font-size:15px;line-height:1.5;color:rgba(245,245,247,.72);animation:cgIn .8s .26s cubic-bezier(.2,.8,.2,1) both}'+
 '@keyframes cgIn{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}@media (prefers-reduced-motion:reduce){#cg *{animation:none!important}}';
 document.head.appendChild(st);
 document.documentElement.classList.add('cg-lock');
 var g=document.createElement('div'); g.id='cg'; g.setAttribute('role','dialog'); g.setAttribute('aria-label','Curio ouvre bientôt');
 g.innerHTML='<img class="lg" src="/curio.png" alt="">'+
  '<h1>Curio</h1><div class="k">OUVRE DANS</div>'+
  '<div class="clk"><div class="u"><b id="cgh">00</b><span>HEURES</span></div><div class="u"><b id="cgm">00</b><span>MIN</span></div><div class="u"><b id="cgs">00</b><span>SEC</span></div></div>'+
  '<p>Lundi 14 décembre à 7 h 30.<br>10 minutes par jour pendant 6 jours, ton bilan au 7e jour.</p>';
 document.body.appendChild(g);
 function p(n){return (n<10?'0':'')+n}
 function tick(){
  var d=T-Date.now();
  if(d<=0){ location.reload(); return; }
  var s=Math.floor(d/1000);
  document.getElementById('cgh').textContent=p(Math.floor(s/3600));
  document.getElementById('cgm').textContent=p(Math.floor(s%3600/60));
  document.getElementById('cgs').textContent=p(s%60);
  setTimeout(tick,1000-(Date.now()%1000));
 }
 tick();
 document.addEventListener('visibilitychange',function(){ if(!document.hidden && Date.now()>=T) location.reload(); });
})();
