(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var yr = $('#yr'); if (yr) yr.textContent = new Date().getFullYear();

  // carousel buttons (user-triggered scroll)
  var car = $('#carousel');
  if (car) {
    var step = function (d) { car.scrollBy({ left: d * Math.max(280, car.clientWidth * 0.8), behavior: 'smooth' }); };
    var p = $('.car-btn.prev'), n = $('.car-btn.next');
    if (p) p.addEventListener('click', function () { step(-1); });
    if (n) n.addEventListener('click', function () { step(1); });
  }

  // brand filter on the work page
  var filters = $('#filters');
  if (filters) {
    filters.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      $$('button', filters).forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
      b.setAttribute('aria-pressed', 'true');
      var f = b.getAttribute('data-f');
      $$('#gallery .tile').forEach(function (t) { t.hidden = !(f === 'all' || t.getAttribute('data-brand') === f); });
    });
  }

  // tabs on the about page
  var tabs = $$('.tabs [role=tab]');
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { select(i); });
    t.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { select((i + 1) % tabs.length); tabs[(i + 1) % tabs.length].focus(); }
      if (e.key === 'ArrowLeft') { select((i + tabs.length - 1) % tabs.length); tabs[(i + tabs.length - 1) % tabs.length].focus(); }
    });
  });
  function select(i) {
    tabs.forEach(function (t, j) {
      t.setAttribute('aria-selected', j === i ? 'true' : 'false');
      t.tabIndex = j === i ? 0 : -1;
      var panel = document.getElementById(t.getAttribute('aria-controls'));
      if (panel) panel.hidden = j !== i;
    });
  }

  // contact form -> opens the visitor's email app, no server needed
  var form = $('#cform');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var note = $('#fnote'), d = new FormData(form);
      var name = (d.get('name') || '').trim(), email = (d.get('email') || '').trim(), msg = (d.get('msg') || '').trim();
      if (!name || !email || !msg || email.indexOf('@') < 1) {
        note.textContent = 'Please fill in your name, a valid email and a message.';
        note.className = 'form-note err'; return;
      }
      note.className = 'form-note';
      note.textContent = 'Opening your email app. If nothing opens, email lilyfaith072@gmail.com directly.';
      var body = msg + '\n\nFrom: ' + name + ' (' + email + ')';
      window.location.href = 'mailto:lilyfaith072@gmail.com?subject=' + encodeURIComponent('Portfolio enquiry from ' + name) + '&body=' + encodeURIComponent(body);
    });
  }

  // lightbox
  var lb = $('#lb'); if (!lb) return;
  var lbImg = $('#lbImg'), lbCap = $('#lbCap'), list = [], idx = 0, last = null;
  function show() { var a = list[idx]; var im = $('img', a); lbImg.src = a.getAttribute('href'); lbImg.alt = im ? im.alt : ''; lbCap.textContent = im ? im.alt : ''; }
  function open(a) {
    var g = a.getAttribute('data-zoom');
    list = $$('a.tile[data-zoom="' + g + '"]').filter(function (x) { return !x.hidden; });
    idx = list.indexOf(a); last = a; show(); lb.hidden = false; document.body.style.overflow = 'hidden'; $('.lb-close', lb).focus();
  }
  function close() { lb.hidden = true; document.body.style.overflow = ''; if (last) last.focus(); }
  function move(n) { idx = (idx + n + list.length) % list.length; show(); }
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a.tile'); if (a) { e.preventDefault(); open(a); }
  });
  $('.lb-close', lb).addEventListener('click', close);
  $('.prev', lb).addEventListener('click', function () { move(-1); });
  $('.next', lb).addEventListener('click', function () { move(1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
  document.addEventListener('keydown', function (e) {
    if (lb.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') move(-1);
    if (e.key === 'ArrowRight') move(1);
    if (e.key === 'Tab') {
      var f = $$('button', lb), first = f[0], lastb = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); lastb.focus(); }
      else if (!e.shiftKey && document.activeElement === lastb) { e.preventDefault(); first.focus(); }
    }
  });
})();
