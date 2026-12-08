(function () {
  document.getElementById('yr').textContent = new Date().getFullYear();

  const grid = document.getElementById('grid');
  const filters = document.getElementById('filters');
  const strip = document.getElementById('strip');
  const videosEl = document.getElementById('videos');
  const lb = document.getElementById('lb');
  const lbImg = document.getElementById('lbImg');
  const lbCap = document.getElementById('lbCap');

  let all = [], visible = [], idx = 0, lastFocus = null;

  fetch('assets/works.json')
    .then(r => r.json())
    .then(data => {
      all = data.filter(d => d.type === 'image');
      const vids = data.filter(d => d.type === 'video');
      document.getElementById('count').textContent = all.length;

      // hero strip: featured first, then the rest
      const strips = all.filter(d => d.featured).concat(all.filter(d => !d.featured)).slice(0, 12);
      strips.forEach(d => {
        const i = document.createElement('img');
        i.src = d.file; i.alt = d.label; i.decoding = 'async';
        i.width = d.w; i.height = d.h;
        i.addEventListener('click', () => { visible = all; open(all.indexOf(d), i); });
        strip.appendChild(i);
      });
      requestAnimationFrame(() => strip.classList.add('loaded'));

      const cats = ['All'].concat(Array.from(new Set(all.map(d => d.cat))));
      cats.forEach((c, n) => {
        const b = document.createElement('button');
        b.type = 'button'; b.textContent = c;
        b.setAttribute('aria-pressed', n === 0 ? 'true' : 'false');
        b.addEventListener('click', () => {
          filters.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', 'false'));
          b.setAttribute('aria-pressed', 'true');
          render(c);
        });
        filters.appendChild(b);
      });
      render('All');

      vids.forEach(v => {
        const a = document.createElement('a');
        a.href = 'https://drive.google.com/file/d/' + v.id + '/view';
        a.target = '_blank'; a.rel = 'noopener';
        a.textContent = 'Watch video: ' + v.label;
        videosEl.appendChild(a);
      });
    })
    .catch(() => { grid.textContent = 'The gallery could not load. Please refresh the page.'; });

  function render(cat) {
    visible = all.filter(d => cat === 'All' || d.cat === cat);
    grid.innerHTML = '';
    visible.forEach((d, i) => {
      const t = document.createElement('button');
      t.type = 'button'; t.className = 'tile';
      t.setAttribute('aria-label', 'View ' + d.label + ' full size');
      const img = document.createElement('img');
      img.src = d.file; img.alt = d.label; img.loading = 'lazy'; img.decoding = 'async';
      img.width = d.w; img.height = d.h;
      t.appendChild(img);
      t.addEventListener('click', () => open(i, t));
      grid.appendChild(t);
    });
  }

  function show() { const d = visible[idx]; lbImg.src = d.file; lbImg.alt = d.label; lbCap.textContent = d.label; }
  function open(i, from) {
    idx = i; lastFocus = from || document.activeElement; show();
    lb.hidden = false; document.body.style.overflow = 'hidden';
    lb.querySelector('.lb-close').focus();
  }
  function close() {
    lb.hidden = true; document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function step(n) { idx = (idx + n + visible.length) % visible.length; show(); }

  lb.querySelector('.lb-close').addEventListener('click', close);
  lb.querySelector('.prev').addEventListener('click', () => step(-1));
  lb.querySelector('.next').addEventListener('click', () => step(1));
  lb.addEventListener('click', e => { if (e.target === lb) close(); });
  document.addEventListener('keydown', e => {
    if (lb.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'Tab') { // keep focus inside the viewer
      const f = lb.querySelectorAll('button'); const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
})();
