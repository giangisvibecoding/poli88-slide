/* Poli88 deck: scale-to-fit stage + keyboard / click / swipe navigation
   + Hệ thống chuyển cảnh 5 tầng chuẩn điện ảnh Tây Du (dịu mắt, tự hạ tốc khi bấm nhanh):
     1. cuon       — Cuộn Kinh Trục Gỗ sơn mài có bóng mềm & bụi vàng (5 slide mở Hồi .s-kinh)
     2. may        — Vén Mây Tường Vân Lãng Lãng + lá gió (các slide hoạt họa kể chuyện)
     3. ban-do     — Mở Địa Đồ & Tàng Kinh nét vàng cổ đồ (Slide 12, 13, 49, 50 — giữ chữ đứng yên)
     4. kinh-chieu — Chiếu Bảo Kính hòa tan tĩnh + ánh gương vàng dịu (18 slide giao diện Hồi 3)
     5. trang      — Lật Trang Cổ Thư lướt nhẹ GPU 18px (các slide nội dung .td-scroll)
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

  // restart sprite animations whenever a slide becomes visible
  function restart(el) {
    el.querySelectorAll('.anim').forEach(function (a) {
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

  var fxc = document.createElement('canvas');
  fxc.id = 'fx'; fxc.width = W; fxc.height = H;
  stage.appendChild(fxc);
  var g = fxc.getContext('2d'), run = null;
  var lastNav = 0;

  var FX_CLASSES = [
    'fx-top', 'fx-under', 'fx-over',
    'fx-page-in-fwd', 'fx-page-out-fwd', 'fx-page-in-bwd', 'fx-page-out-bwd',
    'fx-mirror-in', 'fx-cloud-settle', 'fx-calm-in',
  ];

  // Hàm easing mượt điện ảnh (không giật đầu/cuối)
  function easeInOutCubic(p) { return p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; }
  function easeOutCubic(p) { return 1 - Math.pow(1 - p, 3); }
  function easeInOutSine(p) { return -(Math.cos(Math.PI * p) - 1) / 2; }

  // Hạt bụi vàng & lá bay cố định seed (không tạo rác bộ nhớ trong vòng lặp rAF)
  var GOLD_MOTES = [
    { y: 64, r: 2.3, ph: .10, dx: 24, dy: -16 },
    { y: 122, r: 1.8, ph: .42, dx: 36, dy: -10 },
    { y: 184, r: 2.6, ph: .24, dx: 28, dy: -22 },
    { y: 246, r: 1.9, ph: .68, dx: 40, dy: -12 },
    { y: 312, r: 2.5, ph: .16, dx: 30, dy: -18 },
    { y: 376, r: 2.0, ph: .55, dx: 34, dy: -14 },
    { y: 432, r: 2.4, ph: .33, dx: 26, dy: -20 },
    { y: 486, r: 1.7, ph: .78, dx: 32, dy: -12 },
  ];
  var CLOUD_LEAVES = [
    { y: 126, sc: .92, c: '#6E9B3B', s: '#284216', off: -42, rot: -.35 },
    { y: 214, sc: .82, c: '#D4A853', s: '#593E12', off: 28, rot: .42 },
    { y: 302, sc: .98, c: '#8BB54E', s: '#284216', off: -18, rot: -.22 },
    { y: 386, sc: .88, c: '#D4A853', s: '#593E12', off: 54, rot: .28 },
    { y: 454, sc: .94, c: '#6E9B3B', s: '#284216', off: -64, rot: -.40 },
  ];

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
           el.classList.contains('s-act5-bridge');
  }
  function fxType(fromEl, toEl) {
    if (!toEl) return 'trang';
    if ((fromEl && fromEl.classList.contains('s-kinh')) || toEl.classList.contains('s-kinh')) return 'cuon';
    if (toEl.classList.contains('section')) return 'kinh-chieu';
    if (isSceneSlide(toEl)) return 'may';
    if (isMapSlide(toEl)) return 'ban-do';
    return 'trang';
  }

  /* ---------- 1. Cuộn Kinh Trục Gỗ (.s-kinh) — trục sơn mài có bóng mềm & bụi vàng ---------- */
  function drawRoller(cx, shadowLeft, p) {
    // Bóng đổ mềm mượt chuyển sắc từ mép trục cuộn
    var shW = 46;
    if (shadowLeft && cx > 15) {
      var sgL = g.createLinearGradient(cx - 15, 0, cx - 15 - shW, 0);
      sgL.addColorStop(0, 'rgba(38,22,8,.34)');
      sgL.addColorStop(.45, 'rgba(38,22,8,.14)');
      sgL.addColorStop(1, 'rgba(38,22,8,0)');
      g.fillStyle = sgL;
      g.fillRect(cx - 15 - shW, 0, shW, H);
    } else if (!shadowLeft && cx < W - 15) {
      var sgR = g.createLinearGradient(cx + 15, 0, cx + 15 + shW, 0);
      sgR.addColorStop(0, 'rgba(38,22,8,.34)');
      sgR.addColorStop(.45, 'rgba(38,22,8,.14)');
      sgR.addColorStop(1, 'rgba(38,22,8,0)');
      g.fillStyle = sgR;
      g.fillRect(cx + 15, 0, shW, H);
    }
    var x = cx - 15;
    // Viền lụa vàng nhạt mép giấy cuộn
    g.fillStyle = '#e5cfa0'; g.fillRect(shadowLeft ? x - 3 : x + 30, 48, 3, H - 96);
    // Thân trục gỗ sơn mài bo tròn ánh sáng
    var rg = g.createLinearGradient(x, 0, x + 30, 0);
    rg.addColorStop(0, '#361c0a');
    rg.addColorStop(.24, '#6e3c19');
    rg.addColorStop(.52, '#b6753a');
    rg.addColorStop(.72, '#d99e5b');
    rg.addColorStop(1, '#47250e');
    g.fillStyle = rg;
    g.fillRect(x, 0, 30, H);
    // Nút bịt đầu trục bằng đồng mạ vàng
    var cg = g.createLinearGradient(x - 4, 0, x + 34, 0);
    cg.addColorStop(0, '#9e6d1c');
    cg.addColorStop(.32, '#e9b748');
    cg.addColorStop(.58, '#fff0ad');
    cg.addColorStop(.82, '#d89f32');
    cg.addColorStop(1, '#8c5d16');
    g.fillStyle = cg;
    g.fillRect(x - 4, 0, 38, 30); g.fillRect(x - 4, H - 30, 38, 30);
    g.strokeStyle = 'rgba(72,42,10,.55)'; g.lineWidth = 1.2;
    g.strokeRect(x - 3.5, .5, 37, 29); g.strokeRect(x - 3.5, H - 29.5, 37, 29);

    // Bụi vàng kinh thư nhẹ bay khỏi mép cuộn
    var fade = Math.sin(Math.min(1, Math.max(0, p)) * Math.PI);
    if (fade > .04) {
      var trailDir = shadowLeft ? -1 : 1;
      for (var k = 0; k < GOLD_MOTES.length; k++) {
        var m = GOLD_MOTES[k];
        var mx = cx + trailDir * (18 + m.dx * (.35 + p * .65));
        var my = m.y + m.dy * p + Math.sin(p * 6 + m.ph * 8) * 6;
        g.save();
        g.globalAlpha = fade * .62;
        g.fillStyle = '#FFF2B2';
        g.beginPath(); g.arc(mx, my, m.r, 0, Math.PI * 2); g.fill();
        g.restore();
      }
    }
  }

  /* ---------- 2. Vén Mây Tường Vân Lãng Lãng (Slide hoạt họa kể chuyện) ---------- */
  function drawCloudBank(leadX, dir, tint, alpha, puffScale) {
    g.save();
    g.globalAlpha = alpha;
    // Dải sương mây mềm bán trong suốt (không bao giờ lóa trắng màn hình)
    var bandW = 290;
    var left = leadX - bandW * .5;
    var grad = g.createLinearGradient(left - 130, 0, left + bandW + 130, 0);
    grad.addColorStop(0, 'rgba(210,227,219,0)');
    grad.addColorStop(.28, tint);
    grad.addColorStop(.72, tint);
    grad.addColorStop(1, 'rgba(210,227,219,0)');
    g.fillStyle = grad;
    g.fillRect(left - 130, 0, bandW + 260, H);

    // Các khối mây cuộn gouache hữu cơ mềm mại hai bên mép sương
    var puffs = [
      { y: 36, r: 98 }, { y: 124, r: 118 }, { y: 222, r: 132 },
      { y: 326, r: 124 }, { y: 424, r: 114 }, { y: 508, r: 102 },
    ];
    for (var i = 0; i < puffs.length; i++) {
      var pf = puffs[i];
      var r = pf.r * puffScale;
      var wobble = Math.sin(i * 1.9 + dir) * 34;
      var xFront = left + bandW * .84 + wobble;
      var rgF = g.createRadialGradient(xFront, pf.y, r * .15, xFront, pf.y, r);
      rgF.addColorStop(0, tint);
      rgF.addColorStop(.52, tint);
      rgF.addColorStop(1, 'rgba(243,248,243,0)');
      g.fillStyle = rgF;
      g.beginPath(); g.arc(xFront, pf.y, r, 0, Math.PI * 2); g.fill();
      var xBack = left + bandW * .16 - wobble;
      var rgB = g.createRadialGradient(xBack, pf.y + 18, r * .15, xBack, pf.y + 18, r);
      rgB.addColorStop(0, tint);
      rgB.addColorStop(.52, tint);
      rgB.addColorStop(1, 'rgba(243,248,243,0)');
      g.fillStyle = rgB;
      g.beginPath(); g.arc(xBack, pf.y + 18, r, 0, Math.PI * 2); g.fill();
    }
    g.restore();
  }

  function drawMistParting(p, dir) {
    var e = easeInOutSine(p);
    var sweep = dir > 0 ? (W + 300) - e * (W + 600) : -300 + e * (W + 600);
    var env = Math.sin(p * Math.PI);
    // Lớp sương xanh ngọc nền sâu bán trong suốt (dịu mắt cả trong phòng tối)
    drawCloudBank(sweep + dir * 56, dir, 'rgba(176,213,207,.62)', env * .86, 1.08);
    // Lớp mây kem trắng sáng mặt trên mỏng nhẹ, vẫn thoáng thấy cảnh vật xuyên sương
    drawCloudBank(sweep, dir, 'rgba(242,248,243,.74)', env * .9, .96);

    // 5 chiếc lá thảo nguyên nhỏ + hạt nắng vàng lướt nhẹ theo luồng gió vén mây
    if (env > .08) {
      for (var i = 0; i < CLOUD_LEAVES.length; i++) {
        var lf = CLOUD_LEAVES[i];
        var lx = sweep + lf.off * dir + (dir > 0 ? -96 : 96) * (p - .5);
        var ly = lf.y + Math.sin(p * 6.5 + i * 1.4) * 14;
        g.save();
        g.globalAlpha = env * .86;
        g.translate(lx, ly);
        g.rotate(lf.rot + Math.sin(p * 7 + i) * .35);
        g.scale(lf.sc, lf.sc);
        g.fillStyle = lf.c; g.strokeStyle = lf.s; g.lineWidth = .9;
        g.beginPath();
        g.moveTo(-8.5, 1);
        g.bezierCurveTo(-4.8, -5.2, 2.4, -5.4, 8.5, -.5);
        g.bezierCurveTo(4.2, 5, -3.2, 4.8, -8.5, 1);
        g.closePath();
        g.fill(); g.stroke();
        g.restore();
      }
      for (var m = 0; m < 4; m++) {
        var gm = GOLD_MOTES[m * 2];
        var mx = sweep + (m % 2 ? 78 : -78) * dir + (dir > 0 ? -40 : 40) * p;
        var my = gm.y + Math.cos(p * 5 + m) * 10;
        g.save();
        g.globalAlpha = env * .72;
        g.fillStyle = '#FFF3B8';
        g.beginPath(); g.arc(mx, my, gm.r, 0, Math.PI * 2); g.fill();
        g.restore();
      }
    }
  }

  /* ---------- 3. Mở Địa Đồ & Tàng Kinh (Slide 12, 13, 49, 50) — vén ánh vàng cổ đồ ---------- */
  function drawMapReveal(p, dir, topEl) {
    var e = easeOutCubic(p);
    var slant = 48;
    var span = W + slant + 40;
    var edge = dir > 0 ? -20 + e * span : (W + slant + 20) - e * span;
    if (topEl) {
      if (dir > 0) {
        topEl.style.clipPath = 'polygon(0 0, ' + Math.round(edge) + 'px 0, ' + Math.round(edge - slant) + 'px ' + H + 'px, 0 ' + H + 'px)';
      } else {
        topEl.style.clipPath = 'polygon(' + Math.round(edge) + 'px 0, ' + W + 'px 0, ' + W + 'px ' + H + 'px, ' + Math.round(edge - slant) + 'px ' + H + 'px)';
      }
    }
    var fade = Math.sin(Math.min(1, p) * Math.PI);
    if (fade <= .02) return;
    g.save();
    // Vệt sáng mực giấy vàng mờ mượt dọc mép vén (không cắt gắt)
    var gw = 84;
    var gx0 = edge - slant * .5 - gw * .5;
    var gr = g.createLinearGradient(gx0, 0, gx0 + gw, 0);
    gr.addColorStop(0, 'rgba(239,224,185,0)');
    gr.addColorStop(.44, 'rgba(248,228,166,' + (.34 * fade).toFixed(3) + ')');
    gr.addColorStop(.54, 'rgba(230,179,37,' + (.42 * fade).toFixed(3) + ')');
    gr.addColorStop(1, 'rgba(239,224,185,0)');
    g.fillStyle = gr;
    g.beginPath();
    g.moveTo(edge - gw * .5, 0);
    g.lineTo(edge + gw * .5, 0);
    g.lineTo(edge - slant + gw * .5, H);
    g.lineTo(edge - slant - gw * .5, H);
    g.closePath();
    g.fill();

    // Sợi chỉ ánh kim mảnh dọc mép mở bản đồ
    g.strokeStyle = 'rgba(255,242,178,' + (.78 * fade).toFixed(3) + ')';
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(edge, 0);
    g.lineTo(edge - slant, H);
    g.stroke();

    // Hạt ánh kim li ti vương nhẹ sau nét cọ
    var trail = dir > 0 ? -1 : 1;
    for (var k = 0; k < GOLD_MOTES.length; k++) {
      var m = GOLD_MOTES[k];
      var tY = m.y / H;
      var ex = edge - slant * tY;
      var mx = ex + trail * (10 + m.dx * .55 * p);
      var my = m.y + Math.sin(p * 5 + m.ph * 6) * 5;
      g.fillStyle = 'rgba(255,244,184,' + (.7 * fade).toFixed(3) + ')';
      g.beginPath(); g.arc(mx, my, m.r * .85, 0, Math.PI * 2); g.fill();
    }
    g.restore();
  }

  /* ---------- 4. Chiếu Bảo Kính (18 slide giao diện Hồi 3) — ánh gương vàng dịu trong khung phải ---------- */
  function drawMirrorSheen(p, dir) {
    var e = easeOutCubic(p);
    var fade = Math.sin(p * Math.PI);
    if (fade <= .02) return;
    // Chỉ quét gọn trong khung Bảo Kính bên phải (x = 194..956), giữ thanh menu trái đứng im tuyệt đối
    g.save();
    g.beginPath();
    g.rect(194, 28, W - 198, H - 32);
    g.clip();
    var bandW = 190;
    var sx = dir > 0 ? 120 + e * (W - 120 + bandW) : (W + 80) - e * (W - 120 + bandW);
    var gr = g.createLinearGradient(sx - bandW * .5, 0, sx + bandW * .5, 0);
    gr.addColorStop(0, 'rgba(255,243,196,0)');
    gr.addColorStop(.5, 'rgba(255,243,196,' + (.20 * fade).toFixed(3) + ')');
    gr.addColorStop(1, 'rgba(255,243,196,0)');
    g.fillStyle = gr;
    g.beginPath();
    g.moveTo(sx - bandW * .5 + 50, 28);
    g.lineTo(sx + bandW * .5 + 50, 28);
    g.lineTo(sx + bandW * .5 - 50, H);
    g.lineTo(sx - bandW * .5 - 50, H);
    g.closePath();
    g.fill();
    g.restore();
  }

  /* ---------- Quản lý bước [data-step] & hiển thị slide ---------- */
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
    restart(slides[cur]);
    updateProgress(cur);
    notifyFrame(slides[cur]);
    if (instant) requestAnimationFrame(function () { requestAnimationFrame(function () { stage.classList.remove('instant'); }); });
  }

  function activateTarget(i, fromEl) {
    applyStep(fromEl, 0);
    fromEl.classList.remove('on');
    cur = i;
    slides[cur].classList.add('on');
    applyStep(slides[cur], startStepOf(slides[cur]));
    restart(slides[cur]);
    updateProgress(cur);
    notifyFrame(slides[cur]);
  }

  function finishRun() {
    if (!run) return;
    if (run.raf) cancelAnimationFrame(run.raf);
    if (run.timer) clearTimeout(run.timer);
    clearFxClasses(run.fromEl);
    clearFxClasses(run.toEl);
    if (cur !== run.to) show(run.to, true);
    g.clearRect(0, 0, W, H);
    run = null;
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

    // Kích hoạt slide đích ngay 1 lần duy nhất -> không bao giờ bị nháy lặp hoạt ảnh .rise khi kết thúc
    activateTarget(i, fromEl);

    // Chế độ dịu nhẹ / bấm chuyển nhanh: hòa tan cực gọn 180ms, không quét canvas
    if (type === 'calm') {
      fromEl.classList.add('fx-under');
      toEl.classList.add('fx-over', 'fx-calm-in');
      run = {
        to: i, fromEl: fromEl, toEl: toEl,
        timer: setTimeout(function () {
          clearFxClasses(fromEl);
          clearFxClasses(toEl);
          run = null;
        }, 190),
      };
      return;
    }

    // Tầng 5 · Lật Trang Cổ Thư (.td-scroll): thuần CSS GPU dịch chuyển nhẹ <= 18px
    if (type === 'trang') {
      fromEl.classList.add('fx-under', dir > 0 ? 'fx-page-out-fwd' : 'fx-page-out-bwd');
      toEl.classList.add('fx-over', dir > 0 ? 'fx-page-in-fwd' : 'fx-page-in-bwd');
      run = {
        to: i, fromEl: fromEl, toEl: toEl,
        timer: setTimeout(function () {
          clearFxClasses(fromEl);
          clearFxClasses(toEl);
          run = null;
        }, 390),
      };
      return;
    }

    // Tầng 1 · Cuộn Kinh Trục Gỗ (.s-kinh)
    if (type === 'cuon') {
      var toIsKinh = toEl.classList.contains('s-kinh');
      var mode = toIsKinh ? 'open' : 'close';
      var topEl = mode === 'open' ? toEl : fromEl;
      if (mode === 'open') fromEl.classList.add('fx-under');
      topEl.classList.add('fx-top');
      var durCuon = 740;
      var t0 = performance.now();
      run = { to: i, fromEl: fromEl, toEl: toEl };
      (function frame(t) {
        var p = Math.min(1, (t - t0) / durCuon), e = easeInOutCubic(p);
        var cx = Math.round(dir > 0 ? -18 + e * (W + 36) : W + 18 - e * (W + 36));
        var x = Math.max(0, Math.min(W, cx));
        var revealLeft = mode === 'open' ? dir > 0 : dir < 0;
        topEl.style.clipPath = revealLeft
          ? 'inset(0 ' + (W - x) + 'px 0 0)'
          : 'inset(0 0 0 ' + x + 'px)';
        g.clearRect(0, 0, W, H);
        if (p >= 1) {
          clearFxClasses(fromEl);
          clearFxClasses(toEl);
          run = null;
          return;
        }
        drawRoller(cx, revealLeft, p);
        run.raf = requestAnimationFrame(frame);
      })(t0);
      return;
    }

    // Tầng 2 · Vén Mây Tường Vân (các slide hoạt họa kể chuyện)
    if (type === 'may') {
      fromEl.classList.add('fx-under');
      toEl.classList.add('fx-over', 'fx-cloud-settle');
      toEl.style.opacity = '0';
      var durMay = 680;
      var t0m = performance.now();
      run = { to: i, fromEl: fromEl, toEl: toEl };
      (function frameM(t) {
        var p = Math.min(1, (t - t0m) / durMay);
        // Chuyển đổi cảnh mềm ngay khi màn sương phủ đỉnh (p = 0.24..0.66)
        var alphaIn = Math.max(0, Math.min(1, (p - .24) / .42));
        toEl.style.opacity = String(alphaIn);
        g.clearRect(0, 0, W, H);
        if (p >= 1) {
          clearFxClasses(fromEl);
          clearFxClasses(toEl);
          run = null;
          return;
        }
        drawMistParting(p, dir);
        run.raf = requestAnimationFrame(frameM);
      })(t0m);
      return;
    }

    // Tầng 3 · Mở Địa Đồ & Tàng Kinh (Slide 12, 13, 49, 50)
    if (type === 'ban-do') {
      fromEl.classList.add('fx-under');
      toEl.classList.add('fx-top');
      var durMap = 560;
      var t0b = performance.now();
      run = { to: i, fromEl: fromEl, toEl: toEl };
      (function frameB(t) {
        var p = Math.min(1, (t - t0b) / durMap);
        g.clearRect(0, 0, W, H);
        if (p >= 1) {
          clearFxClasses(fromEl);
          clearFxClasses(toEl);
          run = null;
          return;
        }
        drawMapReveal(p, dir, toEl);
        run.raf = requestAnimationFrame(frameB);
      })(t0b);
      return;
    }

    // Tầng 4 · Chiếu Bảo Kính (18 slide giao diện Hồi 3)
    fromEl.classList.add('fx-under');
    toEl.classList.add('fx-over', 'fx-mirror-in');
    var durMir = 360;
    var t0k = performance.now();
    run = { to: i, fromEl: fromEl, toEl: toEl };
    (function frameK(t) {
      var p = Math.min(1, (t - t0k) / durMir);
      g.clearRect(0, 0, W, H);
      if (p >= 1) {
        clearFxClasses(fromEl);
        clearFxClasses(toEl);
        run = null;
        return;
      }
      drawMirrorSheen(p, dir);
      run.raf = requestAnimationFrame(frameK);
    })(t0k);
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

  // slide đang tới (kể cả khi hiệu ứng chưa chạy xong) — bấm liên tục vẫn đi tiếp đúng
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

  // Hỗ trợ kiểm thử & xem trước đúng 1 khung giữa hiệu ứng (?fx=may:0.48 hoặc API)
  function renderFxPreview(type, p, dir) {
    g.clearRect(0, 0, W, H);
    dir = dir || 1;
    if (type === 'cuon') drawRoller(Math.round(-18 + easeInOutCubic(p) * (W + 36)), dir > 0, p);
    else if (type === 'may') drawMistParting(p, dir);
    else if (type === 'ban-do') drawMapReveal(p, dir, null);
    else if (type === 'kinh-chieu') drawMirrorSheen(p, dir);
  }

  window.POLI88_DECK = {
    go: go, next: next, prev: prev,
    fxType: fxType,
    setFxMode: setFxMode,
    getFxMode: function () { return fxMode; },
    renderFxPreview: renderFxPreview,
  };

  var h = parseInt(location.hash.slice(1), 10);
  show(isNaN(h) ? 0 : Math.max(0, Math.min(slides.length - 1, h - 1)), true);   // mở trang: không hiệu ứng

  // Tùy chọn ?fx=<type>:<progress> để kiểm tra tĩnh từng khung giữa chuyển cảnh
  var fxQ = location.search && new URLSearchParams(location.search).get('fx');
  if (fxQ) {
    var parts = fxQ.split(':');
    var pVal = parseFloat(parts[1]);
    if (!isNaN(pVal)) renderFxPreview(parts[0], Math.max(0, Math.min(1, pVal)), 1);
  }
})();
