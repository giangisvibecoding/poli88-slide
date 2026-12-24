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
  var cur = 0, hudT, stageScale = 1;

  // auto page numbers: <span class="pgno"></span> shows the slide's number if left empty
  slides.forEach(function (s, i) {
    s.dataset.n = i + 1;
    s.querySelectorAll('.pgno:empty').forEach(function (el) {
      el.setAttribute('data-auto-pgno', '1');
      el.textContent = String(i + 1).padStart(2, '0');
    });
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
    stageScale = s || 1;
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
    if (toEl.classList.contains('s-demo')) return 'kinh-chieu';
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

  /* ---------- Video demo (.demo-yt): mp4 trên máy, dự phòng YouTube ---------- */
  function youtubeId(v) {
    v = (v || '').trim();
    var m = v.match(/(?:youtu\.be\/|[?&]v=|\/(?:embed|shorts|live)\/)([\w-]{11})/) || v.match(/^([\w-]{11})$/);
    return m ? m[1] : '';
  }
  function stopDemo(s) {
    var m = s.querySelector('.demo-yt iframe, .demo-yt video');
    if (!m) return;
    if (m.pause) m.pause();
    m.remove();
  }
  function playYoutube(box, id) {
    // YouTube từ chối nhúng khi mở file trực tiếp (file://) vì thiếu referrer
    if (location.protocol === 'file:') { window.open('https://www.youtube.com/watch?v=' + id, '_blank', 'noopener'); return; }
    var fr = document.createElement('iframe');
    fr.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0';
    fr.title = 'Video demo 88POLI';
    fr.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    fr.allowFullscreen = true;
    fr.referrerPolicy = 'strict-origin-when-cross-origin';
    box.appendChild(fr);
  }
  function playMp4(box, src, id) {
    var v = document.createElement('video');
    v.controls = true;
    v.autoplay = true;
    v.playsInline = true;
    v.onerror = function () {
      if (!v.isConnected) return;
      v.remove();
      if (id) playYoutube(box, id);
    };
    v.src = src;
    box.appendChild(v);
  }
  Array.prototype.forEach.call(document.querySelectorAll('.demo-yt'), function (box) {
    var id = youtubeId(box.getAttribute('data-yt'));
    var mp4 = box.getAttribute('data-mp4');
    var poster = box.getAttribute('data-poster') || (id && 'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg');
    var btn = box.querySelector('.demo-play');
    btn.disabled = !id && !mp4;
    box.querySelector('.demo-hint').textContent = btn.disabled ? 'Chưa gắn video' : '';
    if (btn.disabled) return;
    if (poster) btn.style.backgroundImage = 'linear-gradient(rgba(12,30,22,.25), rgba(12,30,22,.25)), url("' + poster + '")';
    btn.addEventListener('click', function () {
      if (editMode) return;
      if (mp4) playMp4(box, mp4, id); else playYoutube(box, id);
      btn.blur();
    });
  });

  function show(i, instant) {
    if (typeof onSlideExit === 'function') onSlideExit();
    if (instant) stage.classList.add('instant');
    applyStep(slides[cur], 0);
    if (i !== cur) stopDemo(slides[cur]);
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
    if (typeof onSlideExit === 'function') onSlideExit();
    applyStep(fromEl, 0);
    stopDemo(fromEl);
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

    // Tầng 4 · Chiếu Bảo Kính (slide video demo Hồi 3): hòa tan tĩnh + ánh gương thuần GPU
    if (type === 'kinh-chieu') {
      return runCssTransition(i, fromEl, toEl, 'fx-mirror-in', dir > 0 ? 'run-kinh-fwd' : 'run-kinh-bwd', toEl, 460);
    }

    // Tầng 3 · Mở Địa Đồ & Tàng Kinh (Slide 11, 13, 29, 30, 31): hòa tan tĩnh + dải ánh vàng thuần GPU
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

  /* ========================================================================
     CHẾ ĐỘ SỬA TRỰC TIẾP (phím E): sửa text & kéo di chuyển các layer khối
     ======================================================================== */
  var STORAGE_KEY = 'poli88_slide_edits_v4';
  var V3_STORAGE_KEY = 'poli88_slide_edits_v3'; // trước khi bỏ slide 26 (Dữ liệu)
  var V2_STORAGE_KEY = 'poli88_slide_edits_v2'; // trước khi thêm trang mục lục (slide 2)
  var OLD_STORAGE_KEY = 'poli88_slide_edits_v1'; // bộ 58 slide cũ, giữ nguyên làm bản lưu
  var INLINE_TAGS = { B: 1, STRONG: 1, EM: 1, I: 1, U: 1, SMALL: 1, CODE: 1, BR: 1 };
  var SVG_NON_TEXT = {
    IMG: 1, SVG: 1, 'PX-ART': 1, IFRAME: 1, CANVAS: 1, VIDEO: 1, AUDIO: 1, SELECT: 1, OPTION: 1,
    PATH: 1, G: 1, CIRCLE: 1, RECT: 1, LINE: 1, POLYLINE: 1, POLYGON: 1, USE: 1, TEXT: 1, TSPAN: 1,
  };
  var editMode = false;
  var selectedLayer = null;
  var hoverLayer = null;
  var activeTextEl = null;
  var textBeforeEdit = '';
  var dragState = null;
  var undoStack = [];
  var origState = typeof WeakMap === 'function' ? new WeakMap() : null;
  var editsStore = {};

  // Chỉnh sửa lưu theo số thứ tự slide: dời sang vị trí mới sau khi đảo slide 11/12 và gộp slide 19–40 thành video + tổng kết
  function migrateOldEdits(old) {
    var out = {};
    Object.keys(old || {}).forEach(function (k) {
      var i = parseInt(k, 10);
      if (i >= 18 && i <= 39) return;
      out[i === 10 ? 11 : i === 11 ? 10 : i >= 40 ? i - 20 : i] = old[k];
    });
    return out;
  }

  // Thêm trang mục lục ở vị trí 2: mọi slide sau bìa lùi một số
  function shiftForToc(old) {
    var out = {};
    Object.keys(old || {}).forEach(function (k) {
      var i = parseInt(k, 10);
      out[i >= 1 ? i + 1 : i] = old[k];
    });
    return out;
  }

  // Bỏ slide 26 (Dữ liệu): mọi slide sau đó tiến lên một số
  function dropDataSlide(old) {
    var out = {};
    Object.keys(old || {}).forEach(function (k) {
      var i = parseInt(k, 10);
      if (i !== 25) out[i > 25 ? i - 1 : i] = old[k];
    });
    return out;
  }

  function loadEdits() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (raw) editsStore = JSON.parse(raw);
      else {
        var v3 = localStorage.getItem(V3_STORAGE_KEY);
        var v2 = localStorage.getItem(V2_STORAGE_KEY);
        editsStore = dropDataSlide(v3 ? JSON.parse(v3) : shiftForToc(v2 ? JSON.parse(v2) : migrateOldEdits(JSON.parse(localStorage.getItem(OLD_STORAGE_KEY) || '{}'))));
      }
      if (!editsStore || typeof editsStore !== 'object') editsStore = {};
    } catch (err) {
      editsStore = {};
    }
  }
  function saveEdits() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(editsStore)); } catch (err) {}
  }

  function ensureSlideBucket(slideIdx) {
    var k = String(slideIdx);
    if (!editsStore[k]) editsStore[k] = { moves: {}, texts: {} };
    if (!editsStore[k].moves) editsStore[k].moves = {};
    if (!editsStore[k].texts) editsStore[k].texts = {};
    return editsStore[k];
  }

  function ensureOrig(el) {
    if (!el || !origState || origState.has(el)) return;
    origState.set(el, {
      hasStyle: el.hasAttribute('style'),
      style: el.getAttribute('style') || '',
      html: el.innerHTML,
      wasAutoPgno: el.getAttribute('data-auto-pgno') === '1',
    });
  }

  function getNodePath(el, slide) {
    var parts = [];
    var node = el;
    while (node && node !== slide) {
      var parent = node.parentElement;
      if (!parent) return null;
      var idx = Array.prototype.indexOf.call(parent.children, node);
      if (idx < 0) return null;
      parts.unshift(idx);
      node = parent;
    }
    return node === slide && parts.length ? parts.join('>') : null;
  }

  function resolveNodePath(slide, pathStr) {
    if (!slide || !pathStr) return null;
    var parts = String(pathStr).split('>');
    var node = slide;
    for (var j = 0; j < parts.length; j++) {
      var idx = parseInt(parts[j], 10);
      if (isNaN(idx) || !node.children || idx < 0 || idx >= node.children.length) return null;
      node = node.children[idx];
    }
    return node;
  }

  function applyMoveRecord(el, rec) {
    if (!el || !rec) return;
    ensureOrig(el);
    if (rec.pos) el.style.position = rec.pos;
    el.style.left = rec.left + 'px';
    el.style.top = rec.top + 'px';
    if (rec.autoRight) el.style.right = 'auto';
    if (rec.autoBottom) el.style.bottom = 'auto';
  }

  function applyTextRecord(el, html) {
    if (!el || typeof html !== 'string') return;
    ensureOrig(el);
    el.innerHTML = html;
    if (el.classList && el.classList.contains('pgno')) el.removeAttribute('data-auto-pgno');
  }

  function applySavedEdits() {
    loadEdits();
    Object.keys(editsStore).forEach(function (k) {
      var slideIdx = parseInt(k, 10);
      var slide = slides[slideIdx];
      var bucket = editsStore[k];
      if (!slide || !bucket) return;
      if (bucket.texts) {
        Object.keys(bucket.texts)
          .sort(function (a, b) { return a.length - b.length; })
          .forEach(function (path) {
            applyTextRecord(resolveNodePath(slide, path), bucket.texts[path]);
          });
      }
      if (bucket.moves) {
        Object.keys(bucket.moves).forEach(function (path) {
          applyMoveRecord(resolveNodePath(slide, path), bucket.moves[path]);
        });
      }
    });
  }

  function isBackdropLayer(el, slide) {
    if (!el || el === slide) return true;
    if (el.classList.contains('bgimg') || el.classList.contains('kinh-brocade') ||
        el.classList.contains('kinh-roller') || el.classList.contains('finale-footer')) return true;
    var tag = (el.tagName || '').toUpperCase();
    if (el.parentElement === slide && tag === 'SVG' &&
        el.offsetWidth >= 940 && el.offsetHeight >= 520 &&
        Math.abs(el.offsetLeft) <= 10 && Math.abs(el.offsetTop) <= 10) return true;
    return false;
  }

  function resolveMovableLayer(target, slide, allowInner) {
    if (!target || !slide || !slide.contains(target) || target === slide) return null;
    if (target.closest && target.closest('#edit-toolbar')) return null;

    var svgRoot = target.closest && target.closest('svg');
    if (svgRoot && slide.contains(svgRoot)) target = svgRoot;
    var pxRoot = target.closest && target.closest('px-art');
    if (pxRoot && slide.contains(pxRoot)) target = pxRoot;

    while (target && target !== slide) {
      var tag = (target.tagName || '').toUpperCase();
      if (!INLINE_TAGS[tag] || (tag === 'SMALL' && getComputedStyle(target).display !== 'inline')) break;
      target = target.parentElement;
    }
    if (!target || target === slide || isBackdropLayer(target, slide)) return null;

    var wrapBadge = target.closest && target.closest('.char-badge, .s81-drifter');
    if (wrapBadge && slide.contains(wrapBadge)) target = wrapBadge;

    if (allowInner) return isBackdropLayer(target, slide) ? null : target;

    var tagUp = (target.tagName || '').toUpperCase();
    if ((tagUp === 'PX-ART' || target.classList.contains('horse-tether')) &&
        target.parentElement && target.parentElement.matches('.thx-crew, .finale-crew, .s81-canvas')) {
      return target;
    }

    while (target.parentElement && target.parentElement !== slide) {
      target = target.parentElement;
    }
    return isBackdropLayer(target, slide) ? null : target;
  }

  function resolveEditableText(target, slide) {
    if (!target || !slide || !slide.contains(target) || target === slide) return null;
    if (target.closest && (target.closest('svg') || target.closest('px-art'))) return null;
    var el = target;
    while (el && el !== slide) {
      var tag = (el.tagName || '').toUpperCase();
      if (SVG_NON_TEXT[tag] || isBackdropLayer(el, slide)) return null;
      if (INLINE_TAGS[tag] && (tag !== 'SMALL' || getComputedStyle(el).display === 'inline')) {
        el = el.parentElement;
        continue;
      }
      if ((el.textContent || '').trim().length > 0 && !(el.querySelector && el.querySelector('iframe, px-art'))) {
        return el;
      }
      el = el.parentElement;
    }
    return null;
  }

  function describeLayer(el) {
    if (!el) return 'Kéo khối · Nhấp đúp chữ · Alt+Click khối con';
    var tag = (el.tagName || '').toLowerCase();
    var cls = typeof el.className === 'string'
      ? el.className.split(/\s+/).filter(function (c) {
          return c && c.indexOf('edit-') !== 0 && c !== 'anim' && c !== 'rise';
        })[0]
      : '';
    var name = el.getAttribute && el.getAttribute('name');
    var label = tag + (name ? '[' + name + ']' : (cls ? '.' + cls : ''));
    var cs = getComputedStyle(el);
    var lx = cs.position === 'relative'
      ? Math.round(parseFloat(el.style.left) || 0)
      : Math.round((cs.left !== 'auto' && !isNaN(parseFloat(cs.left))) ? parseFloat(cs.left) : el.offsetLeft);
    var ty = cs.position === 'relative'
      ? Math.round(parseFloat(el.style.top) || 0)
      : Math.round((cs.top !== 'auto' && !isNaN(parseFloat(cs.top))) ? parseFloat(cs.top) : el.offsetTop);
    return label + ' (' + lx + ', ' + ty + ')';
  }

  /* ---------- Thanh công cụ Edit Mode (#edit-toolbar) ---------- */
  var editToolbar = document.createElement('div');
  editToolbar.id = 'edit-toolbar';
  editToolbar.setAttribute('aria-hidden', 'true');
  editToolbar.innerHTML =
    '<span class="etb-badge">✎ SỬA SLIDE (E)</span>' +
    '<span class="etb-info" id="etb-info"></span>' +
    '<span class="etb-sep"></span>' +
    '<button type="button" class="etb-btn" data-etb="prev" title="Slide trước (PageUp)">‹</button>' +
    '<button type="button" class="etb-btn" data-etb="next" title="Slide sau (PageDown)">›</button>' +
    '<button type="button" class="etb-btn" data-etb="text" title="Sửa chữ khối đang chọn (Enter)">Sửa chữ</button>' +
    '<button type="button" class="etb-btn" data-etb="parent" title="Chọn khối cha bao ngoài ([)">Khối cha [</button>' +
    '<button type="button" class="etb-btn" data-etb="undo" title="Hoàn tác (Ctrl+Z)">Hoàn tác</button>' +
    '<button type="button" class="etb-btn" data-etb="reset" title="Khôi phục nguyên bản slide hiện tại">Đặt lại</button>' +
    '<button type="button" class="etb-btn pri" data-etb="export" title="Tải file index.html đã cập nhật">Tải HTML</button>' +
    '<button type="button" class="etb-btn close" data-etb="close" title="Thoát chế độ sửa (E / Esc)">✕</button>';
  document.body.appendChild(editToolbar);

  var etbInfo = document.getElementById('etb-info');
  function refreshToolbar() {
    if (!editToolbar) return;
    if (activeTextEl) {
      etbInfo.textContent = 'Đang gõ chữ · Esc hoặc click ngoài để lưu';
    } else {
      etbInfo.textContent = describeLayer(selectedLayer);
    }
    var undoBtn = editToolbar.querySelector('[data-etb="undo"]');
    var parentBtn = editToolbar.querySelector('[data-etb="parent"]');
    var textBtn = editToolbar.querySelector('[data-etb="text"]');
    if (undoBtn) undoBtn.disabled = undoStack.length === 0;
    if (parentBtn) parentBtn.disabled = !selectedLayer || !selectedLayer.parentElement || selectedLayer.parentElement === slides[cur];
    if (textBtn) textBtn.disabled = !selectedLayer || !resolveEditableText(selectedLayer, slides[cur]);
  }

  function setHoverLayer(el) {
    if (hoverLayer === el) return;
    if (hoverLayer) hoverLayer.classList.remove('edit-hover');
    hoverLayer = el;
    if (hoverLayer && hoverLayer !== selectedLayer) hoverLayer.classList.add('edit-hover');
  }

  function selectLayer(el) {
    if (selectedLayer === el) { refreshToolbar(); return; }
    if (selectedLayer) selectedLayer.classList.remove('edit-selected');
    selectedLayer = el;
    if (selectedLayer) {
      selectedLayer.classList.remove('edit-hover');
      selectedLayer.classList.add('edit-selected');
    }
    refreshToolbar();
  }

  function startTextEdit(el) {
    if (!el || activeTextEl === el) return;
    stopTextEdit();
    ensureOrig(el);
    selectLayer(el);
    activeTextEl = el;
    textBeforeEdit = el.innerHTML;
    el.classList.add('edit-typing');
    el.setAttribute('contenteditable', 'true');
    el.setAttribute('spellcheck', 'false');
    el.focus();
    refreshToolbar();
  }

  function stopTextEdit() {
    if (!activeTextEl) return;
    var el = activeTextEl;
    var slide = el.closest('.slide') || slides[cur];
    var slideIdx = slides.indexOf(slide);
    var after = el.innerHTML;
    el.classList.remove('edit-typing');
    el.removeAttribute('contenteditable');
    el.removeAttribute('spellcheck');
    activeTextEl = null;

    if (after !== textBeforeEdit && slideIdx >= 0) {
      if (el.classList && el.classList.contains('pgno')) el.removeAttribute('data-auto-pgno');
      var path = getNodePath(el, slide);
      if (path) {
        var bucket = ensureSlideBucket(slideIdx);
        var prevRec = bucket.texts.hasOwnProperty(path) ? bucket.texts[path] : null;
        bucket.texts[path] = after;
        saveEdits();
        undoStack.push({
          type: 'text', slideIdx: slideIdx, path: path,
          prev: prevRec, prevLive: textBeforeEdit, next: after,
        });
        if (undoStack.length > 80) undoStack.shift();
      }
    }
    refreshToolbar();
  }

  function onSlideExit() {
    stopTextEdit();
    setHoverLayer(null);
    selectLayer(null);
  }

  function setEditMode(on, quiet) {
    on = !!on;
    if (editMode === on) return;
    editMode = on;
    document.body.classList.toggle('edit-mode', editMode);
    editToolbar.setAttribute('aria-hidden', editMode ? 'false' : 'true');
    if (!editMode) {
      stopTextEdit();
      setHoverLayer(null);
      selectLayer(null);
      document.body.classList.remove('is-dragging');
      dragState = null;
      if (!quiet) showHud('Đã tắt chế độ sửa');
    } else {
      refreshToolbar();
      if (!quiet) showHud('Chế độ sửa (E): kéo khối · nhấp đúp sửa chữ');
    }
  }
  function toggleEditMode() { setEditMode(!editMode); }

  function beginDrag(layer, clientX, clientY) {
    var slide = slides[cur];
    ensureOrig(layer);
    var cs = getComputedStyle(layer);
    var pos = cs.position;
    var startLeft, startTop, usePos = pos, autoRight = false, autoBottom = false;
    if (pos === 'absolute' || pos === 'fixed') {
      var pL = cs.left !== 'auto' ? parseFloat(cs.left) : NaN;
      var pT = cs.top !== 'auto' ? parseFloat(cs.top) : NaN;
      startLeft = !isNaN(pL) ? pL : layer.offsetLeft;
      startTop = !isNaN(pT) ? pT : layer.offsetTop;
      autoRight = cs.right !== 'auto';
      autoBottom = cs.bottom !== 'auto';
    } else {
      usePos = 'relative';
      startLeft = parseFloat(layer.style.left) || 0;
      startTop = parseFloat(layer.style.top) || 0;
    }
    var path = getNodePath(layer, slide);
    var bucket = ensureSlideBucket(cur);
    dragState = {
      layer: layer,
      slideIdx: cur,
      path: path,
      downX: clientX,
      downY: clientY,
      moved: false,
      startLeft: startLeft,
      startTop: startTop,
      lastLeft: startLeft,
      lastTop: startTop,
      pos: usePos,
      autoRight: autoRight,
      autoBottom: autoBottom,
      prevRec: (path && bucket.moves[path]) ? Object.assign({}, bucket.moves[path]) : null,
      prevInline: {
        position: layer.style.position,
        left: layer.style.left,
        top: layer.style.top,
        right: layer.style.right,
        bottom: layer.style.bottom,
      },
    };
  }

  function nudgeSelectedLayer(dx, dy) {
    if (!selectedLayer || !slides[cur].contains(selectedLayer)) return;
    beginDrag(selectedLayer, 0, 0);
    var nl = Math.round((dragState.startLeft + dx) * 10) / 10;
    var nt = Math.round((dragState.startTop + dy) * 10) / 10;
    var rec = {
      pos: dragState.pos, left: nl, top: nt,
      autoRight: dragState.autoRight, autoBottom: dragState.autoBottom,
    };
    applyMoveRecord(selectedLayer, rec);
    if (dragState.path) {
      ensureSlideBucket(cur).moves[dragState.path] = rec;
      saveEdits();
      undoStack.push({
        type: 'move', slideIdx: cur, path: dragState.path,
        prev: dragState.prevRec, prevInline: dragState.prevInline, next: rec,
      });
      if (undoStack.length > 80) undoStack.shift();
    }
    dragState = null;
    refreshToolbar();
  }

  function undoEdit() {
    stopTextEdit();
    var act = undoStack.pop();
    if (!act) { showHud('Không còn thao tác hoàn tác'); return; }
    if (act.slideIdx !== cur) go(act.slideIdx);
    var slide = slides[act.slideIdx];
    var el = resolveNodePath(slide, act.path);
    var bucket = ensureSlideBucket(act.slideIdx);
    if (act.type === 'move') {
      if (act.prev) {
        bucket.moves[act.path] = act.prev;
        if (el) applyMoveRecord(el, act.prev);
      } else {
        delete bucket.moves[act.path];
        if (el && act.prevInline) {
          el.style.position = act.prevInline.position;
          el.style.left = act.prevInline.left;
          el.style.top = act.prevInline.top;
          el.style.right = act.prevInline.right;
          el.style.bottom = act.prevInline.bottom;
        }
      }
    } else if (act.type === 'text') {
      if (act.prev !== null) bucket.texts[act.path] = act.prev;
      else delete bucket.texts[act.path];
      if (el && typeof act.prevLive === 'string') el.innerHTML = act.prevLive;
    }
    saveEdits();
    if (el) selectLayer(el);
    refreshToolbar();
    showHud('Đã hoàn tác');
  }

  function resetSlideEdits(slideIdx) {
    stopTextEdit();
    var slide = slides[slideIdx];
    var bucket = editsStore[String(slideIdx)];
    if (slide && bucket) {
      var paths = Object.keys(bucket.texts || {}).concat(Object.keys(bucket.moves || {}));
      paths.forEach(function (path) {
        var el = resolveNodePath(slide, path);
        if (!el || !origState || !origState.has(el)) return;
        var orig = origState.get(el);
        if (bucket.texts && bucket.texts.hasOwnProperty(path)) {
          el.innerHTML = orig.html;
          if (orig.wasAutoPgno) el.setAttribute('data-auto-pgno', '1');
        }
        if (bucket.moves && bucket.moves.hasOwnProperty(path)) {
          if (orig.hasStyle) el.setAttribute('style', orig.style);
          else el.removeAttribute('style');
        }
      });
    }
    delete editsStore[String(slideIdx)];
    saveEdits();
    undoStack = undoStack.filter(function (a) { return a.slideIdx !== slideIdx; });
    selectLayer(null);
    refreshToolbar();
  }

  function resetCurrentSlide() {
    resetSlideEdits(cur);
    showHud('Đã khôi phục slide ' + (cur + 1));
  }

  function resetAllEdits() {
    Object.keys(editsStore).forEach(function (k) { resetSlideEdits(parseInt(k, 10)); });
    editsStore = {};
    saveEdits();
    undoStack = [];
    showHud('Đã khôi phục toàn bộ thay đổi');
  }

  function exportEditedHtml() {
    stopTextEdit();
    var clone = document.documentElement.cloneNode(true);
    var cBody = clone.querySelector('body');
    var cStage = clone.querySelector('#stage');
    if (cBody) cBody.classList.remove('edit-mode', 'is-dragging');
    ['#edit-toolbar', '#stage-progress', '#fx-overlay', '#fx'].forEach(function (sel) {
      var node = clone.querySelector(sel);
      if (node && node.parentNode) node.parentNode.removeChild(node);
    });
    var cHud = clone.querySelector('#hud');
    if (cHud) { cHud.textContent = ''; cHud.classList.remove('show'); }
    if (cStage) {
      cStage.removeAttribute('style');
      cStage.classList.remove('is-transitioning', 'instant');
    }
    var rmSlideCls = ['on', 'has-step', 'step-lit', 'step-prev', 'step-next', 'is-active'].concat(FX_CLASSES);
    [].slice.call(clone.querySelectorAll('.slide')).forEach(function (s) {
      rmSlideCls.forEach(function (c) { s.classList.remove(c); });
      s.removeAttribute('data-n');
      s.style.clipPath = '';
      s.style.opacity = '';
      if (s.getAttribute('style') === '') s.removeAttribute('style');
    });
    if (cStage) {
      [].slice.call(cStage.querySelectorAll('*')).forEach(function (el) {
        el.classList.remove('edit-selected', 'edit-hover', 'edit-typing', 'step-lit', 'step-prev', 'step-next', 'is-active');
        el.removeAttribute('contenteditable');
        el.removeAttribute('spellcheck');
        if (el.getAttribute('data-auto-pgno') === '1') {
          el.textContent = '';
          el.removeAttribute('data-auto-pgno');
        }
      });
      [].slice.call(cStage.querySelectorAll('px-art')).forEach(function (px) {
        px.innerHTML = '';
        ['width', 'height', 'background-image', 'background-size', '--tile', '--dur', '--px'].forEach(function (p) {
          px.style.removeProperty(p);
        });
        if (px.hasAttribute('scroll')) px.classList.remove('px-scroll', 'anim');
        if (px.getAttribute('class') === '') px.removeAttribute('class');
        if (px.getAttribute('style') === '') px.removeAttribute('style');
      });
    }
    var htmlOut = '<!DOCTYPE html>\n' + clone.outerHTML;
    var blob = new Blob([htmlOut], { type: 'text/html;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'index.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
    showHud('Đã tải file index.html đã chỉnh sửa');
  }

  function selectParentLayer() {
    if (!selectedLayer || !selectedLayer.parentElement || selectedLayer.parentElement === slides[cur]) return;
    var p = selectedLayer.parentElement;
    if (isBackdropLayer(p, slides[cur])) return;
    selectLayer(p);
  }

  editToolbar.addEventListener('pointerdown', function (e) {
    if (e.target.closest && e.target.closest('button')) e.preventDefault();
  });
  editToolbar.addEventListener('click', function (e) {
    e.stopPropagation();
    var btn = e.target.closest && e.target.closest('[data-etb]');
    if (!btn) return;
    var act = btn.getAttribute('data-etb');
    if (act === 'prev') go(at() - 1);
    else if (act === 'next') go(at() + 1);
    else if (act === 'text') {
      var target = selectedLayer && resolveEditableText(selectedLayer, slides[cur]);
      if (target) startTextEdit(target);
      else showHud('Nhấp đúp trực tiếp vào đoạn chữ để sửa');
    } else if (act === 'parent') selectParentLayer();
    else if (act === 'undo') undoEdit();
    else if (act === 'reset') resetCurrentSlide();
    else if (act === 'export') exportEditedHtml();
    else if (act === 'close') setEditMode(false);
  });

  stage.addEventListener('pointermove', function (e) {
    if (!editMode) return;
    if (dragState) {
      var rawDx = e.clientX - dragState.downX;
      var rawDy = e.clientY - dragState.downY;
      if (!dragState.moved && Math.hypot(rawDx, rawDy) < 3) return;
      if (!dragState.moved) {
        dragState.moved = true;
        document.body.classList.add('is-dragging');
      }
      var nl = Math.round((dragState.startLeft + rawDx / stageScale) * 10) / 10;
      var nt = Math.round((dragState.startTop + rawDy / stageScale) * 10) / 10;
      dragState.lastLeft = nl;
      dragState.lastTop = nt;
      applyMoveRecord(dragState.layer, {
        pos: dragState.pos, left: nl, top: nt,
        autoRight: dragState.autoRight, autoBottom: dragState.autoBottom,
      });
      refreshToolbar();
      return;
    }
    if (activeTextEl) { setHoverLayer(null); return; }
    setHoverLayer(resolveMovableLayer(e.target, slides[cur], e.altKey));
  });

  stage.addEventListener('pointerdown', function (e) {
    if (!editMode || e.button !== 0) return;
    if (activeTextEl && activeTextEl.contains(e.target)) return;
    stopTextEdit();
    var layer = resolveMovableLayer(e.target, slides[cur], e.altKey);
    if (!layer) { selectLayer(null); return; }
    e.preventDefault();
    selectLayer(layer);
    beginDrag(layer, e.clientX, e.clientY);
  });

  function finishDrag() {
    if (!dragState) return;
    var ds = dragState;
    dragState = null;
    document.body.classList.remove('is-dragging');
    if (ds.moved && ds.path) {
      var rec = {
        pos: ds.pos, left: ds.lastLeft, top: ds.lastTop,
        autoRight: ds.autoRight, autoBottom: ds.autoBottom,
      };
      ensureSlideBucket(ds.slideIdx).moves[ds.path] = rec;
      saveEdits();
      undoStack.push({
        type: 'move', slideIdx: ds.slideIdx, path: ds.path,
        prev: ds.prevRec, prevInline: ds.prevInline, next: rec,
      });
      if (undoStack.length > 80) undoStack.shift();
    }
    refreshToolbar();
  }
  addEventListener('pointerup', finishDrag);
  addEventListener('pointercancel', finishDrag);

  stage.addEventListener('dblclick', function (e) {
    if (!editMode) return;
    var txt = resolveEditableText(e.target, slides[cur]);
    if (!txt) return;
    e.preventDefault();
    e.stopPropagation();
    startTextEdit(txt);
  });
  stage.addEventListener('focusout', function (e) {
    if (activeTextEl && e.target === activeTextEl) {
      setTimeout(function () {
        if (activeTextEl && document.activeElement !== activeTextEl) stopTextEdit();
      }, 0);
    }
  });

  addEventListener('resize', fit);
  fit();
  applySavedEdits();

  addEventListener('keydown', function (e) {
    var k = e.key;
    if (activeTextEl || (e.target && e.target.isContentEditable)) {
      if (k === 'Escape') { e.preventDefault(); stopTextEdit(); }
      return;
    }
    if (k === 'e' || k === 'E') {
      if (!e.ctrlKey && !e.metaKey && !e.altKey) { e.preventDefault(); toggleEditMode(); }
      return;
    }
    if (editMode) {
      if (k === 'Escape') { e.preventDefault(); setEditMode(false); return; }
      if ((e.ctrlKey || e.metaKey) && (k === 'z' || k === 'Z')) { e.preventDefault(); undoEdit(); return; }
      if (k === '[') { e.preventDefault(); selectParentLayer(); return; }
      if (k === 'Enter' && selectedLayer) {
        var t = resolveEditableText(selectedLayer, slides[cur]);
        if (t) { e.preventDefault(); startTextEdit(t); return; }
      }
      if (selectedLayer && ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].indexOf(k) >= 0) {
        e.preventDefault();
        var stepPx = e.shiftKey ? 10 : 1;
        nudgeSelectedLayer(
          k === 'ArrowLeft' ? -stepPx : (k === 'ArrowRight' ? stepPx : 0),
          k === 'ArrowUp' ? -stepPx : (k === 'ArrowDown' ? stepPx : 0)
        );
        return;
      }
    }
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
    if (editMode) return;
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
    if (editMode) return;
    if (e.target.closest && e.target.closest('[data-no-nav], iframe')) return;
    tx = e.touches[0].clientX;
  }, { passive: true });
  addEventListener('touchend', function (e) {
    if (editMode) { tx = null; return; }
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
    toggleEditMode: toggleEditMode,
    isEditMode: function () { return editMode; },
    resetSlide: resetCurrentSlide,
    resetAllEdits: resetAllEdits,
    exportEditedHtml: exportEditedHtml,
  };

  var h = parseInt(location.hash.slice(1), 10);
  show(isNaN(h) ? 0 : Math.max(0, Math.min(slides.length - 1, h - 1)), true);

  var sp = location.search ? new URLSearchParams(location.search) : null;
  var fxQ = sp && sp.get('fx');
  if (fxQ) {
    var parts = fxQ.split(':');
    var pVal = parseFloat(parts[1]);
    if (!isNaN(pVal)) renderFxPreview(parts[0], Math.max(0, Math.min(1, pVal)), 1);
  }
  if (sp && sp.get('edit') === '1') {
    setEditMode(true, true);
    var selQ = sp.get('sel');
    if (selQ) {
      var preSel = slides[cur].querySelector(selQ);
      if (preSel) selectLayer(preSel);
    }
  }
})();
