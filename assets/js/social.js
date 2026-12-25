/* Floating contact menu: small round copies of the footer's contact and social links. */
(function () {
  var src = document.querySelectorAll('.footer .social a');
  if (!src.length) return;
  var css = document.createElement('style');
  css.textContent =
    '.fab{position:fixed;left:20px;bottom:80px;z-index:58;display:flex;flex-direction:column-reverse;align-items:center;gap:8px}' +
    '.fab-list{display:flex;flex-direction:column;gap:8px}' +
    '.fab a,.fab button{width:42px;height:42px;padding:0;border:0;border-radius:50%;display:grid;place-items:center;cursor:pointer;color:#fff;box-shadow:0 0 0 2px #fff,0 8px 18px -6px rgba(8,16,30,.6);transition:transform .2s}' +
    '.fab a:hover,.fab button:hover{transform:scale(1.08)}' +
    '.fab a:focus-visible,.fab button:focus-visible{outline:3px solid #14233B;outline-offset:4px}' +
    '.fab svg{width:21px;height:21px}' +
    '.fab .s-insta{background:linear-gradient(60deg,#C2410C,#D6246A 42%,#A62BA0 72%,#6C3BC4)}.fab .s-fb{background:#0F66DB}.fab .s-wa{background:#25D366;color:#0A1424}' +
    '.fab .s-tel,.fab button{background:linear-gradient(140deg,#F6E3B0,#D9B676 55%,#C09553);color:#0A1424}' +
    '.fab:not(.open) .fab-list{display:none}' +
    '@media (min-width:1340px){.fab button{display:none}.fab .fab-list{display:flex!important}}' +
    '@media (max-width:860px){.fab{left:12px;bottom:146px}}' +
    '@media (prefers-reduced-motion:reduce){.fab *{transition:none!important}}' +
    '@media print{.fab{display:none}}';
  document.head.appendChild(css);
  var nav = document.createElement('nav'), list = document.createElement('div'), b = document.createElement('button');
  nav.className = 'fab';
  nav.setAttribute('aria-label', 'יצירת קשר ורשתות חברתיות');
  list.className = 'fab-list'; list.id = 'fab-list';
  src.forEach(function (a) {
    var c = a.cloneNode(true), t = a.textContent.trim(), s = c.querySelector('span');
    if (s) s.remove();
    c.setAttribute('aria-label', t); c.title = t;
    list.appendChild(c);
  });
  b.type = 'button';
  b.setAttribute('aria-controls', 'fab-list');
  function set(open) {
    nav.classList.toggle('open', open);
    b.setAttribute('aria-expanded', open);
    b.setAttribute('aria-label', open ? 'סגירת תפריט יצירת קשר' : 'יצירת קשר ורשתות חברתיות');
    b.innerHTML = open
      ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>'
      : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11H10l-4.5 4v-4H4z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><path d="M8 10.5h.01M12 10.5h.01M16 10.5h.01" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>';
  }
  b.addEventListener('click', function () { set(!nav.classList.contains('open')); });
  nav.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('open')) { set(false); b.focus(); } });
  set(false);
  nav.appendChild(b); nav.appendChild(list);
  document.body.appendChild(nav);
})();

/* Phone menu: a button in the header that opens the footer's list of pages. */
(function () {
  var bar = document.querySelector('.hdr .bar'), map = document.querySelector('.footer .f-nav'), logo = bar && bar.querySelector('.logo');
  if (!bar || !map || !logo) return;
  var row = logo.parentElement, b = document.createElement('button'), p = document.createElement('div'), nav = map.cloneNode(true);
  b.type = 'button'; b.className = 'm-btn'; b.setAttribute('aria-controls', 'm-panel');
  p.id = 'm-panel'; p.className = 'm-panel'; nav.setAttribute('aria-label', 'תפריט');
  var old = nav.querySelector('.f-home'), home = old.cloneNode(true); old.remove(); home.className = 'm-home';
  home.insertAdjacentHTML('afterbegin', '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11l8-7 8 7M6.5 9.5V20h11V9.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>');
  nav.insertBefore(home, nav.firstChild); p.appendChild(nav); row.appendChild(b); bar.parentElement.appendChild(p);
  function set(o) {
    p.hidden = !o; b.setAttribute('aria-expanded', o); b.setAttribute('aria-label', o ? 'סגירת התפריט' : 'פתיחת התפריט');
    b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + (o ? 'M6 6l12 12M18 6L6 18' : 'M4 7h16M4 12h16M4 17h16') + '" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>';
  }
  b.addEventListener('click', function () { set(p.hidden); });
  p.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !p.hidden) { set(false); b.focus(); } });
  document.addEventListener('click', function (e) { var path = e.composedPath(); if (!p.hidden && path.indexOf(p) < 0 && path.indexOf(b) < 0) set(false); });
  set(false);
})();
