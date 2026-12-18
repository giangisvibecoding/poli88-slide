/* Poli88 deck: scale-to-fit stage + keyboard / click / swipe navigation
   + Hệ thống chuyển cảnh 5 tầng chuẩn điện ảnh Tây Du — 100% GPU Compositor mượt 60/120fps:
     1. cuon       — Cuộn Kinh Trục Gỗ sơn mài (sprite offscreen dựng sẵn 1 lần + bụi vàng)
     2. may        — Vén Mây Tường Vân Lãng Lãng thuần CSS GPU (0ms CPU/frame)
     3. ban-do     — Mở Địa Đồ & Tàng Kinh dải ánh vàng thuần CSS GPU (chữ đứng yên 100%)
     4. kinh-chieu — Chiếu Bảo Kính hòa tan tĩnh + ánh gương vàng thuần CSS GPU
     5. trang      — Lật Trang Cổ Thư lướt nhẹ GPU 12px (slide cũ đứng tĩnh chống xé hình)
   Phím T đổi chế độ: Điện ảnh -> Nhẹ nhàng -> Tắt (tự tôn trọng prefers-reduced-motion). */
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

  // Thanh tiến trình hành trình 2.5px siêu mảnh ở đáy sân khấu
  var progWrap = document.createElement('div');
  progWrap.id = 'stage-progress';
  progWrap.setAttribute('aria-hidden', 'true');
  var progFill = document.createElement('i');
  progWrap.appendChild(progFill);
  stage.appendChild(progWrap);

  function updateProgress(idx) {
    var pct = slides.length > 1 ? (idx / (slides.length - 1)) * 100 : 100;
    progFill.style.width = pct.toFixed(2) + '%';
  }

  function fit() {
    var s = Math.min(innerWidth / W, innerHeight / H);
    stage.style.transform = 'translate(-50%,-50%) scale(' + s + ')';
  }

  // Chỉ khởi chạy lại các hiệu ứng vào 1 lần (.rise, .bar-grow); không bao giờ reset các vòng lặp vô hạn (mây, parallax, đứng nhún)
  function restartEntrances(el) {
    el.querySelectorAll('.rise, .bar-grow').forEach(function (a) {
      if (a.getAnimations) a.getAnimations().forEach(function (x) { x.currentTime = 0; x.play(); });
    });
  }

  /* ---------- Cấu hình chế độ hiệu ứng thân thiện mắt ---------- */
  var reduce = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  var fxMode = reduce ? 'off' : 'cinema';
  try {
    var savedMode = sessionStorage.getItem('poli88_fx_mode');
    if (savedMode === 'cinema' || savedMode === 'calm' || savedMode === 'off') fxMode = savedMode;
  } catch (e) {}

  var MODE_LABEL = {
    cinema: 'Chuyển cảnh: Điện ảnh (T)',
    calm: 'Chuyển cảnh: Nhẹ nhàng (T)',
    off: 'Chuyển cảnh: Tắt (T)',
  };

  /* ---------- Lớp phủ GPU tĩnh (dựng 1 lần lúc mở trang, chạy hoàn toàn trên GPU compositor) ---------- */
  var fxOverlay = document.createElement('div');
  fxOverlay.id = 'fx-overlay';
  fxOverlay.setAttribute('aria-hidden', 'true');
  fxOverlay.innerHTML =
    '<svg class="fx-mist fx-mist-back" viewBox="0 0 620 560" preserveAspectRatio="none">' +
      '<defs><linearGradient id="ll2-fx-mb" x1="0" y1="0" x2="1" y2="0">' +
        '<stop offset="0%" stop-color="#B0D5CF" stop-opacity="0"/>' +
        '<stop offset="28%" stop-color="#B0D5CF" stop-opacity=".56"/>' +
        '<stop offset="72%" stop-color="#CBE3DC" stop-opacity=".56"/>' +
        '<stop offset="100%" stop-color="#B0D5CF" stop-opacity="0"/>' +
      '</linearGradient></defs>' +
      '<path d="M110,0 H510 C562,56 594,116 558,186 C606,256 604,334 552,402 C588,464 560,516 510,560 H110 C58,504 28,444 64,374 C16,304 18,226 70,158 C34,96 60,44 110,0 Z" fill="url(#ll2-fx-mb)"/>' +
    '</svg>' +
    '<svg class="fx-mist fx-mist-front" viewBox="0 0 620 560" preserveAspectRatio="none">' +
      '<defs><linearGradient id="ll2-fx-mf" x1="0" y1="0" x2="1" y2="0">' +
        '<stop offset="0%" stop-color="#F2F8F3" stop-opacity="0"/>' +
        '<stop offset="26%" stop-color="#F2F8F3" stop-opacity=".72"/>' +
        '<stop offset="52%" stop-color="#FAFDF9" stop-opacity=".78"/>' +
        '<stop offset="76%" stop-color="#E7F3EC" stop-opacity=".70"/>' +
        '<stop offset="100%" stop-color="#F2F8F3" stop-opacity="0"/>' +
      '</linearGradient></defs>' +
      '<path d="M134,0 H486 C540,62 566,126 528,196 C578,262 572,340 522,406 C556,466 534,518 486,560 H134 C80,498 54,434 92,364 C42,298 48,220 98,154 C64,94 86,42 134,0 Z" fill="url(#ll2-fx-mf)"/>' +
      /* 5 chiếc lá thảo nguyên & 4 hạt nắng vàng lướt gọn trong dải mây */
      '<g transform="translate(268,128) rotate(-20) scale(.95)"><path d="M-8.5,1 C-4.8,-5.2 2.4,-5.4 8.5,-.5 C4.2,5 -3.2,4.8 -8.5,1 Z" fill="#6E9B3B" stroke="#284216" stroke-width=".9"/></g>' +
      '<g transform="translate(346,216) rotate(24) scale(.86)"><path d="M-8.5,1 C-4.8,-5.2 2.4,-5.4 8.5,-.5 C4.2,5 -3.2,4.8 -8.5,1 Z" fill="#D4A853" stroke="#593E12" stroke-width=".9"/></g>' +
      '<g transform="translate(292,306) rotate(-14) scale(1.0)"><path d="M-8.5,1 C-4.8,-5.2 2.4,-5.4 8.5,-.5 C4.2,5 -3.2,4.8 -8.5,1 Z" fill="#8BB54E" stroke="#284216" stroke-width=".9"/></g>' +
      '<g transform="translate(362,392) rotate(18) scale(.90)"><path d="M-8.5,1 C-4.8,-5.2 2.4,-5.4 8.5,-.5 C4.2,5 -3.2,4.8 -8.5,1 Z" fill="#D4A853" stroke="#593E12" stroke-width=".9"/></g>' +
      '<g transform="translate(248,464) rotate(-24) scale(.94)"><path d="M-8.5,1 C-4.8,-5.2 2.4,-5.4 8.5,-.5 C4.2,5 -3.2,4.8 -8.5,1 Z" fill="#6E9B3B" stroke="#284216" stroke-width=".9"/></g>' +
      '<circle cx="222" cy="176" r="2.4" fill="#FFF3B8" opacity=".82"/>' +
      '<circle cx="388" cy="264" r="2.1" fill="#FFF3B8" opacity=".76"/>' +
      '<circle cx="240" cy="360" r="2.5" fill="#FFF3B8" opacity=".80"/>' +
      '<circle cx="394" cy="442" r="2.0" fill="#FFF3B8" opacity=".74"/>' +
    '</svg>' +
    '<div class="fx-gold-beam"></div>' +
    '<div class="fx-mirror-box"><div class="fx-mirror-beam"></div></div>';
  stage.appendChild(fxOverlay);

  var OVERLAY_MODES = [
    'run-may-fwd', 'run-may-bwd',
    'run-bando-fwd', 'run-bando-bwd',
    'run-kinh-fwd', 'run-kinh-bwd',
  ];

  /* ---------- Canvas dành riêng cho trục cuộn gỗ (.s-kinh) — dựng sẵn sprite 1 lần để blit siêu nhanh ---------- */
  var fxc = document.createElement('canvas');
  fxc.id = 'fx'; fxc.width = W; fxc.height = H;
  stage.appendChild(fxc);
  var g = fxc.getContext('2d'), run = null;
  var lastNav = 0;

  function makeRollerSprite(shadowLeft) {
    var sw = 120, cx = 60;
    var c = document.createElement('canvas');
    c.width = sw; c.height = H;
    var ctx = c.getContext('2d');
    var shW = 42;
    if (shadowLeft) {
      var sgL = ctx.createLinearGradient(cx - 15, 0, cx - 15 - shW, 0);
      sgL.addColorStop(0, 'rgba(38,22,8,.34)');
      sgL.addColorStop(.45, 'rgba(38,22,8,.14)');
      sgL.addColorStop(1, 'rgba(38,22,8,0)');
      ctx.fillStyle = sgL; ctx.fillRect(cx - 15 - shW, 0, shW, H);
    } else {
      var sgR = ctx.createLinearGradient(cx + 15, 0, cx + 15 + shW, 0);
      sgR.addColorStop(0, 'rgba(38,22,8,.34)');
      sgR.addColorStop(.45, 'rgba(38,22,8,.14)');
      sgR.addColorStop(1, 'rgba(38,22,8,0)');
      ctx.fillStyle = sgR; ctx.fillRect(cx + 15, 0, shW, H);
    }
    var x = cx - 15;
    ctx.fillStyle = '#e5cfa0'; ctx.fillRect(shadowLeft ? x - 3 : x + 30, 48, 3, H - 96);
    var rg = ctx.createLinearGradient(x, 0, x + 30, 0);
    rg.addColorStop(0, '#361c0a'); rg.addColorStop(.24, '#6e3c19');
    rg.addColorStop(.52, '#b6753a'); rg.addColorStop(.72, '#d99e5b'); rg.addColorStop(1, '#47250e');
    ctx.fillStyle = rg; ctx.fillRect(x, 0, 30, H);
    var cg = ctx.createLinearGradient(x - 4, 0, x + 34, 0);
    cg.addColorStop(0, '#9e6d1c'); cg.addColorStop(.32, '#e9b748');
    cg.addColorStop(.58, '#fff0ad'); cg.addColorStop(.82, '#d89f32'); cg.addColorStop(1, '#8c5d16');
    ctx.fillStyle = cg;
    ctx.fillRect(x - 4, 0, 38, 30); ctx.fillRect(x - 4, H - 30, 38, 30);
    ctx.strokeStyle = 'rgba(72,42,10,.55)'; ctx.lineWidth = 1.2;
    ctx.strokeRect(x - 3.5, .5, 37, 29); ctx.strokeRect(x - 3.5, H - 29.5, 37, 29);
    return c;
  }
  var rollerSpriteL = makeRollerSprite(true);
  var rollerSpriteR = makeRollerSprite(false);

  var GOLD_MOTES = [
    { y: 68, r: 2.2, ph: .10, dx: 24, dy: -14 },
    { y: 142, r: 1.8, ph: .42, dx: 34, dy: -10 },
    { y: 222, r: 2.4, ph: .24, dx: 28, dy: -18 },
    { y: 312, r: 2.2, ph: .16, dx: 30, dy: -16 },
    { y: 398, r: 2.0, ph: .55, dx: 32, dy: -12 },
    { y: 472, r: 1.8, ph: .78, dx: 26, dy: -12 },
  ];

  function drawRoller(cx, shadowLeft, p) {
    g.drawImage(shadowLeft ? rollerSpriteL : rollerSpriteR, cx - 60, 0);
    var fade = Math.sin(Math.min(1, Math.max(0, p)) * Math.PI);
    if (fade > .05) {
      var trailDir = shadowLeft ? -1 : 1;
      g.fillStyle = 'rgba(255,242,178,' + (fade * .62).toFixed(3) + ')';
      for (var k = 0; k < GOLD_MOTES.length; k++) {
        var m = GOLD_MOTES[k];
        var mx = cx + trailDir * (18 + m.dx * (.35 + p * .65));
        var my = m.y + m.dy * p + Math.sin(p * 6 + m.ph * 8) * 5;
        g.beginPath(); g.arc(mx, my, m.r, 0, Math.PI * 2); g.fill();
      }
    }
  }

  var FX_CLASSES = [
    'fx-top', 'fx-under', 'fx-over',
    'fx-page-in-fwd', 'fx-page-out-fwd', 'fx-page-in-bwd', 'fx-page-out-bwd',
    'fx-mirror-in', 'fx-map-in', 'fx-cloud-settle', 'fx-calm-in',
  ];

  function easeInOutCubic(p) { return p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; }

  // Phân loại ngữ nghĩa từng slide -> chọn đúng hiệu ứng xứng tầm & dịu mắt
  function isSceneSlide(el) {
    if (!el) return false;
    if (el.classList.contains('s-cover') || el.classList.contains('troi-xanh') || el.classList.contains('s-finale') || el.classList.contains('s-thanks')) return true;
    return !!el.querySelector('px-art[name="canh-tay-tien"], px-art[name="canh-kinh-thu"], .s3-quote');
  }
  function isMapSlide(el) {
    if (!el) return false;
    return el.classList.contains('s-roadmap-map') ||
           el.classList.contains('s-scale-td') ||
           el.classList.contains('s-act5-furnace') ||
           el.classList.contains('s-act5-bridge') ||
           el.classList.contains('s-act5-screen');
  }
  function fxType(fromEl, toEl) {
    if (!toEl) return 'trang';
    if ((fromEl && fromEl.classList.contains('s-kinh')) || toEl.classList.contains('s-kinh')) return 'cuon';
    if (toEl.querySelector && toEl.querySelector('iframe')) return 'calm';
    if (toEl.classList.contains('section')) return 'kinh-chieu';
    if (isSceneSlide(toEl)) return 'may';
    if (isMapSlide(toEl)) return 'ban-do';
    return 'trang';
  }

  /* ---------- Quản lý bước [data-step], iframe demo & hiển thị slide ---------- */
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

  function clearFxClasses(el) {
    if (!el) return;
    el.style.clipPath = '';
    el.style.opacity = '';
    for (var j = 0; j < FX_CLASSES.length; j++) el.classList.remove(FX_CLASSES[j]);
  }
  function clearOverlay() {
    for (var j = 0; j < OVERLAY_MODES.length; j++) fxOverlay.classList.remove(OVERLAY_MODES[j]);
  }

  // báo cho demo trong iframe biết slide vừa hiện
  function notifyFrame(s) {
    var fr = s.querySelector('iframe');
    if (!fr) return;
    requestAnimationFrame(function () {
      try { fr.contentWindow && fr.contentWindow.postMessage({ type: 'poli88-slide-shown' }, '*'); } catch (err) {}
    });
  }

  function show(i, instant) {
    if (instant) stage.classList.add('instant');
    applyStep(slides[cur], 0);
    slides[cur].classList.remove('on');
    cur = i;
    slides[cur].classList.add('on');
    applyStep(slides[cur], startStepOf(slides[cur]));
    restartEntrances(slides[cur]);
    updateProgress(cur);
    notifyFrame(slides[cur]);
    if (instant) requestAnimationFrame(function () { stage.classList.remove('instant'); });
  }

  function finishRun() {
    if (!run) return;
    if (run.raf) cancelAnimationFrame(run.raf);
    if (run.timer) clearTimeout(run.timer);
    if (run.onEnd && run.endEl) run.endEl.removeEventListener('animationend', run.onEnd);
    clearFxClasses(run.fromEl);
    clearFxClasses(run.toEl);
    clearOverlay();
    stage.classList.remove('is-transitioning');
    if (cur !== run.to) show(run.to, true);
    g.clearRect(0, 0, W, H);
    run = null;
  }

  function activateTarget(i, fromEl) {
    applyStep(fromEl, 0);
    fromEl.classList.remove('on');
    cur = i;
    slides[cur].classList.add('on');
    applyStep(slides[cur], startStepOf(slides[cur]));
    restartEntrances(slides[cur]);
    updateProgress(cur);
    notifyFrame(slides[cur]);
  }

  // Chạy hiệu ứng thuần CSS GPU và chỉ dọn lớp khi animation thực sự xong (không bị setTimeout cắt ngang)
  function runCssTransition(i, fromEl, toEl, toCls, overlayCls, endEl, safetyMs) {
    stage.classList.add('is-transitioning');
    fromEl.classList.add('fx-under');
    toEl.classList.add('fx-over', toCls);
    if (overlayCls) {
      clearOverlay();
      void fxOverlay.offsetWidth;
      fxOverlay.classList.add(overlayCls);
    }
    var done = false;
    function finish() {
      if (done) return;
      done = true;
      finishRun();
    }
    var onEnd = function (e) {
      if (e.target === endEl) finish();
    };
    endEl.addEventListener('animationend', onEnd);
    run = {
      to: i, fromEl: fromEl, toEl: toEl,
      endEl: endEl, onEnd: onEnd,
      timer: setTimeout(finish, safetyMs),
    };
  }

  function transition(i) {
    finishRun();
    var now = performance.now();
    var rapid = lastNav > 0 && (now - lastNav) < 280;
    lastNav = now;

    if (fxMode === 'off') return show(i, true);

    var fromEl = slides[cur];
    var toEl = slides[i];
    var dir = i >= cur ? 1 : -1;
    var type = (fxMode === 'calm' || rapid) ? 'calm' : fxType(fromEl, toEl);

    activateTarget(i, fromEl);

    // Chế độ dịu nhẹ / bấm chuyển nhanh / slide iframe: hòa tan thuần GPU 160ms
    if (type === 'calm') {
      return runCssTransition(i, fromEl, toEl, 'fx-calm-in', null, toEl, 280);
    }

    // Tầng 5 · Lật Trang Cổ Thư (.td-scroll): slide cũ đứng tĩnh, slide mới lướt nhẹ 12px thuần GPU
    if (type === 'trang') {
      return runCssTransition(i, fromEl, toEl, dir > 0 ? 'fx-page-in-fwd' : 'fx-page-in-bwd', null, toEl, 440);
    }

    // Tầng 4 · Chiếu Bảo Kính (18 slide giao diện Hồi 3): hòa tan tĩnh + ánh gương thuần GPU
    if (type === 'kinh-chieu') {
      return runCssTransition(i, fromEl, toEl, 'fx-mirror-in', dir > 0 ? 'run-kinh-fwd' : 'run-kinh-bwd', toEl, 460);
    }

    // Tầng 3 · Mở Địa Đồ & Tàng Kinh (Slide 12, 13, 49, 50): hòa tan tĩnh + dải ánh vàng thuần GPU
    if (type === 'ban-do') {
      return runCssTransition(i, fromEl, toEl, 'fx-map-in', dir > 0 ? 'run-bando-fwd' : 'run-bando-bwd', toEl, 620);
    }

    // Tầng 2 · Vén Mây Tường Vân (slide hoạt họa kể chuyện): mây sương thuần GPU + lắng nhẹ 1.2%
    if (type === 'may') {
      var mistBack = fxOverlay.querySelector('.fx-mist-back');
      return runCssTransition(i, fromEl, toEl, 'fx-cloud-settle', dir > 0 ? 'run-may-fwd' : 'run-may-bwd', mistBack || toEl, 760);
    }

    // Tầng 1 · Cuộn Kinh Trục Gỗ (.s-kinh): sprite offscreen blit siêu nhẹ + mốc thời gian t0 bắt đầu ở khung rAF đầu tiên
    var toIsKinh = toEl.classList.contains('s-kinh');
    var mode = toIsKinh ? 'open' : 'close';
    var topEl = mode === 'open' ? toEl : fromEl;
    stage.classList.add('is-transitioning');
    if (mode === 'open') fromEl.classList.add('fx-under');
    topEl.classList.add('fx-top');
    var revealLeft = mode === 'open' ? dir > 0 : dir < 0;
    var x0 = dir > 0 ? 0 : W;
    // Khởi tạo đúng trạng thái p=0 (open ẩn hoàn toàn, close hiện hoàn toàn) trước khung rAF đầu tiên
    topEl.style.clipPath = revealLeft
      ? 'inset(0 ' + (W - x0) + 'px 0 0)'
      : 'inset(0 0 0 ' + x0 + 'px)';
    var durCuon = 660;
    var t0 = null;
    run = { to: i, fromEl: fromEl, toEl: toEl };
    run.raf = requestAnimationFrame(function frame(t) {
      if (t0 === null) t0 = t;
      var p = Math.min(1, (t - t0) / durCuon), e = easeInOutCubic(p);
      var cx = Math.round(dir > 0 ? -18 + e * (W + 36) : W + 18 - e * (W + 36));
      var x = Math.max(0, Math.min(W, cx));
      topEl.style.clipPath = revealLeft
        ? 'inset(0 ' + (W - x) + 'px 0 0)'
        : 'inset(0 0 0 ' + x + 'px)';
      g.clearRect(0, 0, W, H);
      if (p >= 1) {
        finishRun();
        return;
      }
      drawRoller(cx, revealLeft, p);
      run.raf = requestAnimationFrame(frame);
    });
  }

  function showHud(text) {
    hud.textContent = text;
    hud.classList.add('show');
    clearTimeout(hudT);
    hudT = setTimeout(function () { hud.classList.remove('show'); }, 1350);
  }

  function setFxMode(mode, notify) {
    if (mode !== 'cinema' && mode !== 'calm' && mode !== 'off') return;
    fxMode = mode;
    try { sessionStorage.setItem('poli88_fx_mode', mode); } catch (e) {}
    if (notify) showHud(MODE_LABEL[mode]);
  }

  function at() { return run ? run.to : cur; }

  function go(i, quiet) {
    i = Math.max(0, Math.min(slides.length - 1, i));
    if (i === at()) return;
    transition(i);
    if (!quiet) history.replaceState(null, '', '#' + (i + 1));
    showHud((i + 1) + ' / ' + slides.length);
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
    else if (k === 't' || k === 'T') {
      var order = ['cinema', 'calm', 'off'];
      setFxMode(order[(order.indexOf(fxMode) + 1) % order.length], true);
    } else if (k === 'f' || k === 'F') {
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

  // Hỗ trợ xem trước đúng 1 khung giữa hiệu ứng (?fx=cuon:0.5 / ?fx=may:0.48 / ?fx=ban-do:0.5 / ?fx=kinh-chieu:0.5)
  function renderFxPreview(type, p, dir) {
    g.clearRect(0, 0, W, H);
    clearOverlay();
    dir = dir || 1;
    if (type === 'cuon') {
      drawRoller(Math.round(-18 + easeInOutCubic(p) * (W + 36)), dir > 0, p);
    } else if (type === 'may') {
      var mb = fxOverlay.querySelector('.fx-mist-back');
      var mf = fxOverlay.querySelector('.fx-mist-front');
      var x = Math.round(960 - p * 1580);
      mb.style.opacity = '.88'; mb.style.transform = 'translate3d(' + (x + 42) + 'px,0,0)';
      mf.style.opacity = '.92'; mf.style.transform = 'translate3d(' + x + 'px,0,0)';
    } else if (type === 'ban-do') {
      var gb = fxOverlay.querySelector('.fx-gold-beam');
      gb.style.opacity = '1'; gb.style.transform = 'translate3d(' + Math.round(-180 + p * 1180) + 'px,0,0) skewX(-6deg)';
    } else if (type === 'kinh-chieu') {
      var kb = fxOverlay.querySelector('.fx-mirror-beam');
      kb.style.opacity = '1'; kb.style.transform = 'translate3d(' + Math.round(-220 + p * 1040) + 'px,0,0) skewX(-10deg)';
    }
  }

  window.POLI88_DECK = {
    go: go, next: next, prev: prev,
    fxType: fxType,
    setFxMode: setFxMode,
    getFxMode: function () { return fxMode; },
    renderFxPreview: renderFxPreview,
  };

  var h = parseInt(location.hash.slice(1), 10);
  show(isNaN(h) ? 0 : Math.max(0, Math.min(slides.length - 1, h - 1)), true);

  var fxQ = location.search && new URLSearchParams(location.search).get('fx');
  if (fxQ) {
    var parts = fxQ.split(':');
    var pVal = parseFloat(parts[1]);
    if (!isNaN(pVal)) renderFxPreview(parts[0], Math.max(0, Math.min(1, pVal)), 1);
  }
})();
