/* Contact forms: the details go to Esther by email. If that fails, a ready WhatsApp message opens instead, so nothing is lost. */
window.esForm = {
  send: function (data) {
    data.page = location.pathname;
    try { data.page = decodeURI(data.page); } catch (_) {}
    var stop = window.AbortController ? new AbortController() : null;
    var timer = stop && setTimeout(function () { stop.abort(); }, 8000);
    return fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data), signal: stop ? stop.signal : undefined })
      .then(function (r) { return r.ok ? r.json() : { ok: false }; })
      .then(function (j) { return !!(j && j.ok); }, function () { return false; })
      .then(function (ok) { clearTimeout(timer); return ok; });
  },
  whatsapp: function (lines) { return 'https://wa.me/972522457117?text=' + encodeURIComponent(lines.join('\n')); },
  open: function (url) {
    var w = window.open(url, '_blank');
    if (w) { try { w.opener = null; } catch (_) {} } else location.href = url;
  }
};
document.querySelectorAll('.lead-form').forEach(function (f) {
  var KEYS = { 'שם': 'name', 'טלפון': 'phone', 'email': 'email', 'נושא': 'topic', 'הודעה': 'message', '_honey': 'trap' };
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    var btn = f.querySelector('button[type=submit]');
    if (btn.disabled) return;
    var d = new FormData(f), data = {}, lines = ['היי אסתר, ' + (d.get('_subject') || 'פנייה מהאתר')];
    d.forEach(function (v, k) {
      v = String(v).trim();
      if (KEYS[k]) data[KEYS[k]] = v;
      if (k.charAt(0) !== '_' && v) lines.push((k === 'email' ? 'אימייל' : k) + ': ' + v);
    });
    var label = btn.innerHTML, card = f.closest('.form-card'), thanks = card.querySelector('.form-thanks');
    btn.disabled = true;
    btn.textContent = 'שולחים…';
    window.esForm.send(data).then(function (ok) {
      btn.disabled = false;
      btn.innerHTML = label;
      thanks.querySelector('.by-mail').hidden = !ok;
      thanks.querySelector('.by-wa').hidden = ok;
      card.classList.add('sent');
      thanks.focus();
      if (ok) return;
      var url = window.esForm.whatsapp(lines);
      thanks.querySelector('.wa-again').href = url;
      window.esForm.open(url);
    });
  });
});
