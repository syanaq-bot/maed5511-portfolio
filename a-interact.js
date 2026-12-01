/* interactions: cursor, hover preview, lightbox, progress, counters, page fade */
(function () {
  var fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
  var reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;

  /* ---------- scroll progress ---------- */
  var bar = document.createElement('div');
  bar.className = 'progress';
  document.body.appendChild(bar);

  /* ---------- page fade on internal links ---------- */
  var fade = document.createElement('div');
  fade.className = 'fade-page';
  document.body.appendChild(fade);
  addEventListener('pageshow', function () { fade.classList.remove('on'); });
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a');
    if (!a) return;
    var href = a.getAttribute('href') || '';
    if (!href || href.indexOf('mailto:') === 0 || a.target === '_blank' || /^https?:/.test(href)) return;

    var url;
    try { url = new URL(href, location.href); } catch (err) { return; }

    // same page: scroll instead of navigating (otherwise the fade overlay would stay on top)
    if (url.pathname === location.pathname) {
      e.preventDefault();
      if (url.hash) {
        var target = document.querySelector(url.hash);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    if (href.charAt(0) === '#') return;
    e.preventDefault();
    fade.classList.add('on');
    setTimeout(function () { location.href = href; }, 200);
  });

  /* ---------- custom cursor ---------- */
  if (fine && !reduce) {
    var ring = document.createElement('div'); ring.className = 'cur';
    var dot = document.createElement('div'); dot.className = 'cur-dot';
    var lbl = document.createElement('div'); lbl.className = 'cur-label';
    document.body.appendChild(ring); document.body.appendChild(dot); document.body.appendChild(lbl);
    ring.style.opacity = 0; dot.style.opacity = 0;
    addEventListener('mousemove', function once(){
      ring.style.opacity = 1; dot.style.opacity = 1;
      removeEventListener('mousemove', once);
    }, { once:true });

    var mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my;
    addEventListener('mousemove', function (e) {
      mx = e.clientX; my = e.clientY;
      dot.style.transform = 'translate3d(' + (mx - 2.5) + 'px,' + (my - 2.5) + 'px,0)';
      lbl.style.left = mx + 'px'; lbl.style.top = (my + 34) + 'px';
    });
    (function loop() {
      rx += (mx - rx) * 0.16; ry += (my - ry) * 0.16;
      ring.style.transform = 'translate3d(' + (rx - 17) + 'px,' + (ry - 17) + 'px,0)';
      requestAnimationFrame(loop);
      /* ---------- deep links (#works, #about …) ---------- */
  (function () {
    var h = location.hash;
    if (!h || h.length < 2) return;
    var t = null;
    try { t = document.querySelector(h); } catch (err) { return; }
    if (!t) return;
    function go() { t.scrollIntoView({ block: 'start' }); }
    if (document.readyState === 'complete') go(); else addEventListener('load', go);
    setTimeout(go, 80);
    setTimeout(go, 400);
  })();
})();

    document.addEventListener('mouseover', function (e) {
      var t = e.target.closest('a,button,.row,.card,.figure');
      if (!t) { ring.classList.remove('hot'); lbl.classList.remove('on'); return; }
      ring.classList.add('hot');
      var isImg = t.classList.contains('figure');
      lbl.textContent = isImg ? 'OPEN' : '';
      lbl.classList.toggle('on', isImg);
    });
  }

  /* ---------- works list -> preview ---------- */
  var rows = document.querySelectorAll('.row');
  var pv = document.getElementById('wprev');
  var pvCap = document.getElementById('pvcap');
  if (rows.length && pv) {
    rows.forEach(function (r) {
      r.addEventListener('mouseenter', function () {
        var src = r.getAttribute('data-img');
        if (!src || pv.getAttribute('src') === src) return;
        pv.classList.remove('wipe');
        void pv.offsetWidth;
        pv.setAttribute('src', src);
        pv.classList.add('wipe');
        if (pvCap) pvCap.textContent = r.getAttribute('data-cap') || '';
      });
      r.addEventListener('focus', function () { r.dispatchEvent(new Event('mouseenter')); });
    });
  }

  /* ---------- lightbox ---------- */
  var lb = document.createElement('div');
  lb.className = 'lb';
  lb.innerHTML = '<button class="lb-close">CLOSE (ESC)</button><img alt="">';
  document.body.appendChild(lb);
  var lbImg = lb.querySelector('img');

  document.addEventListener('click', function (e) {
    var img = e.target.closest('.figure img');
    if (img) { lbImg.src = img.src; lb.classList.add('on'); }
  });
  lb.addEventListener('click', function () { lb.classList.remove('on'); });
  addEventListener('keydown', function (e) { if (e.key === 'Escape') lb.classList.remove('on'); });

  /* ---------- reveal on scroll ---------- */
  var rev = document.querySelectorAll('.reveal');
  if (rev.length) {
    var io3 = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) en.target.classList.add('in'); });
    }, { threshold: 0.2 });
    rev.forEach(function (el) { io3.observe(el); });
  }

  /* ---------- scroll progress update ---------- */
  var raf = null;
  addEventListener('scroll', function () {
    if (raf) return;
    raf = requestAnimationFrame(function () {
      var max = document.documentElement.scrollHeight - innerHeight;
      bar.style.width = (max > 0 ? (scrollY / max) * 100 : 0) + '%';
      raf = null;
    });
  }, { passive: true });
})();
