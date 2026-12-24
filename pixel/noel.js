/* Theme Noel cho bộ slide 88POLI: mũ Noel cho nhân vật, dây đèn, tuyết, cây thông.
   Phím N bật/tắt. Muốn gỡ hẳn sau Noel: xóa dòng <script src="pixel/noel.js"> trong index.html. */
(function () {
  var KEY = 'poli88_noel';
  var root = document.documentElement;

  /* ---------- 1. Mũ Noel ----------
     [x, y, bề rộng, góc nghiêng, thứ tự nhóm đầu]: tâm vành mũ, tính theo px hiển thị của nhân vật */
  var MU = {
    'ngokhong-dung': [60, 27, 40, 0], 'ngokhong-chibi': [60, 27, 40, 0], 'ngokhong-di': [61, 29, 40, 0], 'ngokhong-roi': [66, 28, 40, 0],
    'tang-dung': [39, 25, 38, 0], 'tang-chibi': [39, 25, 38, 0], 'tang-di': [72, 28, 38, 0, 1], 'tang-roi': [47, 24, 40, -5],
    'batgioi-dung': [54, 21, 33, 0], 'batgioi-di': [55, 21, 33, 0], 'batgioi-roi': [54, 21, 33, 0],
    'satang-dung': [44, 23, 37, 0], 'satang-di': [52, 26, 37, 0], 'satang-roi': [51, 23, 38, 0],
    'bach-ma': [23, 18, 22, -14],
    'bo-de': [34, 20, 30, 0], 'thai-thuong': [34, 20, 30, 0], 'thai-bach': [34, 20, 30, 0],
    'nguyen-thuy': [34, 18, 31, 0], 'thien-than': [34, 18, 31, 0], 'quan-am': [37, 15, 33, 0],
    'lao-rua-cuoi': [59, 15, 35, 0],
    'yeu-nhen': [45, 27, 33, 0], 'yeu-bachcot': [44, 23, 36, 0], 'yeu-nguu': [47, 22, 36, 0], 'yeu-thanhnguu': [46, 23, 36, 0]
  };
  var HAT = '<path d="M-17,-7 C-16,-24 -4,-36 10,-32 C20,-29 27,-20 28,-10 C23,-16 18,-19 13,-18 C16,-14 17,-11 17,-7 Z" fill="#D0312D" stroke="#261F1B" stroke-width="2" stroke-linejoin="round"/>' +
    '<path d="M-10,-14 C-8,-22 0,-28 8,-27" fill="none" stroke="#F0766B" stroke-width="2.4" stroke-linecap="round"/>' +
    '<rect x="-21" y="-9" width="42" height="10" rx="5" fill="#FFFDF6" stroke="#261F1B" stroke-width="2"/>' +
    '<circle cx="28" cy="-8" r="5.4" fill="#FFFDF6" stroke="#261F1B" stroke-width="2"/>';

  // Nhiều nhân vật được vẽ trong nhóm có translate/scale riêng: đảo lại để mũ dùng chung hệ tọa độ của svg
  function nguoc(el, svg) {
    var M = svg.createSVGMatrix();
    for (var n = el; n && n !== svg; n = n.parentNode) {
      var t = n.transform && n.transform.baseVal.consolidate();
      if (t) M = t.matrix.multiply(M);
    }
    M = M.inverse();
    return 'matrix(' + [M.a, M.b, M.c, M.d, M.e, M.f].map(function (v) { return +v.toFixed(4); }).join(',') + ') ';
  }

  if (window.PX && PX.lib) {
    Object.keys(MU).forEach(function (name) {
      var spec = PX.lib[name], m = MU[name];
      if (!spec || !spec.svg || spec.svg.indexOf('noel-mu') >= 0) return;
      var box = document.createElement('div');
      box.innerHTML = spec.svg;
      var svg = box.querySelector('svg');
      if (!svg) return;
      var heads = svg.querySelectorAll('.rig-head, .rig-panic-head');
      var vb = (svg.getAttribute('viewBox') || '').split(/[\s,]+/).map(Number);
      var k = vb[2] && spec.wPx ? vb[2] / spec.wPx : 1;
      var g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      g.setAttribute('class', 'noel-mu');
      var head = heads[m[4] || 0] || svg;
      g.setAttribute('transform', nguoc(head, svg) + 'translate(' + (m[0] * k).toFixed(1) + ',' + (m[1] * k).toFixed(1) + ') rotate(' + m[3] + ') scale(' + (m[2] * k / 42).toFixed(3) + ')');
      g.innerHTML = HAT;
      head.appendChild(g);
      spec.svg = box.innerHTML;
    });
  }

  /* ---------- 2. Trang trí quanh slide ---------- */
  var MAU = ['#E5483F', '#F2C14E', '#3FA66B', '#4C9BD6'];
  function dayDen() {
    var n = 8, w = 960 / n, d = 'M0,2', den = '';
    for (var i = 0; i < n; i++) {
      d += ' q' + w / 2 + ',9 ' + w + ',0';
      [0.2, 0.5, 0.8].forEach(function (t, j) {
        var x = (i + t) * w, y = 2 + 18 * t * (1 - t), c = MAU[(i * 3 + j) % 4];
        den += '<g class="noel-den" style="--del:' + (-((i * 3 + j) % 4) * 0.6) + 's"><rect x="' + (x - 1.4) + '" y="' + (y - .6).toFixed(1) + '" width="2.8" height="2.6" fill="#24402F"/><ellipse cx="' + x + '" cy="' + (y + 4.6).toFixed(1) + '" rx="2.5" ry="3.4" fill="' + c + '" stroke="#261F1B" stroke-width=".5"/></g>';
      });
    }
    return '<svg class="noel-day" viewBox="0 0 960 16"><path d="' + d + '" fill="none" stroke="#24402F" stroke-width="1.2"/>' + den + '</svg>';
  }
  var CAY = '<rect x="44" y="118" width="12" height="16" fill="#7A4B22" stroke="#261F1B" stroke-width="2"/>' +
    '<path d="M50,62 L88,120 Q50,130 12,120 Z" fill="#1F6B49" stroke="#261F1B" stroke-width="2" stroke-linejoin="round"/>' +
    '<path d="M50,36 L79,86 Q50,95 21,86 Z" fill="#26805A" stroke="#261F1B" stroke-width="2" stroke-linejoin="round"/>' +
    '<path d="M50,14 L69,54 Q50,61 31,54 Z" fill="#309A6C" stroke="#261F1B" stroke-width="2" stroke-linejoin="round"/>' +
    '<path d="M31,54 Q50,61 69,54 L66,48 Q50,55 34,48 Z M21,86 Q50,95 79,86 L75,79 Q50,88 25,79 Z M12,120 Q50,130 88,120 L83,112 Q50,122 17,112 Z" fill="#FFFDF6" opacity=".9"/>' +
    '<path d="M50,2 l3.6,7.6 8.2,1 -6,5.8 1.5,8.3 -7.3,-4 -7.3,4 1.5,-8.3 -6,-5.8 8.2,-1 Z" fill="#F2C14E" stroke="#261F1B" stroke-width="1.6" stroke-linejoin="round"/>' +
    [[45, 40, 0], [57, 45, 1], [38, 72, 3], [53, 68, 0], [64, 75, 1], [32, 103, 1], [47, 100, 3], [62, 104, 0], [73, 108, 3]].map(function (b, i) {
      return '<circle class="noel-den" style="--del:' + (-(i % 4) * 0.6) + 's" cx="' + b[0] + '" cy="' + b[1] + '" r="3.6" fill="' + MAU[b[2]] + '" stroke="#261F1B" stroke-width="1"/>';
    }).join('');
  function qua(x, y, w, h, c, r) {
    return '<g transform="translate(' + x + ',' + y + ')"><rect width="' + w + '" height="' + h + '" rx="2" fill="' + c + '" stroke="#261F1B" stroke-width="2"/><path d="M' + w / 2 + ',0 V' + h + ' M0,' + h * .38 + ' H' + w + '" stroke="' + r + '" stroke-width="4"/><path d="M' + w / 2 + ',0 C' + (w / 2 - 12) + ',-12 ' + (w / 2 - 14) + ',2 ' + w / 2 + ',0 C' + (w / 2 + 12) + ',-12 ' + (w / 2 + 14) + ',2 ' + w / 2 + ',0" fill="' + r + '" stroke="#261F1B" stroke-width="1.5"/></g>';
  }
  var NGUOITUYET = '<circle cx="24" cy="50" r="17" fill="#FFFDF6" stroke="#261F1B" stroke-width="2"/><circle cx="24" cy="24" r="12" fill="#FFFDF6" stroke="#261F1B" stroke-width="2"/>' +
    '<circle cx="20" cy="22" r="1.7" fill="#261F1B"/><circle cx="28" cy="22" r="1.7" fill="#261F1B"/><path d="M24,25 l9,2 -9,2 Z" fill="#E8833A" stroke="#261F1B" stroke-width="1"/>' +
    '<path d="M13,33 Q24,40 35,33 L36,38 Q24,45 12,38 Z M30,39 l5,12 -6,1 -3,-11 Z" fill="#D0312D" stroke="#261F1B" stroke-width="1.4"/><circle cx="24" cy="50" r="1.7" fill="#261F1B"/><circle cx="24" cy="57" r="1.7" fill="#261F1B"/>' +
    '<g transform="translate(24,15) scale(.56)">' + HAT + '</g>';
  var ORO = '<path d="M16,14 C10,4 4,8 1,2 C-1,10 2,14 -1,20 C7,18 10,22 16,14 Z" fill="#2B7A50" stroke="#1B3A29" stroke-width="1.2"/><path d="M16,14 C22,4 28,8 31,2 C33,10 30,14 33,20 C25,18 22,22 16,14 Z" fill="#2B7A50" stroke="#1B3A29" stroke-width="1.2"/>' +
    '<circle cx="13" cy="15" r="3.4" fill="#D0312D" stroke="#6E1712" stroke-width=".9"/><circle cx="19" cy="15" r="3.4" fill="#D0312D" stroke="#6E1712" stroke-width=".9"/><circle cx="16" cy="19.5" r="3.4" fill="#E5483F" stroke="#6E1712" stroke-width=".9"/>';

  // Mũ cho người trong ảnh slide 7: lớp phủ, không sửa file ảnh
  var MU_ANH = '<svg class="noel-mu-anh" viewBox="0 0 990 990" aria-hidden="true"><defs><linearGradient id="nma-do" x1="0" y1=".2" x2="1" y2=".5"><stop offset="0" stop-color="#8A1420"/><stop offset=".28" stop-color="#CB2A33"/><stop offset=".6" stop-color="#B3202A"/><stop offset="1" stop-color="#80121C"/></linearGradient><radialGradient id="nma-pom" cx=".4" cy=".32" r=".75"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".6" stop-color="#EFE8DE"/><stop offset="1" stop-color="#B9AC9C"/></radialGradient><filter id="nma-mo" x="-30%" y="-30%" width="160%" height="180%"><feGaussianBlur stdDeviation="9"/></filter><filter id="nma-long" filterUnits="userSpaceOnUse" x="200" y="200" width="680" height="240"><feTurbulence type="fractalNoise" baseFrequency=".16" numOctaves="3" seed="7" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="20" xChannelSelector="R" yChannelSelector="G" result="d"/><feDiffuseLighting in="n" surfaceScale="5" diffuseConstant="1.15" lighting-color="#fff" result="l"><feDistantLight azimuth="235" elevation="58"/></feDiffuseLighting><feComposite in="l" in2="d" operator="in" result="m"/><feBlend in="d" in2="m" mode="multiply"/><feGaussianBlur stdDeviation=".8"/></filter><clipPath id="nma-cat"><path d="M284,338 C300,262 350,150 440,94 C522,44 640,64 712,138 C752,180 782,226 792,272 C764,250 738,226 704,208 C684,198 668,198 658,206 C684,242 698,290 702,338 C570,284 420,284 284,338 Z"/></clipPath></defs><g transform="translate(490,320) rotate(-3) scale(.6) translate(-493,-330)"><path d="M330,384 Q490,336 652,384" fill="none" stroke="#24110A" stroke-width="34" opacity=".45" filter="url(#nma-mo)"/><path d="M284,338 C300,262 350,150 440,94 C522,44 640,64 712,138 C752,180 782,226 792,272 C764,250 738,226 704,208 C684,198 668,198 658,206 C684,242 698,290 702,338 C570,284 420,284 284,338 Z" fill="url(#nma-do)"/><g clip-path="url(#nma-cat)" fill="none" stroke-linecap="round" filter="url(#nma-mo)"><path d="M330,280 C360,196 420,136 500,108" stroke="#F0757A" stroke-width="22" opacity=".5"/><path d="M664,212 C620,160 570,136 520,132" stroke="#560910" stroke-width="22" opacity=".6"/><path d="M700,330 C694,280 676,236 650,204" stroke="#560910" stroke-width="34" opacity=".5"/><path d="M560,300 C566,250 548,206 510,176" stroke="#6A0D16" stroke-width="16" opacity=".5"/><path d="M430,300 C424,250 440,206 470,176" stroke="#6A0D16" stroke-width="13" opacity=".35"/><path d="M600,92 C680,110 742,170 776,246" stroke="#E8646A" stroke-width="12" opacity=".4"/><path d="M290,318 Q490,262 700,318" stroke="#4A070D" stroke-width="26" opacity=".55"/></g><g filter="url(#nma-long)"><path d="M296,344 Q490,288 690,344" fill="none" stroke="#D9CFC2" stroke-width="66" stroke-linecap="round"/><path d="M296,338 Q490,282 690,338" fill="none" stroke="#FCF9F4" stroke-width="50" stroke-linecap="round"/><circle cx="796" cy="292" r="40" fill="url(#nma-pom)"/></g></g></svg>';
  // hết MU_ANH

  function tuyet() {
    var s = '';
    for (var i = 0; i < 30; i++) {
      // số giả ngẫu nhiên cố định để mỗi lần mở trông như nhau
      var a = (i * 137.5) % 960, r = 3 + (i * 7) % 5, t = 11 + (i * 5) % 9;
      s += '<i style="left:' + a.toFixed(0) + 'px;width:' + r + 'px;height:' + r + 'px;--t:' + t + 's;--del:' + (-(i * 3.7) % t).toFixed(1) + 's;--dx:' + ((i % 5) - 2) * 14 + 'px"></i>';
    }
    // Slide nội dung: tuyết chỉ rơi ở hai lề để không che chữ
    for (var j = 0; j < 10; j++) {
      s += '<i class="le" style="left:' + (j % 2 ? 928 + (j * 7) % 28 : 4 + (j * 7) % 28) + 'px;width:' + (4 + j % 3) + 'px;height:' + (4 + j % 3) + 'px;--t:' + (12 + j % 5 * 2) + 's;--del:' + (-j * 2.6) + 's;--dx:0px"></i>';
    }
    return s;
  }
  var CSS = 'px-art > svg{overflow:visible}' +
    '#noel{position:absolute;inset:0;z-index:40;pointer-events:none;overflow:hidden}' +
    '.noel-mu-anh{position:absolute;left:615px;top:105px;width:247.5px;height:247.5px;overflow:visible;pointer-events:none}' +
    '#noel svg{position:absolute;overflow:visible}' +
    '#noel .noel-day{left:0;top:27px;width:960px;height:16px}#noel[data-loai="bia"] .noel-day{top:4px}' +
    '#noel .noel-oro{left:5px;top:31px;width:30px;height:21px}#noel[data-loai="bia"] .noel-oro,#noel[data-loai="hoi"] .noel-oro{display:none}' +
    '#noel .noel-goc-p{right:1px;bottom:3px;width:37px;height:50px}#noel .noel-goc-t{left:3px;bottom:4px;width:31px;height:44px}' +
    '#noel .noel-to{display:none}#noel[data-loai="bia"] .noel-to{display:block;left:606px;top:357px;width:116px;height:103px}' +
    '#noel[data-loai="hoi"] .noel-to{display:block;left:520px;top:336px;width:176px;height:156px}' +
    '#noel[data-loai="bia"] .noel-goc-p,#noel[data-loai="hoi"] .noel-goc-p,#noel[data-loai="bia"] .noel-goc-t,#noel[data-loai="hoi"] .noel-goc-t{display:none}' +
    '#noel .noel-nen{left:0;bottom:0;width:960px;height:14px}#noel[data-loai="hoi"] .noel-nen{display:none}' +
    '#noel i{position:absolute;top:-10px;border-radius:50%;background:#fff;box-shadow:0 0 2px rgba(70,110,130,.75);opacity:.85;animation:noel-roi var(--t) linear var(--del) infinite}' +
    '#noel[data-loai="noidung"] i:not(.le),#noel:not([data-loai="noidung"]) i.le{display:none}' +
    '@keyframes noel-roi{from{transform:translate(0,0)}to{transform:translate(var(--dx),556px)}}' +
    '.noel-den{animation:noel-nhay 2.4s ease-in-out var(--del) infinite}@keyframes noel-nhay{0%,100%{opacity:1}50%{opacity:.5}}' +
    'html.tat-noel #noel,html.tat-noel .noel-mu,html.tat-noel .noel-mu-anh{display:none}' +
    '@media (prefers-reduced-motion:reduce){#noel i,.noel-den{animation:none}#noel i{display:none}}';

  function loai(slide) {
    var c = slide ? slide.classList : null;
    if (!c) return 'noidung';
    if (c.contains('s-cover')) return 'bia';
    if (c.contains('s-kinh')) return 'hoi';
    if (slide.querySelector('img[src*="s05-photo"]')) return 'noidung'; // ảnh người thật: không cho tuyết rơi qua mặt
    return c.contains('td-scroll') || c.contains('s-roadmap-map') || c.contains('act5') ? 'noidung' : 'canh';
  }
  function muAnh() {
    [].forEach.call(document.querySelectorAll('.noel-mu-anh'), function (e) { e.remove(); });
    var anh = document.querySelector('.slide > img[src*="s05-photo"]');
    if (!anh) return;
    var d = document.createElement('div');
    d.innerHTML = MU_ANH;
    anh.parentNode.appendChild(d.firstChild); // thêm ở cuối slide để không lệch các chỉnh sửa đã lưu
  }
  function khoiDong() {
    var stage = document.getElementById('stage');
    if (!stage) return;
    ['noel', 'noel-css'].forEach(function (id) { var cu = document.getElementById(id); if (cu) cu.remove(); });
    var st = document.createElement('style');
    st.id = 'noel-css'; st.textContent = CSS; document.head.appendChild(st);
    var o = document.createElement('div');
    o.id = 'noel'; o.setAttribute('aria-hidden', 'true');
    o.innerHTML = dayDen() + '<svg class="noel-oro" viewBox="-2 0 36 25">' + ORO + '</svg>' +
      '<svg class="noel-nen" viewBox="0 0 960 14" preserveAspectRatio="none"><path d="M0,14 V7 C60,0 120,3 190,8 C280,13 350,4 450,7 C560,11 640,3 740,7 C820,11 890,2 960,5 V14 Z" fill="#FFFDF6" stroke="#C9DBE0" stroke-width=".8"/></svg>' +
      '<svg class="noel-goc-p" viewBox="0 0 100 136">' + CAY + '</svg><svg class="noel-goc-t" viewBox="0 -6 48 74">' + NGUOITUYET + '</svg>' +
      '<svg class="noel-to" viewBox="0 0 154 136"><g>' + CAY + '</g>' + qua(82, 108, 28, 26, '#C84B35', '#F2C14E') + qua(2, 114, 22, 20, '#2F66AE', '#FFFDF6') + '<g transform="translate(108,66)">' + NGUOITUYET + '</g></svg>' + tuyet();
    stage.appendChild(o);
    muAnh();
    var dat = function () { o.setAttribute('data-loai', loai(stage.querySelector('.slide.on'))); };
    dat();
    new MutationObserver(dat).observe(stage, { subtree: true, attributes: true, attributeFilter: ['class'] });
  }
  try { if (localStorage.getItem(KEY) === 'tat') root.classList.add('tat-noel'); } catch (e) {}
  if (document.readyState === 'loading') addEventListener('DOMContentLoaded', khoiDong); else khoiDong();
  addEventListener('keydown', function (e) {
    if ((e.key !== 'n' && e.key !== 'N') || e.ctrlKey || e.metaKey || e.altKey) return;
    if (document.body.classList.contains('edit-mode') || (e.target.closest && e.target.closest('input, textarea, select, [contenteditable="true"]'))) return;
    var tat = root.classList.toggle('tat-noel');
    try { localStorage.setItem(KEY, tat ? 'tat' : 'bat'); } catch (err) {}
  });
})();
