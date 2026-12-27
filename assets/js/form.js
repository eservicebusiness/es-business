/* Contact forms: open a ready WhatsApp message to Esther with the details the visitor typed. */
document.querySelectorAll('.lead-form').forEach(function (f) {
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    var d = new FormData(f), lines = ['היי אסתר, ' + (d.get('_subject') || 'פנייה מהאתר')];
    if (d.get('_honey')) return;
    d.forEach(function (v, k) { v = String(v).trim(); if (k.charAt(0) !== '_' && v) lines.push((k === 'email' ? 'אימייל' : k) + ': ' + v); });
    var url = 'https://wa.me/972522457117?text=' + encodeURIComponent(lines.join('\n'));
    var card = f.closest('.form-card'), again = card.querySelector('.wa-again');
    if (again) again.href = url;
    var w = window.open(url, '_blank');
    if (w) { try { w.opener = null; } catch (_) {} } else location.href = url;
    card.classList.add('sent');
    card.querySelector('.form-thanks').focus();
  });
});
