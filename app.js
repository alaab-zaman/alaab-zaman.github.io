(function(){
'use strict';
const GAMES = window.GAMES || [];

function cardHTML(g){
  return '<a class="card" href="game.html?id='+encodeURIComponent(g.id)+'" aria-label="'+g.en+'">'
    + '<img loading="lazy" src="'+g.thumb+'" alt="">'
    + '<div class="card-body"><div class="card-title">'+g.en+'</div>'
    + '<div class="card-meta"><span class="plat-badge">'+g.p+'</span><span>'+(g.y||'')+'</span></div>'
    + '</div></a>';
}

/* ---------- Home page ---------- */
const grid = document.getElementById('grid');
if (grid) {
  const searchInput = document.getElementById('searchInput');
  const resultsCount = document.getElementById('resultsCount');
  document.getElementById('totalCount').textContent = GAMES.length;
  function render(){
    const q = (searchInput.value||'').trim().toLowerCase();
    const list = q ? GAMES.filter(g => g.en.toLowerCase().includes(q) || g.t.includes(q)) : GAMES;
    grid.innerHTML = list.map(cardHTML).join('');
    const emptyMsg = document.getElementById('emptyMsg');
    if (emptyMsg) emptyMsg.style.display = list.length ? 'none' : 'block';
    resultsCount.textContent = 'عرض ' + list.length + ' من أصل ' + GAMES.length + ' ألعاب';
  }
  let deb;
  searchInput.addEventListener('input', ()=>{ clearTimeout(deb); deb=setTimeout(render,150); });
  render();
}

/* ---------- Game page ---------- */
const playerWrap = document.getElementById('playerWrap');
if (playerWrap) {
  const id = new URLSearchParams(location.search).get('id');
  const g = GAMES.find(x=>x.id===id);
  const relatedGrid = document.getElementById('relatedGrid');
  if (!g) {
    document.getElementById('gTitle').textContent = 'اللعبة غير موجودة';
  } else {
    document.title = g.en + ' — ألعاب زمان';
    document.getElementById('gTitle').textContent = g.en;
    document.getElementById('gMeta').textContent = [g.y, g.pub, g.t].filter(Boolean).join(' · ');
    const lic = document.getElementById('gLicense');
    lic.textContent = g.lic;
    lic.href = g.licUrl;
    const src = document.getElementById('gSource');
    src.href = g.srcUrl;
    if (g.srcLabel) src.textContent = g.srcLabel;
    if (g.codeUrl) {
      const c = document.createElement('a');
      c.href = g.codeUrl; c.target = '_blank'; c.rel = 'noopener'; c.className = 'src-link';
      c.textContent = 'المصدر الكامل للمشغّل (GPL) ↗';
      src.parentNode.insertBefore(c, src.nextSibling);
    }
    const hint = playerWrap.querySelector('.player-hint');
    if (g.vm === 'scummvm') {
      hint.textContent = '🎮 جاري تحميل اللعبة.. تُلعب بالفأرة — اضغط داخل المشغّل لبدء اللعب';
      const f = document.createElement('iframe');
      f.src = 'scummvm.html#--path=/' + g.vmPath + ' ' + g.vmTarget;
      f.style.width = '100%'; f.style.height = '100%'; f.style.border = '0';
      f.setAttribute('allow', 'autoplay; fullscreen; gamepad; keyboard; pointer-lock');
      f.setAttribute('allowfullscreen', '');
      playerWrap.innerHTML = ''; playerWrap.appendChild(f);
      document.getElementById('fsBtn').addEventListener('click', ()=>{
        (playerWrap.requestFullscreen || playerWrap.webkitRequestFullscreen || function(){}).call(playerWrap);
      });
      const related0 = GAMES.filter(x=>x.id!==g.id).slice(0,12);
      relatedGrid.innerHTML = related0.map(cardHTML).join('');
      return;
    }
    hint.textContent = '🎮 جاري تحميل اللعبة.. اضغط داخل المشغّل لبدء اللعب';
    const s = document.createElement('script');
    s.src = 'https://v8.js-dos.com/latest/js-dos.js';
    s.onload = () => {
      const holder = document.createElement('div');
      holder.id = 'dos';
      holder.style.width = '100%'; holder.style.height = '100%';
      playerWrap.innerHTML = ''; playerWrap.appendChild(holder);
      const d = Dos(holder, { style: 'default', url: g.bundle }); if (d.setAutoStart) d.setAutoStart(true);
    };
    s.onerror = () => { hint.textContent = 'تعذّر تحميل المشغّل. حدّث الصفحة وحاول مجدداً.'; };
    document.body.appendChild(s);
    document.getElementById('fsBtn').addEventListener('click', ()=>{
      (playerWrap.requestFullscreen || playerWrap.webkitRequestFullscreen || function(){}).call(playerWrap);
    });
    const related = GAMES.filter(x=>x.id!==g.id).slice(0,12);
    relatedGrid.innerHTML = related.map(cardHTML).join('');
  }
}
})();
