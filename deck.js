/* Poli88 deck: scale-to-fit stage + keyboard / click / swipe navigation.
   Slides are <section class="slide"> inside #stage, authored at 960 x 540. */
(function () {
  var W = 960, H = 540;
  var stage = document.getElementById('stage');
  var hud = document.getElementById('hud');
  var slides = [].slice.call(stage.querySelectorAll('.slide'));
  var cur = 0, hudT;

  // auto page numbers: <span class="pgno"></span> shows the slide's number if left empty
  slides.forEach(function (s, i) {
    s.dataset.n = i + 1;
    s.querySelectorAll('.pgno:empty').forEach(function (el) { el.textContent = String(i + 1).padStart(2, '0'); });
  });

  function fit() {
    var s = Math.min(innerWidth / W, innerHeight / H);
    stage.style.transform = 'translate(-50%,-50%) scale(' + s + ')';
  }

  // restart sprite animations whenever a slide becomes visible
  function restart(el) {
    el.querySelectorAll('.anim').forEach(function (a) {
      if (a.getAnimations) a.getAnimations().forEach(function (x) { x.currentTime = 0; x.play(); });
    });
  }

  /* ---------- hiệu ứng chuyển slide ----------
     Slide Hồi (.s-kinh): cả trang Hồi lăn mở ra khi đi vào, rồi cuộn vô khi sang slide khác.
     Các slide thường còn lại chuyển thẳng (không hiệu ứng). */
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fxc = document.createElement('canvas');
  fxc.id = 'fx'; fxc.width = W; fxc.height = H;
  stage.appendChild(fxc);
  var g = fxc.getContext('2d'), run = null, DUR = 760;
  function ease(p) { return p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2; }

  // trục gỗ sơn mài & bóng đổ mép cuộn đồng bộ với slide Hồi
  function drawRoller(cx, shadowLeft) {
    if (shadowLeft && cx > 15) {
      g.fillStyle = 'rgba(42,26,10,.28)'; g.fillRect(cx - 21, 0, 6, H);
      g.fillStyle = 'rgba(42,26,10,.16)'; g.fillRect(cx - 27, 0, 6, H);
      g.fillStyle = 'rgba(42,26,10,.08)'; g.fillRect(cx - 33, 0, 6, H);
    } else if (!shadowLeft && cx < W - 15) {
      g.fillStyle = 'rgba(42,26,10,.28)'; g.fillRect(cx + 15, 0, 6, H);
      g.fillStyle = 'rgba(42,26,10,.16)'; g.fillRect(cx + 21, 0, 6, H);
      g.fillStyle = 'rgba(42,26,10,.08)'; g.fillRect(cx + 27, 0, 6, H);
    }
    var x = cx - 15;
    g.fillStyle = '#d8c08e'; g.fillRect(shadowLeft ? x - 3 : x + 30, 48, 3, H - 96);
    var cols = ['#3b200c', '#6e3c19', '#a86832', '#c98c4e', '#4e2a10'];
    for (var i = 0; i < 5; i++) { g.fillStyle = cols[i]; g.fillRect(x + i * 6, 0, 6, H); }
    g.fillStyle = '#b88424'; g.fillRect(x - 4, 0, 38, 30); g.fillRect(x - 4, H - 30, 38, 30);
    g.fillStyle = '#e9b748'; g.fillRect(x - 2, 4, 34, 22); g.fillRect(x - 2, H - 26, 34, 22);
    g.fillStyle = '#fae08c'; g.fillRect(x + 8, 6, 10, 18); g.fillRect(x + 8, H - 24, 10, 18);
  }

  var step = 0;
  function startStepOf(s) {
    var q = location.search && new URLSearchParams(location.search).get('step');
    var max = stepsOf(s);
    if (q && max > 0) {
      var qn = parseInt(q, 10);
      if (qn >= 1 && qn <= max) return qn;
    }
    return parseInt(s.getAttribute('data-step-start') || '0', 10);
  }
  function stepsOf(s) {
    var els = s.querySelectorAll('[data-step]'), max = 0;
    for (var j = 0; j < els.length; j++) {
      var n = parseInt(els[j].getAttribute('data-step'), 10);
      if (n > max) max = n;
    }
    return max;
  }
  function applyStep(s, n) {
    step = n;
    var els = s.querySelectorAll('[data-step]');
    var picks = s.querySelectorAll('[data-pick]');
    s.classList.toggle('has-step', n > 0);
    for (var j = 0; j < els.length; j++) {
      var k = parseInt(els[j].getAttribute('data-step'), 10);
      els[j].classList.toggle('step-lit', k === n);
      els[j].classList.toggle('step-prev', n > 0 && k < n);
      els[j].classList.toggle('step-next', n > 0 && k > n);
    }
    for (var j = 0; j < picks.length; j++) {
      picks[j].classList.toggle('is-active', parseInt(picks[j].getAttribute('data-pick'), 10) === n);
    }
  }
  function show(i, instant) {
    if (instant) stage.classList.add('instant');
    applyStep(slides[cur], 0);
    slides[cur].classList.remove('on');
    cur = i;
    slides[cur].classList.add('on');
    applyStep(slides[cur], startStepOf(slides[cur]));
    restart(slides[cur]);
    var fr = slides[cur].querySelector('iframe');
    if (fr) {
      requestAnimationFrame(function () {
        try { fr.contentWindow && fr.contentWindow.postMessage({ type: 'poli88-slide-shown' }, '*'); } catch (err) {}
      });
    }
    if (instant) requestAnimationFrame(function () { requestAnimationFrame(function () { stage.classList.remove('instant'); }); });
  }

  function finishRun() {
    if (!run) return;
    cancelAnimationFrame(run.raf);
    if (run.el) {
      run.el.style.clipPath = '';
      run.el.classList.remove('fx-top');
    }
    if (cur !== run.to) show(run.to, true);
    g.clearRect(0, 0, W, H);
    run = null;
  }

  function transition(i) {
    finishRun();
    var toIsKinh = slides[i].classList.contains('s-kinh');
    var fromIsKinh = slides[cur].classList.contains('s-kinh');
    if (reduce || (!toIsKinh && !fromIsKinh)) return show(i, true);

    var dir = i >= cur ? 1 : -1;
    var mode = toIsKinh ? 'open' : 'close';
    var topEl = mode === 'open' ? slides[i] : slides[cur];
    topEl.classList.add('fx-top');
    if (mode === 'close') show(i, true);

    var t0 = performance.now();
    run = { to: i, el: topEl };
    (function frame(now) {
      var p = Math.min(1, (now - t0) / DUR), e = ease(p);
      var cx = Math.round(dir > 0 ? -18 + e * (W + 36) : W + 18 - e * (W + 36));
      var x = Math.max(0, Math.min(W, cx));
      var revealLeft = mode === 'open' ? dir > 0 : dir < 0;
      topEl.style.clipPath = revealLeft
        ? 'inset(0 ' + (W - x) + 'px 0 0)'
        : 'inset(0 0 0 ' + x + 'px)';
      g.clearRect(0, 0, W, H);
      if (p >= 1) {
        topEl.style.clipPath = '';
        topEl.classList.remove('fx-top');
        if (cur !== i) show(i, true);
        run = null;
        return;
      }
      drawRoller(cx, revealLeft);
      run.raf = requestAnimationFrame(frame);
    })(t0);
  }

  // slide đang tới (kể cả khi hiệu ứng chưa chạy xong) — bấm liên tục vẫn đi tiếp đúng
  function at() { return run ? run.to : cur; }

  function go(i, quiet) {
    i = Math.max(0, Math.min(slides.length - 1, i));
    if (i === at()) return;
    transition(i);
    if (!quiet) history.replaceState(null, '', '#' + (i + 1));
    hud.textContent = (i + 1) + ' / ' + slides.length;
    hud.classList.add('show');
    clearTimeout(hudT);
    hudT = setTimeout(function () { hud.classList.remove('show'); }, 1200);
  }

  function next() {
    var max = !run ? stepsOf(slides[cur]) : 0;
    if (max > 0 && step < max) { applyStep(slides[cur], step + 1); return; }
    go(at() + 1);
  }
  function prev() {
    if (!run && step > startStepOf(slides[cur])) { applyStep(slides[cur], step - 1); return; }
    go(at() - 1);
  }

  addEventListener('resize', fit);
  fit();

  addEventListener('keydown', function (e) {
    var k = e.key;
    if (['ArrowRight', 'ArrowDown', 'PageDown', ' ', 'Enter'].indexOf(k) >= 0) { e.preventDefault(); next(); }
    else if (['ArrowLeft', 'ArrowUp', 'PageUp', 'Backspace'].indexOf(k) >= 0) { e.preventDefault(); prev(); }
    else if (k === 'Home') go(0);
    else if (k === 'End') go(slides.length - 1);
    else if (k === 'f' || k === 'F') {
      if (!document.fullscreenElement) document.documentElement.requestFullscreen();
      else document.exitFullscreen();
    }
  });
  addEventListener('message', function (e) {
    if (!e.data || e.data.type !== 'poli88-deck-key') return;
    var k = e.data.key;
    if (k === 'ArrowRight' || k === 'PageDown') next();
    else if (k === 'ArrowLeft' || k === 'PageUp') prev();
    else if (k === 'Home') go(0);
    else if (k === 'End') go(slides.length - 1);
  });
  addEventListener('click', function (e) {
    var pick = e.target.closest && e.target.closest('[data-pick]');
    if (pick && slides[cur].contains(pick)) {
      applyStep(slides[cur], parseInt(pick.getAttribute('data-pick'), 10));
      return;
    }
    if (e.target.closest && e.target.closest('[data-no-nav], a, button, select, input, iframe')) return;
    e.clientX < innerWidth / 3 ? prev() : next();
  });
  var tx = null;
  addEventListener('touchstart', function (e) {
    if (e.target.closest && e.target.closest('[data-no-nav], iframe')) return;
    tx = e.touches[0].clientX;
  }, { passive: true });
  addEventListener('touchend', function (e) {
    if (tx === null) return;
    var dx = e.changedTouches[0].clientX - tx;
    if (Math.abs(dx) > 40) (dx < 0 ? next : prev)();
    tx = null;
  });
  addEventListener('hashchange', function () {
    var n = parseInt(location.hash.slice(1), 10);
    if (!isNaN(n) && n - 1 !== at()) go(n - 1, true);
  });

  var h = parseInt(location.hash.slice(1), 10);
  show(isNaN(h) ? 0 : Math.max(0, Math.min(slides.length - 1, h - 1)), true);   // mở trang: không hiệu ứng
})();
