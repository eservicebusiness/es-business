/* Checks the contact forms before sending, and explains in Hebrew, next to the field, what is missing. */
(function () {
  var n = 0;
  function problem(i) {
    var v = i.value.trim(), digits = v.replace(/\D/g, '');
    if (i.type === 'tel') {
      if (!v) return 'חסר מספר טלפון, כדי שאסתר תוכל לחזור אליכם.';
      if (digits.length < 9 || digits.length > 15 || /[^\d\s()+.\-]/.test(v)) return 'מספר הטלפון לא נראה מלא. לדוגמה: 052-1234567';
    } else if (i.type === 'email') {
      if (v && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return 'כתובת המייל לא נראית מלאה. אפשר לתקן, או להשאיר ריק.';
    } else if (i.required && v.length < 2) return 'חסר שם מלא.';
    return '';
  }
  function show(i, text) {
    var id = i.getAttribute('data-err'), box = id && document.getElementById(id);
    if (!box) {
      if (!text) return;
      box = document.createElement('small');
      box.id = id = 'form-err-' + (++n);
      box.style.cssText = 'display:block;margin-top:6px;font-size:15px;line-height:1.4;font-weight:600;color:' + (i.form.id === 'leadForm' ? '#FFB4AB' : '#B3261E');
      i.setAttribute('data-err', id);
      i.insertAdjacentElement('afterend', box);
    }
    box.textContent = text;
    box.hidden = !text;
    if (text) { i.setAttribute('aria-invalid', 'true'); i.setAttribute('aria-describedby', id); }
    else { i.removeAttribute('aria-invalid'); i.removeAttribute('aria-describedby'); }
  }
  document.querySelectorAll('.lead-form, #leadForm').forEach(function (f) {
    var fields = [].filter.call(f.querySelectorAll('input'), function (i) { return i.type !== 'hidden' && i.name !== '_honey'; });
    f.noValidate = true;
    f.addEventListener('submit', function (e) {
      var first = null;
      fields.forEach(function (i) { var p = problem(i); show(i, p); if (p && !first) first = i; });
      if (!first) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      first.focus();
    }, true);
    fields.forEach(function (i) { i.addEventListener('input', function () { if (i.hasAttribute('aria-invalid') && !problem(i)) show(i, ''); }); });
  });
})();
