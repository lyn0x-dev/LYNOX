(function () {
  var root = document.documentElement;
  var rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function $(i) { return document.getElementById(i); }
  function all(s) { return document.querySelectorAll(s); }

  var th = $('theme');
  if (th) th.addEventListener('click', function () {
    var c = root.getAttribute('data-theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    var n = c === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', n);
    try { localStorage.setItem('lx-theme', n); } catch (e) {}
  });

  var yr = $('yr'); if (yr) yr.textContent = new Date().getFullYear();

  var prog = $('prog'), tk = false;
  function pg() {
    tk = false;
    var h = root.scrollHeight - innerHeight;
    if (prog) prog.style.transform = 'scaleX(' + (h > 0 ? Math.min(1, scrollY / h) : 0) + ')';
  }
  addEventListener('scroll', function () { if (!tk) { tk = true; requestAnimationFrame(pg); } }, { passive: true });
  pg();

  var ds = all('details');
  ds.forEach(function (d) {
    d.addEventListener('toggle', function () { if (d.open) ds.forEach(function (o) { if (o !== d) o.open = false; }); });
  });

  var ck = $('clock');
  if (ck) {
    var tick = function () {
      try { ck.textContent = new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Cairo', hour: '2-digit', minute: '2-digit' }).format(new Date()); } catch (e) {}
    };
    tick(); setInterval(tick, 30000);
  }

  var ld = $('loader');
  if (ld && root.classList.contains('intro')) {
    try { sessionStorage.setItem('lx-intro', '1'); } catch (e) {}
    var bar = ld.querySelector('i'), num = ld.querySelector('.loader-num'), t0 = performance.now(), D = 900;
    var step = function (t) {
      var p = Math.min(1, (t - t0) / D);
      bar.style.transform = 'scaleX(' + p + ')';
      num.textContent = String(Math.round(p * 100)).padStart(3, '0');
      if (p < 1) requestAnimationFrame(step);
      else { ld.classList.add('out'); setTimeout(function () { root.classList.remove('intro'); }, 500); }
    };
    requestAnimationFrame(step);
    setTimeout(function () { root.classList.remove('intro'); }, 3500);
  }

  var tw = $('tw');
  if (tw) {
    var ph = ['npm run build --fast', 'deploy bot --24/7', 'ship clean-code', 'npm start'], pi = 0, ci = 0, del = false;
    if (rm) tw.textContent = ph[0];
    else (function loop() {
      var w = ph[pi]; ci += del ? -1 : 1; tw.textContent = w.slice(0, ci);
      var d = del ? 35 : 70;
      if (!del && ci === w.length) { del = true; d = 1400; }
      else if (del && ci === 0) { del = false; pi = (pi + 1) % ph.length; d = 350; }
      setTimeout(loop, d);
    })();
  }

  if ('IntersectionObserver' in window && !rm) {
    root.classList.add('js-rv');
    var ro = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); ro.unobserve(e.target); } });
    }, { threshold: 0.06 });
    all('section').forEach(function (s) { ro.observe(s); });
  }

  function copy(t, ok) {
    function fb() {
      var ta = document.createElement('textarea'); ta.value = t; ta.style.cssText = 'position:fixed;opacity:0';
      document.body.appendChild(ta); ta.select();
      var d = false; try { d = document.execCommand('copy'); } catch (e) {}
      document.body.removeChild(ta); if (d) ok();
    }
    try { navigator.clipboard.writeText(t).then(ok, fb); } catch (e) { fb(); }
  }
  function flash(b, msg) { var o = b.textContent; b.textContent = msg; setTimeout(function () { b.textContent = o; }, 1800); }
  all('[data-copy]').forEach(function (b) {
    b.addEventListener('click', function () { copy(b.getAttribute('data-copy'), function () { flash(b, 'تم النسخ'); }); });
  });

  var fc = all('[data-f]');
  fc.forEach(function (c) {
    c.addEventListener('click', function () {
      fc.forEach(function (x) { x.setAttribute('aria-pressed', x === c ? 'true' : 'false'); });
      var f = c.dataset.f;
      all('[data-cat]').forEach(function (r) { r.classList.toggle('hide', f !== 'all' && r.dataset.cat !== f); });
    });
  });

  var pf = $('pf');
  if (pf) {
    var types = all('#f-types .chip'), sel = '';
    var setT = function (t) { sel = t; types.forEach(function (c) { c.setAttribute('aria-pressed', c.textContent === t ? 'true' : 'false'); }); };
    types.forEach(function (c) { c.addEventListener('click', function () { setT(c.textContent === sel ? '' : c.textContent); }); });
    var PM = {
      nexus: ['تطبيق ويب كامل', 'NEXUS CLOUD DASHBOARD'], pulse: ['واجهات برمجية وAPIs', 'PULSE API GATEWAY'],
      cyberpay: ['تطبيق ويب كامل', 'CYBERPAY CHECKOUT'], sentinel: ['بوت أو نظام أتمتة', 'SENTINEL SERVER BOT'],
      aurora: ['تحسين واجهات وأداء', 'AURORA DARK UI KIT']
    };
    var q = new URLSearchParams(location.search).get('project');
    if (q && PM[q]) { setT(PM[q][0]); $('f-msg').value = 'مهتم بحل مماثل لـ ' + PM[q][1]; }
    pf.addEventListener('click', function (ev) {
      var b = ev.target.closest('[data-act]'); if (!b) return;
      var t = 'طلب مشروع جديد\nالاسم: ' + $('f-name').value + '\nللتواصل: ' + $('f-contact').value +
        '\nالنوع: ' + sel + '\nالتفاصيل: ' + $('f-msg').value;
      var a = b.dataset.act;
      if (a === 'mail') location.href = 'mailto:' + pf.dataset.email + '?subject=' + encodeURIComponent('طلب مشروع جديد') + '&body=' + encodeURIComponent(t);
      else if (a === 'wa') window.open(pf.dataset.wa + '?text=' + encodeURIComponent(t), '_blank', 'noopener');
      else copy(t, function () { flash(b, 'تم النسخ'); });
    });
  }
})();
