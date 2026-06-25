/* html-ppt :: runtime.js — Keyboard-driven deck runtime. Zero dependencies.
 * ← → / space / PgUp PgDn / Home End  navigation
 * F  fullscreen | S  presenter mode | N  notes overlay | O  overview
 * T  cycle themes | A  cycle animation | #/N deep-link | ?preview=N preview-only
 * (c) 2026 lewis <sudolewis@gmail.com> — MIT License
 * Adapted for GPA 4.0 Partner
 */
(function () {
  'use strict';

  const ANIMS = ['fade-up','fade-down','fade-left','fade-right','rise-in','drop-in',
    'zoom-pop','blur-in','shimmer-sweep','stagger-list'];

  function ready(fn){ if(document.readyState!='loading')fn(); else document.addEventListener('DOMContentLoaded',fn);}

  function getPreviewIdx() {
    const m = /[?&]preview=(\d+)/.exec(location.search || '');
    return m ? parseInt(m[1], 10) - 1 : -1;
  }

  ready(function () {
    const deck = document.querySelector('.deck');
    if (!deck) return;
    const slides = Array.from(deck.querySelectorAll('.slide'));
    if (!slides.length) return;

    const previewOnlyIdx = getPreviewIdx();
    const isPreviewMode = previewOnlyIdx >= 0 && previewOnlyIdx < slides.length;

    if (isPreviewMode) {
      function showSlide(i) {
        slides.forEach((s, j) => {
          const active = (j === i);
          s.classList.toggle('is-active', active);
          s.style.display = active ? '' : 'none';
          if (active) { s.style.opacity = '1'; s.style.transform = 'none'; s.style.pointerEvents = 'auto'; }
        });
      }
      showSlide(previewOnlyIdx);
      const hideSel = '.progress-bar, .notes-overlay, .overview, .notes, aside.notes, .speaker-notes';
      document.querySelectorAll(hideSel).forEach(el => { el.style.display = 'none'; });
      document.documentElement.setAttribute('data-preview', '1');
      document.body.setAttribute('data-preview', '1');
      function getPreviewThemeBase() {
        const base = document.documentElement.getAttribute('data-theme-base');
        if (base) return base;
        const tl = document.getElementById('theme-link');
        if (tl) { const raw = tl.getAttribute('href')||''; const ls = raw.lastIndexOf('/'); if(ls>=0) return raw.substring(0,ls+1); }
        return 'assets/themes/';
      }
      const previewThemeBase = getPreviewThemeBase();
      window.addEventListener('message', function(e) {
        if (!e.data) return;
        if (e.data.type === 'preview-goto') { const n = parseInt(e.data.idx,10); if(n>=0&&n<slides.length) showSlide(n); }
        else if (e.data.type === 'preview-theme' && e.data.name) {
          let link = document.getElementById('theme-link');
          if (!link) { link = document.createElement('link'); link.rel='stylesheet'; link.id='theme-link'; document.head.appendChild(link); }
          link.href = previewThemeBase + e.data.name + '.css';
          document.documentElement.setAttribute('data-theme', e.data.name);
        }
      });
      try { window.parent && window.parent.postMessage({ type: 'preview-ready' }, '*'); } catch(e) {}
      return;
    }

    let idx = 0;
    const total = slides.length;
    const CHANNEL_NAME = 'html-ppt-presenter-' + location.pathname;
    let bc;
    try { bc = new BroadcastChannel(CHANNEL_NAME); } catch(e) { bc = null; }

    let bar = document.querySelector('.progress-bar');
    if (!bar) { bar = document.createElement('div'); bar.className='progress-bar'; bar.innerHTML='<span></span>'; document.body.appendChild(bar); }
    const barFill = bar.querySelector('span');

    let notes = document.querySelector('.notes-overlay');
    if (!notes) { notes = document.createElement('div'); notes.className='notes-overlay'; document.body.appendChild(notes); }

    let overview = document.querySelector('.overview');
    if (!overview) {
      overview = document.createElement('div'); overview.className='overview';
      slides.forEach((s, i) => {
        const t = document.createElement('div'); t.className='thumb';
        t.style.padding='0 0 56.25% 0'; t.style.height='0'; t.style.position='relative'; t.style.overflow='hidden';
        const title = s.getAttribute('data-title')||(s.querySelector('h1,h2,h3')||{}).textContent||('Slide '+(i+1));
        const n = document.createElement('div'); n.className='n'; n.textContent=i+1;
        const text = document.createElement('div'); text.className='t'; text.textContent=title.trim().slice(0,80);
        t.appendChild(n); t.appendChild(text);
        t.addEventListener('click', () => { go(i); toggleOverview(false); });
        overview.appendChild(t);
      });
      document.body.appendChild(overview);
    }

    function go(n, fromRemote){
      n = Math.max(0, Math.min(total-1, n));
      slides.forEach((s,i) => { s.classList.toggle('is-active',i===n); s.classList.toggle('is-prev',i<n); });
      idx = n;
      barFill.style.width = ((n+1)/total*100)+'%';
      const numEl = document.querySelector('.slide-number');
      if (numEl) { numEl.setAttribute('data-current',n+1); numEl.setAttribute('data-total',total); }
      const note = slides[n].querySelector('.notes, aside.notes, .speaker-notes');
      notes.innerHTML = note ? note.innerHTML : '';
      const hashTarget = '#/'+(n+1);
      if (location.hash !== hashTarget) history.replaceState(null,'',hashTarget);
      slides[n].querySelectorAll('[data-anim]').forEach(el => { const a=el.getAttribute('data-anim'); el.classList.remove('anim-'+a); void el.offsetWidth; el.classList.add('anim-'+a); });
      slides[n].querySelectorAll('.counter').forEach(el => {
        const target=parseFloat(el.getAttribute('data-to')||el.textContent); const dur=parseInt(el.getAttribute('data-dur')||'1200',10);
        const start=performance.now(); const from=0;
        function tick(now){ const t=Math.min(1,(now-start)/dur); const v=from+(target-from)*(1-Math.pow(1-t,3)); el.textContent=(target%1===0)?Math.round(v):v.toFixed(1); if(t<1)requestAnimationFrame(tick); }
        requestAnimationFrame(tick);
      });
      if (!fromRemote && bc) bc.postMessage({ type:'go', idx:n });
    }

    if (bc) {
      bc.onmessage = function(e) {
        if (!e.data) return;
        if (e.data.type==='go'&&typeof e.data.idx==='number') go(e.data.idx,true);
        else if (e.data.type==='theme'&&e.data.name) { const i=themes.indexOf(e.data.name); if(i>=0)themeIdx=i; applyTheme(e.data.name); }
      };
    }

    function toggleNotes(force){ notes.classList.toggle('open',force!==undefined?force:!notes.classList.contains('open')); }
    function toggleOverview(force){ overview.classList.toggle('open',force!==undefined?force:!overview.classList.contains('open')); }

    let presenterWin = null;
    function openPresenterWindow() {
      if (presenterWin && !presenterWin.closed) { presenterWin.focus(); return; }
      const deckUrl = location.protocol+'//'+location.host+location.pathname;
      const slideMeta = slides.map((s,i) => {
        const note = s.querySelector('.notes, aside.notes, .speaker-notes');
        return { title: s.getAttribute('data-title')||(s.querySelector('h1,h2,h3')||{}).textContent||('Slide '+(i+1)), notes: note?note.innerHTML:'' };
      });
      const currentTheme = root.getAttribute('data-theme')||(themes[themeIdx]||'');
      presenterWin = window.open('','html-ppt-presenter','width=1280,height=820,menubar=no,toolbar=no');
      if (!presenterWin) { alert('请允许弹出窗口以使用演讲者视图'); return; }
      // Build presenter HTML
      const ph = buildPresenterHTML(deckUrl,slideMeta,total,idx,CHANNEL_NAME,currentTheme);
      presenterWin.document.open(); presenterWin.document.write(ph); presenterWin.document.close();
    }

    function buildPresenterHTML(deckUrl,slideMeta,total,startIdx,channelName,currentTheme) {
      const metaJSON=JSON.stringify(slideMeta); const deckUrlJSON=JSON.stringify(deckUrl);
      const channelJSON=JSON.stringify(channelName); const themeJSON=JSON.stringify(currentTheme||'');
      const storageKey='html-ppt-presenter:'+location.pathname;
      return `<!DOCTYPE html><html lang="zh-CN"><head><meta charset="utf-8"><title>Presenter View</title>
<style>*{margin:0;padding:0;box-sizing:border-box}html,body{width:100%;height:100%;overflow:hidden;background:#1a1d24;color:#e6edf3;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","Noto Sans SC",sans-serif}
#stage{position:absolute;inset:0;overflow:hidden}.pcard{position:absolute;background:#0d1117;border:1px solid rgba(255,255,255,.1);border-radius:12px;box-shadow:0 8px 32px rgba(0,0,0,.45);display:flex;flex-direction:column;overflow:hidden;min-width:180px;min-height:100px;transition:box-shadow .2s,border-color .2s}
.pcard.dragging{box-shadow:0 16px 48px rgba(0,0,0,.6),0 0 0 2px rgba(88,166,255,.5);border-color:#58a6ff;z-index:9999}
.pcard-head{display:flex;align-items:center;gap:10px;padding:8px 12px;background:rgba(255,255,255,.04);border-bottom:1px solid rgba(255,255,255,.06);cursor:move;user-select:none;flex-shrink:0}
.pcard-dot{width:8px;height:8px;border-radius:50%;background:var(--dot-color,#58a6ff);flex-shrink:0}
.pcard-title{font-size:11px;letter-spacing:.15em;text-transform:uppercase;font-weight:700;color:#8b949e;flex:1}
.pcard-meta{font-size:11px;color:#6e7681}
.pcard-body{flex:1;position:relative;overflow:hidden;min-height:0}
.pcard-preview .pcard-body{background:#000}.pcard-preview iframe{position:absolute;top:0;left:0;width:1920px;height:1080px;border:none;transform-origin:top left;pointer-events:none;background:transparent}
.pcard-notes .pcard-body{padding:14px 18px;overflow-y:auto;font-size:18px;line-height:1.75;color:#d0d7de;font-family:"Noto Sans SC",-apple-system,sans-serif}
.pcard-notes .pcard-body p{margin:0 0 .7em 0}.pcard-notes .pcard-body strong{color:#f0883e}.pcard-notes .pcard-body em{color:#58a6ff;font-style:normal}
.pcard-timer .pcard-body{display:flex;flex-direction:column;gap:14px;padding:18px 20px;justify-content:center}
.timer-display{font-family:"SF Mono","JetBrains Mono",monospace;font-size:42px;font-weight:700;color:#3fb950;letter-spacing:.04em;line-height:1}
.timer-row{display:flex;align-items:center;gap:12px;font-size:14px;color:#8b949e}.timer-row .label{font-size:10px;letter-spacing:.15em;text-transform:uppercase;color:#6e7681}.timer-row .val{color:#e6edf3;font-weight:600;font-family:"SF Mono",monospace}
.timer-controls{display:flex;gap:8px;flex-wrap:wrap}.timer-btn{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);color:#e6edf3;padding:6px 12px;border-radius:6px;font-size:12px;cursor:pointer;font-family:inherit}.timer-btn:hover{background:rgba(88,166,255,.15);border-color:#58a6ff}
.pcard-resize{position:absolute;right:0;bottom:0;width:18px;height:18px;cursor:nwse-resize;z-index:5}
.hint-bar{position:fixed;bottom:0;left:0;right:0;background:rgba(0,0,0,.6);backdrop-filter:blur(10px);border-top:1px solid rgba(255,255,255,.08);padding:6px 16px;font-size:11px;color:#8b949e;display:flex;gap:18px;align-items:center;z-index:1000}
.hint-bar kbd{background:rgba(255,255,255,.08);padding:1px 6px;border-radius:3px;font-family:"SF Mono",monospace;font-size:10px;border:1px solid rgba(255,255,255,.1);color:#e6edf3}
body.is-dragging-card *{user-select:none!important}body.is-dragging-card iframe{pointer-events:none!important}
</style></head><body>
<div id="stage">
<div class="pcard pcard-preview" id="card-cur" style="--dot-color:#58a6ff;left:16px;top:16px;width:55%;height:62%"><div class="pcard-head" data-drag><span class="pcard-dot"></span><span class="pcard-title">CURRENT</span><span class="pcard-meta" id="cur-meta">—</span></div><div class="pcard-body"><iframe id="iframe-cur"></iframe></div></div>
<div class="pcard pcard-preview" id="card-nxt" style="--dot-color:#bc8cff;left:55%;top:16px;width:45%;height:42%"><div class="pcard-head" data-drag><span class="pcard-dot"></span><span class="pcard-title">NEXT</span><span class="pcard-meta" id="nxt-meta">—</span></div><div class="pcard-body"><iframe id="iframe-nxt"></iframe></div></div>
<div class="pcard pcard-notes" id="card-notes" style="--dot-color:#f0883e;left:55%;top:42%;width:45%;height:58%"><div class="pcard-head" data-drag><span class="pcard-dot"></span><span class="pcard-title">SPEAKER SCRIPT · 逐字稿</span></div><div class="pcard-body" id="notes-body"></div></div>
<div class="pcard pcard-timer" id="card-timer" style="--dot-color:#3fb950;left:16px;top:62%;width:55%;height:38%"><div class="pcard-head" data-drag><span class="pcard-dot"></span><span class="pcard-title">TIMER</span></div><div class="pcard-body"><div class="timer-display" id="timer-display">00:00</div><div class="timer-row"><span class="label">Slide</span><span class="val" id="timer-count">1 / ${total}</span></div><div class="timer-controls"><button class="timer-btn" id="btn-prev">← Prev</button><button class="timer-btn" id="btn-next">Next →</button><button class="timer-btn" id="btn-reset">⏱ Reset</button></div></div></div>
</div>
<div class="hint-bar"><span><kbd>← →</kbd> 翻页</span><span><kbd>R</kbd> 重置计时</span><span><kbd>Esc</kbd> 关闭</span></div>
<script>(function(){
var slideMeta=${metaJSON};var total=${total};var idx=${startIdx};var deckUrl=${deckUrlJSON};var STORAGE_KEY=${JSON.stringify(storageKey)};
var bc;try{bc=new BroadcastChannel(${channelJSON});}catch(e){}
var iframeCur=document.getElementById('iframe-cur'),iframeNxt=document.getElementById('iframe-nxt'),notesBody=document.getElementById('notes-body'),curMeta=document.getElementById('cur-meta'),nxtMeta=document.getElementById('nxt-meta'),timerDisplay=document.getElementById('timer-display'),timerCount=document.getElementById('timer-count');
var iframeReady={cur:false,nxt:false};var currentTheme=${themeJSON};
function rescaleIframe(iframe){if(!iframe||iframe.style.display==='none')return;var body=iframe.parentElement;var cw=body.clientWidth,ch=body.clientHeight;if(!cw||!ch)return;var s=Math.min(cw/1920,ch/1080);iframe.style.transform='scale('+s+')';var sw=1920*s,sh=1080*s;iframe.style.left=Math.max(0,(cw-sw)/2)+'px';iframe.style.top=Math.max(0,(ch-sh)/2)+'px';}
function rescaleAll(){rescaleIframe(iframeCur);rescaleIframe(iframeNxt);}
window.addEventListener('resize',rescaleAll);
document.querySelectorAll('[data-drag]').forEach(function(handle){handle.addEventListener('mousedown',function(e){if(e.button!==0)return;var card=handle.closest('.pcard');if(!card)return;e.preventDefault();card.classList.add('dragging');document.body.classList.add('is-dragging-card');var startX=e.clientX,startY=e.clientY,startL=parseInt(card.style.left,10)||0,startT=parseInt(card.style.top,10)||0;function onMove(ev){card.style.left=Math.max(0,Math.min(window.innerWidth-100,startL+ev.clientX-startX))+'px';card.style.top=Math.max(0,Math.min(window.innerHeight-50,startT+ev.clientY-startY))+'px';}function onUp(){card.classList.remove('dragging');document.body.classList.remove('is-dragging-card');document.removeEventListener('mousemove',onMove);document.removeEventListener('mouseup',onUp);}document.addEventListener('mousemove',onMove);document.addEventListener('mouseup',onUp);});});
function update(n){n=Math.max(0,Math.min(total-1,n));idx=n;if(iframeReady.cur)try{iframeCur.contentWindow.postMessage({type:'preview-goto',idx:n},'*');}catch(e){}curMeta.textContent=(n+1)+'/'+total;if(n+1<total){iframeNxt.style.display='';if(iframeReady.nxt)try{iframeNxt.contentWindow.postMessage({type:'preview-goto',idx:n+1},'*');}catch(e){}nxtMeta.textContent=(n+2)+'/'+total;}else{iframeNxt.style.display='none';nxtMeta.textContent='END';}notesBody.innerHTML=slideMeta[n].notes||'<span style="color:#484f58;font-style:italic">（这一页还没有逐字稿）</span>';timerCount.textContent=(n+1)+' / '+total;}
var tStart=Date.now();setInterval(function(){var s=Math.floor((Date.now()-tStart)/1000);timerDisplay.textContent=String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');},1000);
function resetTimer(){tStart=Date.now();timerDisplay.textContent='00:00';}
if(bc){bc.onmessage=function(e){if(!e.data)return;if(e.data.type==='go')update(e.data.idx);else if(e.data.type==='theme'&&e.data.name){currentTheme=e.data.name;[iframeCur,iframeNxt].forEach(function(f){try{f.contentWindow.postMessage({type:'preview-theme',name:e.data.name},'*');}catch(err){}});}};}
function go(n){update(n);if(bc)bc.postMessage({type:'go',idx:idx});}
document.getElementById('btn-prev').addEventListener('click',function(){go(idx-1);});
document.getElementById('btn-next').addEventListener('click',function(){go(idx+1);});
document.getElementById('btn-reset').addEventListener('click',resetTimer);
document.addEventListener('keydown',function(e){if(e.metaKey||e.ctrlKey||e.altKey)return;switch(e.key){case'ArrowRight':case' ':case'PageDown':go(idx+1);e.preventDefault();break;case'ArrowLeft':case'PageUp':go(idx-1);e.preventDefault();break;case'Home':go(0);break;case'End':go(total-1);break;case'r':case'R':resetTimer();break;case'Escape':window.close();break;}});
window.addEventListener('message',function(e){if(!e.data||e.data.type!=='preview-ready')return;var iframe=null;if(e.source===iframeCur.contentWindow){iframeReady.cur=true;iframe=iframeCur;try{iframeCur.contentWindow.postMessage({type:'preview-goto',idx:idx},'*');}catch(err){}}else if(e.source===iframeNxt.contentWindow){iframeReady.nxt=true;iframe=iframeNxt;try{iframeNxt.contentWindow.postMessage({type:'preview-goto',idx:idx+1<total?idx+1:idx},'*');}catch(err){}}if(iframe&&currentTheme)try{iframe.contentWindow.postMessage({type:'preview-theme',name:currentTheme},'*');}catch(err){}if(iframe)rescaleIframe(iframe);});
iframeCur.addEventListener('load',function(){rescaleIframe(iframeCur);});
iframeNxt.addEventListener('load',function(){rescaleIframe(iframeNxt);});
iframeCur.src=deckUrl+'?preview='+(idx+1);if(idx+1<total)iframeNxt.src=deckUrl+'?preview='+(idx+2);
notesBody.innerHTML=slideMeta[idx].notes||'<span style="color:#484f58;font-style:italic">（这一页还没有逐字稿）</span>';
curMeta.textContent=(idx+1)+'/'+total;nxtMeta.textContent=(idx+2<total?(idx+2):'END');timerCount.textContent=(idx+1)+' / '+total;
})();<`+`/script></body></html>`;
    }

    function fullscreen(){ const el=document.documentElement; if(!document.fullscreenElement)el.requestFullscreen&&el.requestFullscreen(); else document.exitFullscreen&&document.exitFullscreen(); }

    const root=document.documentElement;
    const themesAttr=root.getAttribute('data-themes')||document.body.getAttribute('data-themes');
    const themes=themesAttr?themesAttr.split(',').map(s=>s.trim()).filter(Boolean):[];
    let themeIdx=0;
    let themeBase=root.getAttribute('data-theme-base');
    if(!themeBase){const existingLink=document.getElementById('theme-link');if(existingLink){const rawHref=existingLink.getAttribute('href')||'';const ls=rawHref.lastIndexOf('/');themeBase=ls>=0?rawHref.substring(0,ls+1):'assets/themes/';}else{themeBase='assets/themes/';}}
    function applyTheme(name){let link=document.getElementById('theme-link');if(!link){link=document.createElement('link');link.rel='stylesheet';link.id='theme-link';document.head.appendChild(link);}link.href=themeBase+name+'.css';root.setAttribute('data-theme',name);}
    function cycleTheme(fromRemote){if(!themes.length)return;themeIdx=(themeIdx+1)%themes.length;const name=themes[themeIdx];applyTheme(name);if(!fromRemote&&bc)bc.postMessage({type:'theme',name:name});}

    let animIdx=0;
    function cycleAnim(){animIdx=(animIdx+1)%ANIMS.length;const a=ANIMS[animIdx];const target=slides[idx].querySelector('[data-anim-target]')||slides[idx];ANIMS.forEach(x=>target.classList.remove('anim-'+x));void target.offsetWidth;target.classList.add('anim-'+a);target.setAttribute('data-anim',a);}

    document.addEventListener('keydown',function(e){
      if(e.metaKey||e.ctrlKey||e.altKey)return;
      switch(e.key){
        case'ArrowRight':case' ':case'PageDown':case'Enter':go(idx+1);e.preventDefault();break;
        case'ArrowLeft':case'PageUp':case'Backspace':go(idx-1);e.preventDefault();break;
        case'Home':go(0);break;case'End':go(total-1);break;
        case'f':case'F':fullscreen();break;
        case's':case'S':openPresenterWindow();break;
        case'n':case'N':toggleNotes();break;
        case'o':case'O':toggleOverview();break;
        case't':case'T':cycleTheme();break;
        case'a':case'A':cycleAnim();break;
        case'Escape':toggleOverview(false);toggleNotes(false);break;
      }
    });

    function fromHash(){const m=/^#\/(\d+)/.exec(location.hash||'');if(m)go(Math.max(0,parseInt(m[1],10)-1));}
    window.addEventListener('hashchange',fromHash);
    fromHash();
    go(idx);
  });
})();
