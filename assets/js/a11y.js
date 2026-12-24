// Accessibility menu. Loaded in <head> so saved choices apply before the page is drawn.
(function () {
  var root = document.documentElement, KEY = 'es-a11y', OPEN = 'es-a11y-open';
  var base = document.currentScript.src.replace(/assets\/js\/a11y\.js.*$/, '');
  var SIZES = [100, 115, 130, 150];
  var s = { size: 100 };
  try { s = Object.assign(s, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
  if (SIZES.indexOf(s.size) < 0) s.size = 100;
  var OPTS = [
    ['contrast', 'ניגודיות גבוהה'],
    ['links', 'הדגשת קישורים'],
    ['font', 'גופן קריא'],
    ['still', 'עצירת אנימציות וסרטונים']
  ];

  function apply() {
    OPTS.forEach(function (o) { root.classList.toggle('a11y-' + o[0], !!s[o[0]]); });
    root.classList.toggle('a11y-zoom', s.size > 100);
    root.style.setProperty('--a11y-zoom', s.size / 100);
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} }
  apply();

  var css = document.createElement('style');
  css.textContent = [
    'html.a11y-zoom body>*:not(.hdr):not(.mbar):not(.skip):not(.es-a11y):not(dialog){zoom:var(--a11y-zoom)}',
    'html.a11y-zoom :is(main,header.hero,footer) :is(div,section,article,form,ul,ol,li,p,label,h1,h2,h3,span,b){min-width:0}',
    'html.a11y-zoom :is(input,select,textarea,table){min-width:0;max-width:100%}html.a11y-zoom form :is(input,select,button){width:100%}',
    'html.a11y-zoom td{white-space:normal!important;overflow-wrap:anywhere}html.a11y-zoom .btn{white-space:normal!important}',
    'html.a11y-font body *:not(svg):not(svg *){font-family:Arial,"Arial Hebrew",sans-serif!important;letter-spacing:.02em!important}',
    'html.a11y-links body a{text-decoration:underline!important;text-underline-offset:4px!important;outline:2px solid currentColor!important;outline-offset:2px}',
    'html.a11y-still *,html.a11y-still *::before,html.a11y-still *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}',
    'html.a11y-contrast,html.a11y-contrast body,html.a11y-contrast body *:not(svg):not(svg *):not(img):not(video){background:#000!important;color:#fff!important;border-color:#fff!important;box-shadow:none!important;text-shadow:none!important}',
    'html.a11y-contrast body a,html.a11y-contrast body a *:not(svg):not(svg *){color:#ff0!important}',
    'html.a11y-contrast body button,html.a11y-contrast body .btn,html.a11y-contrast body input,html.a11y-contrast body select,html.a11y-contrast body textarea,html.a11y-contrast body .card,html.a11y-contrast body .form-card{outline:2px solid #fff!important;outline-offset:-2px}',
    'html.a11y-contrast .fx,html.a11y-contrast .lens,html.a11y-contrast .obj{display:none!important}',
    'html.a11y-contrast .logo .lg-dark{opacity:0!important}html.a11y-contrast .logo .lg-light{opacity:1!important}',
    '.es-a11y{position:fixed;left:16px;bottom:16px;z-index:95;font:16px/1.4 Heebo,Arial,sans-serif;direction:rtl}',
    '.es-a11y button{font:inherit;cursor:pointer}',
    '.es-a11y-btn{width:52px;height:52px;border-radius:50%;border:2px solid #fff!important;background:#0B4F9E!important;color:#fff!important;display:grid;place-items:center;padding:0;box-shadow:0 6px 18px rgba(0,0,0,.4)}',
    '.es-a11y-btn svg{width:32px;height:32px}',
    '.es-a11y-panel{position:absolute;left:0;bottom:62px;width:min(290px,calc(100vw - 32px));max-height:calc(100vh - 170px);overflow:auto;background:#fff;color:#14233B;border-radius:16px;padding:18px;box-shadow:0 14px 44px rgba(0,0,0,.45);border:1px solid #5E6475}',
    '.es-a11y-panel[hidden]{display:none!important}',
    '.es-a11y-panel h2{font:700 20px/1.3 Heebo,Arial,sans-serif;margin:0 0 12px}',
    '.es-a11y-panel button{display:block;width:100%;min-height:44px;margin:0 0 8px;padding:9px 12px;border-radius:10px;border:1.5px solid #5E6475;background:#fff;color:#14233B;text-align:right}',
    '.es-a11y-panel button[aria-pressed=true]{background:#14233B;color:#fff}',
    '.es-a11y-panel button[aria-pressed=true]::before{content:"✓ "}',
    '.es-a11y-size{display:grid;grid-template-columns:44px 1fr 44px;align-items:center;text-align:center;margin-bottom:8px}',
    '.es-a11y-size button{margin:0;text-align:center;font-weight:700;padding:0}',
    '.es-a11y-panel button:disabled{opacity:.5;cursor:default}',
    '.es-a11y-panel a{color:#0B4F9E;text-decoration:underline;display:inline-block;padding:8px 0}',
    '.es-a11y :focus-visible{outline:3px solid #0B4F9E!important;outline-offset:2px}',
    '.es-a11y-btn:focus-visible{outline:3px solid #14233B!important;box-shadow:0 0 0 6px #fff}',
    '@media (max-width:860px){.es-a11y{left:10px;bottom:88px}.es-a11y-btn{width:46px;height:46px}.es-a11y-btn svg{width:28px;height:28px}}',
    '@media print{.es-a11y{display:none}}'
  ].join('\n');
  document.head.appendChild(css);

  document.addEventListener('DOMContentLoaded', function () {
    var box = document.createElement('div');
    box.className = 'es-a11y';
    box.setAttribute('role', 'region');
    box.setAttribute('aria-label', 'נגישות');
    box.innerHTML =
      '<button type="button" class="es-a11y-btn" aria-expanded="false" aria-controls="es-a11y-panel" aria-label="תפריט נגישות">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="4.4" r="2.1" fill="currentColor"/><path d="M4.5 8.2l5 1.3v4L7.6 20M19.5 8.2l-5 1.3v4l1.9 6.5M9.5 9.5h5M9.5 13.5h5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>' +
      '<div class="es-a11y-panel" id="es-a11y-panel" hidden><h2>תפריט נגישות</h2>' +
      '<div class="es-a11y-size" role="group" aria-label="גודל התצוגה"><button type="button" data-step="1" aria-label="הגדלה">+</button><span aria-live="polite"></span><button type="button" data-step="-1" aria-label="הקטנה">−</button></div>' +
      OPTS.map(function (o) { return '<button type="button" data-opt="' + o[0] + '">' + o[1] + '</button>'; }).join('') +
      '<button type="button" data-reset>איפוס ההגדרות</button><a href="' + base + 'general-4/">הצהרת נגישות</a></div>';
    var skip = document.querySelector('.skip');
    if (skip) skip.after(box); else document.body.prepend(box);

    var btn = box.querySelector('.es-a11y-btn'), panel = box.querySelector('.es-a11y-panel'), live = box.querySelector('[aria-live]');
    function draw() {
      box.querySelectorAll('[data-opt]').forEach(function (b) { b.setAttribute('aria-pressed', !!s[b.dataset.opt]); });
      live.textContent = 'גודל ' + s.size + '%';
      box.querySelector('[data-step="1"]').disabled = s.size === SIZES[SIZES.length - 1];
      box.querySelector('[data-step="-1"]').disabled = s.size === SIZES[0];
    }
    function toggle(open) { panel.hidden = !open; btn.setAttribute('aria-expanded', open); }
    // The homepage builds its scroll scenes at load time, so motion and size changes need a reload there.
    function commit(heavy, sel) {
      save();
      if (heavy && root.hasAttribute('data-a11y-reload')) {
        try { sessionStorage.setItem(OPEN, sel); } catch (e) {}
        location.reload(); return;
      }
      apply(); draw();
      var f = box.querySelector(sel); if (f && f.disabled) btn.focus();
    }
    btn.addEventListener('click', function () { toggle(panel.hidden); });
    box.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || b === btn) return;
      if (b.dataset.opt) { s[b.dataset.opt] = !s[b.dataset.opt]; commit(b.dataset.opt === 'still', '[data-opt="' + b.dataset.opt + '"]'); }
      else if (b.dataset.step) { s.size = SIZES[Math.max(0, Math.min(SIZES.length - 1, SIZES.indexOf(s.size) + +b.dataset.step))]; commit(true, '[data-step="' + b.dataset.step + '"]'); }
      else { var heavy = s.still || s.size > 100; s = { size: 100 }; commit(heavy, '[data-reset]'); }
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !panel.hidden) { toggle(false); btn.focus(); } });
    document.addEventListener('click', function (e) { if (!panel.hidden && !box.contains(e.target)) toggle(false); });
    draw();
    var again = null; try { again = sessionStorage.getItem(OPEN); sessionStorage.removeItem(OPEN); } catch (e) {}
    if (again) { toggle(true); var f = box.querySelector(again); (f && !f.disabled ? f : btn).focus({ preventScroll: true }); }
  });
})();
