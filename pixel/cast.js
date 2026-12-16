/* Nhân vật hoạt hình 2D Mochi-Chibi có khớp chuyển động (2D Game Puppet Rigs — pure vector SVG, không dùng ảnh AI tĩnh).
   Mỗi nhân vật có các khớp riêng: thân thở/nhún (.rig-idle-body/.rig-walk-body), đầu nghiêng (.rig-head), mắt chớp (.rig-blink),
   chân bước luân phiên (.rig-leg-a/.rig-leg-b), ngựa phi 4 chân (.rig-trot-a/.rig-trot-b), đuôi/khăn/tai/túi hành lý đung đưa (.rig-sway/.rig-ear-*). */
(function () {
  var INK = 'stroke="#2B1810" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"';
  var INK2 = 'stroke="#2B1810" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';

  function svg(w, h, inner) {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" width="100%" height="100%" overflow="visible">' + inner + '</svg>';
  }

  /* Mochi-Chibi cheek silhouette centered at (cx, cy), scaled by s */
  function mochiHead(cx, cy, fill, shade, sx, sy) {
    sx = sx || 1; sy = sy || 1;
    return '<g transform="translate(' + cx + ',' + cy + ') scale(' + sx + ',' + sy + ')">' +
      '<path d="M-20,-6 C-20,-22 20,-22 20,-6 C22,3 24,11 16,17 C9,21 -9,21 -16,17 C-24,11 -22,3 -20,-6 Z" fill="' + fill + '" ' + INK + '/>' +
      (shade ? '<path d="M-19,5 C-19,15 -9,19 0,19 C9,19 19,15 19,5 C15,13 7,15 0,15 C-7,15 -15,13 -19,5 Z" fill="' + shade + '" opacity=".55"/>' : '') +
      '</g>';
  }

  /* Cute glossy blinking cartoon eyes + rosy blush cheeks */
  function cuteEyes(lx, rx, y, delay, happy) {
    var d = delay ? ' style="animation-delay:' + delay + 's"' : '';
    var blush = '<ellipse cx="' + (lx - 5) + '" cy="' + (y + 5.5) + '" rx="4.6" ry="2.6" fill="#FF8DA1" opacity=".62"/>' +
                '<ellipse cx="' + (rx + 5) + '" cy="' + (y + 5.5) + '" rx="4.6" ry="2.6" fill="#FF8DA1" opacity=".62"/>';
    if (happy) {
      return blush + '<g class="rig-blink"' + d + '>' +
        '<path d="M' + (lx - 4) + ' ' + (y + 1) + ' Q' + lx + ' ' + (y - 4.5) + ' ' + (lx + 4) + ' ' + (y + 1) + '" fill="none" stroke="#2B1810" stroke-width="2.8" stroke-linecap="round"/>' +
        '<path d="M' + (rx - 4) + ' ' + (y + 1) + ' Q' + rx + ' ' + (y - 4.5) + ' ' + (rx + 4) + ' ' + (y + 1) + '" fill="none" stroke="#2B1810" stroke-width="2.8" stroke-linecap="round"/>' +
        '</g>';
    }
    return blush + '<g class="rig-blink"' + d + '>' +
      '<ellipse cx="' + lx + '" cy="' + y + '" rx="3.4" ry="4.3" fill="#2B1810"/>' +
      '<circle cx="' + (lx - 1.1) + '" cy="' + (y - 1.5) + '" r="1.45" fill="#FFFFFF"/>' +
      '<circle cx="' + (lx + 1.1) + '" cy="' + (y + 1.5) + '" r="0.7" fill="#FFFFFF"/>' +
      '<ellipse cx="' + rx + '" cy="' + y + '" rx="3.4" ry="4.3" fill="#2B1810"/>' +
      '<circle cx="' + (rx - 1.1) + '" cy="' + (y - 1.5) + '" r="1.45" fill="#FFFFFF"/>' +
      '<circle cx="' + (rx + 1.1) + '" cy="' + (y + 1.5) + '" r="0.7" fill="#FFFFFF"/>' +
      '</g>';
  }

  /* Fluffy animated golden auspicious cloud base for celestial advisors */
  function goldenCloud(cx, cy, s) {
    s = s || 1;
    return '<g transform="translate(' + cx + ',' + cy + ') scale(' + s + ')"><g class="rig-cloud">' +
      '<path d="M-36,4 C-40,-4 -30,-11 -21,-8 C-17,-16 -3,-18 4,-11 C13,-16 26,-12 27,-4 C36,-5 41,2 35,9 C29,15 16,14 9,12 C2,16 -10,16 -17,12 C-27,15 -38,11 -36,4 Z" fill="#FFE68C" ' + INK + '/>' +
      '<path d="M-31,6 C-26,11 -16,11 -9,9 C-2,13 9,12 16,9 C23,11 31,9 33,4 C28,8 21,8 15,6 C8,9 -2,9 -9,6 C-16,8 -25,8 -31,6 Z" fill="#E6B325" opacity=".75"/>' +
      '<path d="M-20,0 C-16,-4 -10,-3 -10,1 C-10,4 -15,5 -16,2 M10,-1 C14,-5 20,-3 19,1 C18,4 14,4 13,2" fill="none" stroke="#C98A1C" stroke-width="1.8" stroke-linecap="round"/>' +
      '</g></g>';
  }

  /* =========================================================================
     1. TÔN NGỘ KHÔNG (Standing & Walking)
     ========================================================================= */
  function wukongHead(cx, cy, delay) {
    return '<g class="rig-head">' +
      /* Two waving pheasant crown feathers */
      '<g class="rig-sway" style="--ox:15%;--oy:85%;animation-duration:1.1s">' +
        '<path d="M' + (cx - 4) + ',' + (cy - 22) + ' C' + (cx - 18) + ',' + (cy - 38) + ' ' + (cx - 34) + ',' + (cy - 34) + ' ' + (cx - 38) + ',' + (cy - 22) + ' C' + (cx - 30) + ',' + (cy - 28) + ' ' + (cx - 16) + ',' + (cy - 28) + ' ' + (cx - 4) + ',' + (cy - 19) + ' Z" fill="#F2B830" ' + INK2 + '/>' +
        '<path d="M' + (cx + 2) + ',' + (cy - 22) + ' C' + (cx - 6) + ',' + (cy - 40) + ' ' + (cx - 24) + ',' + (cy - 44) + ' ' + (cx - 32) + ',' + (cy - 34) + ' C' + (cx - 22) + ',' + (cy - 37) + ' ' + (cx - 8) + ',' + (cy - 32) + ' ' + (cx + 2) + ',' + (cy - 19) + ' Z" fill="#E04B3A" ' + INK2 + '/>' +
      '</g>' +
      /* Round monkey ears */
      '<circle cx="' + (cx - 22) + '" cy="' + (cy + 1) + '" r="6" fill="#B56E32" ' + INK + '/><circle cx="' + (cx - 22) + '" cy="' + (cy + 1) + '" r="3" fill="#FFD4B0"/>' +
      '<circle cx="' + (cx + 22) + '" cy="' + (cy + 1) + '" r="6" fill="#B56E32" ' + INK + '/><circle cx="' + (cx + 22) + '" cy="' + (cy + 1) + '" r="3" fill="#FFD4B0"/>' +
      /* Fluffy monkey head */
      '<path d="M' + (cx - 21) + ',' + (cy - 5) + ' C' + (cx - 22) + ',' + (cy - 23) + ' ' + (cx + 22) + ',' + (cy - 23) + ' ' + (cx + 21) + ',' + (cy - 5) + ' C' + (cx + 24) + ',' + (cy + 4) + ' ' + (cx + 22) + ',' + (cy + 14) + ' ' + (cx + 14) + ',' + (cy + 18) + ' C' + (cx + 6) + ',' + (cy + 21) + ' ' + (cx - 6) + ',' + (cy + 21) + ' ' + (cx - 14) + ',' + (cy + 18) + ' C' + (cx - 22) + ',' + (cy + 14) + ' ' + (cx - 24) + ',' + (cy + 4) + ' ' + (cx - 21) + ',' + (cy - 5) + ' Z" fill="#B56E32" ' + INK + '/>' +
      /* Heart-shaped peach monkey face mask */
      '<path d="M' + cx + ',' + (cy - 8) + ' C' + (cx - 5) + ',' + (cy - 14) + ' ' + (cx - 17) + ',' + (cy - 10) + ' ' + (cx - 17) + ',' + (cy + 1) + ' C' + (cx - 17) + ',' + (cy + 13) + ' ' + (cx - 8) + ',' + (cy + 18) + ' ' + cx + ',' + (cy + 18) + ' C' + (cx + 8) + ',' + (cy + 18) + ' ' + (cx + 17) + ',' + (cy + 13) + ' ' + (cx + 17) + ',' + (cy + 1) + ' C' + (cx + 17) + ',' + (cy - 10) + ' ' + (cx + 5) + ',' + (cy - 14) + ' ' + cx + ',' + (cy - 8) + ' Z" fill="#FFE0C2"/>' +
      /* Red mischievous eye accent */
      '<ellipse cx="' + (cx - 8) + '" cy="' + (cy + 1) + '" rx="6" ry="3.2" fill="#E85A4A" opacity=".35"/>' +
      '<ellipse cx="' + (cx + 8) + '" cy="' + (cy + 1) + '" rx="6" ry="3.2" fill="#E85A4A" opacity=".35"/>' +
      /* Golden Fillet (Vòng Kim Cô) */
      '<path d="M' + (cx - 19) + ',' + (cy - 11) + ' Q' + cx + ',' + (cy - 17) + ' ' + (cx + 19) + ',' + (cy - 11) + ' L' + (cx + 18) + ',' + (cy - 7) + ' Q' + cx + ',' + (cy - 12) + ' ' + (cx - 18) + ',' + (cy - 7) + ' Z" fill="#F8CA3E" ' + INK2 + '/>' +
      '<path d="M' + (cx - 5) + ',' + (cy - 13) + ' C' + (cx - 7) + ',' + (cy - 20) + ' ' + (cx - 1) + ',' + (cy - 20) + ' ' + cx + ',' + (cy - 15) + ' C' + (cx + 1) + ',' + (cy - 20) + ' ' + (cx + 7) + ',' + (cy - 20) + ' ' + (cx + 5) + ',' + (cy - 13) + '" fill="none" stroke="#F8CA3E" stroke-width="3.2" stroke-linecap="round"/>' +
      '<path d="M' + (cx - 5) + ',' + (cy - 13) + ' C' + (cx - 7) + ',' + (cy - 20) + ' ' + (cx - 1) + ',' + (cy - 20) + ' ' + cx + ',' + (cy - 15) + ' C' + (cx + 1) + ',' + (cy - 20) + ' ' + (cx + 7) + ',' + (cy - 20) + ' ' + (cx + 5) + ',' + (cy - 13) + '" fill="none" stroke="#2B1810" stroke-width="1.3" stroke-linecap="round"/>' +
      cuteEyes(cx - 7.5, cx + 7.5, cy + 2, delay, false) +
      /* Cheeky grin */
      '<path d="M' + (cx - 4.5) + ',' + (cy + 10) + ' Q' + cx + ',' + (cy + 14.5) + ' ' + (cx + 5.5) + ',' + (cy + 9.5) + '" fill="none" stroke="#2B1810" stroke-width="2.2" stroke-linecap="round"/>' +
      '</g>';
  }

  function buildWukongStand() {
    return svg(100, 120,
      '<ellipse class="rig-shadow" cx="46" cy="113" rx="24" ry="5.5" fill="#10291D"/>' +
      /* Wagging monkey tail */
      '<g class="rig-sway" style="--ox:88%;--oy:85%;animation-duration:1.15s">' +
        '<path d="M32,88 C16,90 8,80 12,68 C15,61 22,63 20,70" fill="none" stroke="#2B1810" stroke-width="8" stroke-linecap="round"/>' +
        '<path d="M32,88 C16,90 8,80 12,68 C15,61 22,63 20,70" fill="none" stroke="#B56E32" stroke-width="4" stroke-linecap="round"/>' +
      '</g>' +
      /* Cute legs & boots */
      '<g><rect x="33" y="88" width="11" height="16" rx="5" fill="#D93B2E" ' + INK + '/><path d="M31,102 H45 C47,102 47,111 43,111 H31 C28,111 28,102 31,102 Z" fill="#2D2B33" ' + INK + '/></g>' +
      '<g><rect x="49" y="88" width="11" height="16" rx="5" fill="#D93B2E" ' + INK + '/><path d="M48,102 H62 C65,102 65,111 61,111 H49 C46,111 46,102 48,102 Z" fill="#2D2B33" ' + INK + '/></g>' +
      /* Idle breathing torso + head + staff arm */
      '<g class="rig-idle-body">' +
        /* Fluttering red scarf back */
        '<g class="rig-sway" style="--ox:85%;--oy:30%;animation-duration:1.4s">' +
          '<path d="M34,62 C22,64 16,74 14,80 C22,78 29,74 35,68 Z" fill="#E03B2F" ' + INK2 + '/>' +
        '</g>' +
        /* Left hand on hip */
        '<path d="M31,68 C22,72 22,82 32,84" fill="none" stroke="#2B1810" stroke-width="9" stroke-linecap="round"/>' +
        '<path d="M31,68 C22,72 22,82 32,84" fill="none" stroke="#F6C844" stroke-width="5" stroke-linecap="round"/>' +
        /* Golden armor torso & tiger skirt */
        '<path d="M31,62 C31,58 61,58 61,62 L65,86 C65,91 27,91 27,86 Z" fill="#F6C844" ' + INK + '/>' +
        '<path d="M32,76 H60 M30,83 H62" stroke="#9C5718" stroke-width="2.2" stroke-dasharray="5 4" stroke-linecap="round"/>' +
        '<rect x="29" y="71" width="34" height="6" rx="3" fill="#D93B2E" ' + INK2 + '/>' +
        '<circle cx="46" cy="74" r="4" fill="#FFE680" ' + INK2 + '/>' +
        /* Red scarf collar */
        '<path d="M32,60 Q46,69 60,60 Q54,67 46,68 Q38,67 32,60 Z" fill="#E03B2F" ' + INK2 + '/>' +
        wukongHead(46, 38, -0.4) +
        /* Right arm holding Kim Cô Bổng */
        '<g class="rig-idle-arm">' +
          '<rect x="75" y="14" width="7" height="96" rx="3.5" fill="#D93B2E" ' + INK + '/>' +
          '<rect x="74.5" y="14" width="8" height="15" rx="3" fill="#F8CA3E" ' + INK2 + '/>' +
          '<rect x="74.5" y="95" width="8" height="15" rx="3" fill="#F8CA3E" ' + INK2 + '/>' +
          '<path d="M59,66 Q69,70 76,68" fill="none" stroke="#2B1810" stroke-width="9" stroke-linecap="round"/>' +
          '<path d="M59,66 Q69,70 76,68" fill="none" stroke="#F6C844" stroke-width="5" stroke-linecap="round"/>' +
          '<circle cx="77" cy="68" r="5" fill="#FFE0C2" ' + INK2 + '/>' +
        '</g>' +
      '</g>'
    );
  }

  function buildWukongWalk() {
    /* Faces LEFT, striding energetically with staff on shoulder */
    return svg(126, 120,
      '<ellipse class="rig-walk-shd" cx="62" cy="113" rx="28" ry="5.5" fill="#10291D"/>' +
      /* Wagging tail on right */
      '<g class="rig-sway" style="--ox:10%;--oy:85%;animation-duration:.8s">' +
        '<path d="M78,86 C96,90 108,78 104,64 C101,56 93,59 96,67" fill="none" stroke="#2B1810" stroke-width="8" stroke-linecap="round"/>' +
        '<path d="M78,86 C96,90 108,78 104,64 C101,56 93,59 96,67" fill="none" stroke="#B56E32" stroke-width="4" stroke-linecap="round"/>' +
      '</g>' +
      /* Alternating walking legs */
      '<g class="rig-leg-b"><rect x="64" y="86" width="11" height="17" rx="5" fill="#B82C22" ' + INK + '/><path d="M60,101 H75 C77,101 77,110 73,110 H61 C57,110 57,101 60,101 Z" fill="#2D2B33" ' + INK + '/></g>' +
      '<g class="rig-leg-a"><rect x="48" y="86" width="11" height="17" rx="5" fill="#D93B2E" ' + INK + '/><path d="M43,101 H59 C61,101 61,110 57,110 H44 C40,110 40,101 43,101 Z" fill="#2D2B33" ' + INK + '/></g>' +
      '<g class="rig-walk-body">' +
        /* Streaming red scarf trailing right */
        '<g class="rig-sway" style="--ox:10%;--oy:45%;animation-duration:.7s">' +
          '<path d="M74,60 C88,56 100,62 106,56 C100,68 88,70 74,66 Z" fill="#E03B2F" ' + INK2 + '/>' +
        '</g>' +
        /* Back swinging arm */
        '<g class="rig-arm-b"><path d="M72,66 Q83,74 82,84" fill="none" stroke="#2B1810" stroke-width="9" stroke-linecap="round"/><path d="M72,66 Q83,74 82,84" fill="none" stroke="#E0B030" stroke-width="5" stroke-linecap="round"/><circle cx="82" cy="85" r="4.5" fill="#FFE0C2" ' + INK2 + '/></g>' +
        /* Torso */
        '<path d="M47,60 C47,56 77,56 77,60 L81,85 C81,90 43,90 43,85 Z" fill="#F6C844" ' + INK + '/>' +
        '<path d="M48,75 H76 M46,82 H78" stroke="#9C5718" stroke-width="2.2" stroke-dasharray="5 4" stroke-linecap="round"/>' +
        '<rect x="45" y="70" width="34" height="6" rx="3" fill="#D93B2E" ' + INK2 + '/>' +
        '<circle cx="60" cy="73" r="3.8" fill="#FFE680" ' + INK2 + '/>' +
        /* Mirror head to look LEFT */
        '<g transform="translate(122,0) scale(-1,1)">' + wukongHead(61, 38, -1.2) + '</g>' +
        /* Front arm carrying diagonal Kim Cô Bổng over shoulder */
        '<g class="rig-arm-a" style="transform-origin:52% 45%">' +
          '<g transform="translate(60,54) rotate(-28)">' +
            '<rect x="-56" y="-4" width="106" height="8" rx="4" fill="#D93B2E" ' + INK + '/>' +
            '<rect x="-56" y="-4.5" width="18" height="9" rx="3" fill="#F8CA3E" ' + INK2 + '/>' +
            '<rect x="32" y="-4.5" width="18" height="9" rx="3" fill="#F8CA3E" ' + INK2 + '/>' +
          '</g>' +
          '<path d="M52,65 Q43,62 42,57" fill="none" stroke="#2B1810" stroke-width="9" stroke-linecap="round"/>' +
          '<path d="M52,65 Q43,62 42,57" fill="none" stroke="#F6C844" stroke-width="5" stroke-linecap="round"/>' +
          '<circle cx="42" cy="57" r="5" fill="#FFE0C2" ' + INK2 + '/>' +
        '</g>' +
      '</g>'
    );
  }

  /* =========================================================================
     2. ĐƯỜNG TĂNG (Standing Monk + Riding White Dragon Horse)
     ========================================================================= */
  function tangHead(cx, cy, delay) {
    return '<g class="rig-head">' +
      /* Crown red ribbons swaying */
      '<g class="rig-sway" style="--ox:50%;--oy:10%;animation-duration:1.6s">' +
        '<path d="M' + (cx - 17) + ',' + (cy - 10) + ' C' + (cx - 24) + ',' + (cy + 2) + ' ' + (cx - 27) + ',' + (cy + 12) + ' ' + (cx - 22) + ',' + (cy + 20) + '" fill="none" stroke="#D93B2E" stroke-width="3.6" stroke-linecap="round"/>' +
        '<path d="M' + (cx + 17) + ',' + (cy - 10) + ' C' + (cx + 24) + ',' + (cy + 2) + ' ' + (cx + 27) + ',' + (cy + 12) + ' ' + (cx + 22) + ',' + (cy + 20) + '" fill="none" stroke="#D93B2E" stroke-width="3.6" stroke-linecap="round"/>' +
      '</g>' +
      '<circle cx="' + (cx - 20) + '" cy="' + (cy + 2) + '" r="5" fill="#FFE0C2" ' + INK2 + '/>' +
      '<circle cx="' + (cx + 20) + '" cy="' + (cy + 2) + '" r="5" fill="#FFE0C2" ' + INK2 + '/>' +
      mochiHead(cx, cy, '#FFE2C6', '#F4C29B', 0.96, 0.96) +
      /* Ornate Five-Buddha Crown (Mũ Tỳ Lư) */
      '<path d="M' + (cx - 19) + ',' + (cy - 10) + ' C' + (cx - 19) + ',' + (cy - 24) + ' ' + (cx + 19) + ',' + (cy - 24) + ' ' + (cx + 19) + ',' + (cy - 10) + ' Z" fill="#C92E28" ' + INK + '/>' +
      '<path d="M' + (cx - 21) + ',' + (cy - 9) + ' L' + (cx - 18) + ',' + (cy - 20) + ' L' + (cx - 9) + ',' + (cy - 15) + ' L' + cx + ',' + (cy - 27) + ' L' + (cx + 9) + ',' + (cy - 15) + ' L' + (cx + 18) + ',' + (cy - 20) + ' L' + (cx + 21) + ',' + (cy - 9) + ' Q' + cx + ',' + (cy - 13) + ' ' + (cx - 21) + ',' + (cy - 9) + ' Z" fill="#F8CA3E" ' + INK + '/>' +
      '<circle cx="' + cx + '" cy="' + (cy - 17) + '" r="3.5" fill="#E03B2F" ' + INK2 + '/>' +
      '<circle cx="' + (cx - 11) + '" cy="' + (cy - 14) + '" r="2.2" fill="#E03B2F"/>' +
      '<circle cx="' + (cx + 11) + '" cy="' + (cy - 14) + '" r="2.2" fill="#E03B2F"/>' +
      cuteEyes(cx - 7, cx + 7, cy + 2, delay, false) +
      '<path d="M' + (cx - 3.5) + ',' + (cy + 10) + ' Q' + cx + ',' + (cy + 13) + ' ' + (cx + 3.5) + ',' + (cy + 10) + '" fill="none" stroke="#2B1810" stroke-width="2" stroke-linecap="round"/>' +
      '</g>';
  }

  function buildTangChibi() {
    return svg(98, 144,
      '<ellipse class="rig-shadow" cx="44" cy="136" rx="24" ry="5.5" fill="#10291D"/>' +
      '<ellipse cx="35" cy="132" rx="7.5" ry="5" fill="#6E4427" ' + INK + '/>' +
      '<ellipse cx="53" cy="132" rx="7.5" ry="5" fill="#6E4427" ' + INK + '/>' +
      '<g class="rig-idle-body">' +
        /* Cream under-robe + Crimson Kasaya */
        '<path d="M27,70 L61,70 L67,128 C67,131 21,131 21,128 Z" fill="#FAF0D7" ' + INK + '/>' +
        '<path d="M26,70 L62,70 L66,120 C56,125 32,125 22,120 Z" fill="#D93B2E" ' + INK + '/>' +
        '<path d="M27,74 L63,98 M24,95 L65,114 M42,72 L36,122 M54,72 L52,122" stroke="#F8CA3E" stroke-width="2.2" opacity=".9"/>' +
        '<path d="M35,70 L44,82 L53,70" fill="#FAF0D7" ' + INK2 + '/>' +
        '<circle cx="53" cy="83" r="4" fill="#F8CA3E" ' + INK2 + '/>' +
        /* Left gentle praying hand */
        '<circle cx="44" cy="95" r="5" fill="#FFE2C6" ' + INK2 + '/>' +
        tangHead(44, 46, -1.8) +
        /* Right arm holding golden Nine-Ring Khakkhara Staff */
        '<g class="rig-idle-arm">' +
          '<rect x="75" y="34" width="5.5" height="101" rx="2.7" fill="#C98A24" ' + INK2 + '/>' +
          '<path d="M77.5,14 C68,14 66,34 77.5,38 C89,34 87,14 77.5,14 Z" fill="none" stroke="#2B1810" stroke-width="5.5"/>' +
          '<path d="M77.5,14 C68,14 66,34 77.5,38 C89,34 87,14 77.5,14 Z" fill="none" stroke="#F8CA3E" stroke-width="2.8"/>' +
          '<line x1="77.5" y1="8" x2="77.5" y2="38" stroke="#F8CA3E" stroke-width="3" stroke-linecap="round"/>' +
          '<circle cx="67" cy="28" r="2.5" fill="#FFE680" ' + INK2 + '/><circle cx="88" cy="28" r="2.5" fill="#FFE680" ' + INK2 + '/>' +
          '<path d="M60,80 Q68,85 75,83" fill="none" stroke="#2B1810" stroke-width="9" stroke-linecap="round"/>' +
          '<path d="M60,80 Q68,85 75,83" fill="none" stroke="#D93B2E" stroke-width="5" stroke-linecap="round"/>' +
          '<circle cx="76" cy="83" r="5" fill="#FFE2C6" ' + INK2 + '/>' +
        '</g>' +
      '</g>'
    );
  }

  function buildTangHorse(walking, mirrorRight) {
    var bodyCls = walking ? 'rig-walk-body' : 'rig-idle-body';
    var la = walking ? 'rig-trot-a' : '';
    var lb = walking ? 'rig-trot-b' : '';
    var inner =
      '<ellipse class="' + (walking ? 'rig-walk-shd' : 'rig-shadow') + '" cx="74" cy="150" rx="46" ry="7.5" fill="#10291D"/>' +
      /* Fluffy white horse tail swishing on right */
      '<g class="rig-sway" style="--ox:12%;--oy:25%;animation-duration:1.1s">' +
        '<path d="M112,96 C132,96 140,114 134,132 C125,126 122,114 114,108 Z" fill="#FFFFFF" ' + INK + '/>' +
        '<path d="M116,102 C128,105 132,116 129,126" fill="none" stroke="#CBD8E4" stroke-width="2.5" stroke-linecap="round"/>' +
      '</g>' +
      /* Back legs */
      '<g class="' + lb + '"><path d="M46,114 L42,144 C42,148 51,148 51,144 L54,114 Z" fill="#E3ECF2" ' + INK + '/><rect x="41.5" y="141" width="10" height="6" rx="2.5" fill="#594134" ' + INK2 + '/></g>' +
      '<g class="' + la + '"><path d="M96,114 L92,144 C92,148 101,148 101,144 L104,114 Z" fill="#E3ECF2" ' + INK + '/><rect x="91.5" y="141" width="10" height="6" rx="2.5" fill="#594134" ' + INK2 + '/></g>' +
      /* Front legs */
      '<g class="' + la + '"><path d="M55,114 L52,146 C52,150 61,150 61,146 L63,114 Z" fill="#FFFFFF" ' + INK + '/><rect x="51.5" y="143" width="10" height="6" rx="2.5" fill="#4A3328" ' + INK2 + '/></g>' +
      '<g class="' + lb + '"><path d="M104,114 L106,146 C106,150 115,150 115,146 L113,114 Z" fill="#FFFFFF" ' + INK + '/><rect x="105.5" y="143" width="10" height="6" rx="2.5" fill="#4A3328" ' + INK2 + '/></g>' +
      /* Horse body + head + Rider Đường Tăng */
      '<g class="' + bodyCls + '">' +
        /* Cute chubby White Dragon Horse torso & neck */
        '<path d="M36,84 C36,64 52,58 60,74 C76,78 104,76 116,88 C126,98 122,120 104,122 L54,122 C40,122 34,108 36,84 Z" fill="#FFFFFF" ' + INK + '/>' +
        '<path d="M44,116 C64,120 96,120 114,112 C110,119 102,121 90,121 L54,121 Z" fill="#DCE6EE"/>' +
        /* Cute horse head facing LEFT */
        '<g class="rig-head" style="transform-origin:68% 72%;animation-duration:1.5s">' +
          '<path d="M42,58 L38,48 L47,54 Z" fill="#FFFFFF" ' + INK2 + '/>' +
          '<path d="M49,57 L48,47 L55,54 Z" fill="#FFFFFF" ' + INK2 + '/>' +
          '<path d="M38,60 C46,52 58,56 58,68 C58,76 48,84 36,86 C26,88 18,84 18,76 C18,68 28,64 38,60 Z" fill="#FFFFFF" ' + INK + '/>' +
          /* Fluffy silver-white mane */
          '<path d="M52,58 C62,60 66,70 62,78 C58,74 56,66 52,58 Z" fill="#E3ECF2" ' + INK2 + '/>' +
          /* Horse blinking eye & cute smile */
          '<g class="rig-blink" style="animation-delay:-2.1s"><ellipse cx="36" cy="69" rx="2.8" ry="3.4" fill="#2B1810"/><circle cx="35" cy="67.8" r="1.1" fill="#FFFFFF"/></g>' +
          '<ellipse cx="34" cy="76" rx="3.5" ry="2" fill="#FF9EB0" opacity=".5"/>' +
          '<circle cx="23" cy="76" r="1.4" fill="#7A5644"/>' +
          /* Bridle */
          '<path d="M22,74 L39,63 M24,82 L44,74 L74,76" fill="none" stroke="#8C582B" stroke-width="2.4" stroke-linecap="round"/>' +
          '<circle cx="44" cy="74" r="2.8" fill="#F8CA3E" ' + INK2 + '/>' +
        '</g>' +
        /* Ornate golden-red saddle cloth */
        '<path d="M64,84 H104 L108,108 H60 Z" fill="#F8CA3E" ' + INK2 + '/>' +
        '<path d="M67,87 H101 L104,104 H64 Z" fill="#C92E28"/>' +
        /* Đường Tăng seated upright on saddle */
        '<path d="M66,64 L96,64 L102,102 C92,108 72,108 62,102 Z" fill="#D93B2E" ' + INK + '/>' +
        '<path d="M67,70 L98,90 M65,86 L100,101" stroke="#F8CA3E" stroke-width="2.2"/>' +
        '<path d="M74,64 L81,74 L88,64" fill="#FAF0D7" ' + INK2 + '/>' +
        '<circle cx="67" cy="79" r="4.5" fill="#FFE2C6" ' + INK2 + '/>' +
        '<ellipse cx="82" cy="108" rx="6.5" ry="4" fill="#593822" ' + INK2 + '/>' +
        tangHead(81, 42, walking ? -0.9 : -2.6) +
      '</g>';
    return svg(148, 160, mirrorRight ? '<g transform="translate(148,0) scale(-1,1)">' + inner + '</g>' : inner);
  }

  /* =========================================================================
     3. TRƯ BÁT GIỚI (Standing & Walking)
     ========================================================================= */
  function bajieHead(cx, cy, delay) {
    return '<g class="rig-head">' +
      /* Big adorable flapping pink pig ears */
      '<g class="rig-ear-l"><path d="M' + (cx - 19) + ',' + (cy - 6) + ' C' + (cx - 34) + ',' + (cy - 14) + ' ' + (cx - 36) + ',' + (cy + 4) + ' ' + (cx - 21) + ',' + (cy + 7) + ' Z" fill="#FFB8B8" ' + INK + '/><path d="M' + (cx - 22) + ',' + (cy - 2) + ' C' + (cx - 29) + ',' + (cy - 6) + ' ' + (cx - 30) + ',' + (cy + 2) + ' ' + (cx - 22) + ',' + (cy + 4) + ' Z" fill="#F28A94"/></g>' +
      '<g class="rig-ear-r"><path d="M' + (cx + 19) + ',' + (cy - 6) + ' C' + (cx + 34) + ',' + (cy - 14) + ' ' + (cx + 36) + ',' + (cy + 4) + ' ' + (cx + 21) + ',' + (cy + 7) + ' Z" fill="#FFB8B8" ' + INK + '/><path d="M' + (cx + 22) + ',' + (cy - 2) + ' C' + (cx + 29) + ',' + (cy - 6) + ' ' + (cx + 30) + ',' + (cy + 2) + ' ' + (cx + 22) + ',' + (cy + 4) + ' Z" fill="#F28A94"/></g>' +
      mochiHead(cx, cy, '#FFC4C4', '#F29A9E', 1.06, 0.98) +
      /* Black scholar cap with golden jewel */
      '<path d="M' + (cx - 17) + ',' + (cy - 13) + ' C' + (cx - 16) + ',' + (cy - 27) + ' ' + (cx + 16) + ',' + (cy - 27) + ' ' + (cx + 17) + ',' + (cy - 13) + ' Q' + cx + ',' + (cy - 16) + ' ' + (cx - 17) + ',' + (cy - 13) + ' Z" fill="#2A313D" ' + INK + '/>' +
      '<circle cx="' + cx + '" cy="' + (cy - 19) + '" r="4.5" fill="#F8CA3E" ' + INK2 + '/>' +
      cuteEyes(cx - 10, cx + 10, cy - 2, delay, false) +
      /* Big upturned pink pig snout */
      '<ellipse cx="' + cx + '" cy="' + (cy + 5.5) + '" rx="9" ry="6" fill="#FFA3A8" ' + INK2 + '/>' +
      '<ellipse cx="' + (cx - 3.2) + '" cy="' + (cy + 5.2) + '" rx="1.6" ry="2.2" fill="#59282B"/>' +
      '<ellipse cx="' + (cx + 3.2) + '" cy="' + (cy + 5.2) + '" rx="1.6" ry="2.2" fill="#59282B"/>' +
      /* Big happy smile */
      '<path d="M' + (cx - 6) + ',' + (cy + 13) + ' Q' + cx + ',' + (cy + 18) + ' ' + (cx + 6) + ',' + (cy + 13) + '" fill="#D95D66" stroke="#2B1810" stroke-width="2" stroke-linecap="round"/>' +
      '</g>';
  }

  function buildBajieStand() {
    return svg(112, 120,
      '<ellipse class="rig-shadow" cx="48" cy="113" rx="28" ry="5.5" fill="#10291D"/>' +
      '<rect x="31" y="90" width="13" height="15" rx="6" fill="#232933" ' + INK + '/><ellipse cx="36" cy="107" rx="8.5" ry="5" fill="#1C2026" ' + INK + '/>' +
      '<rect x="52" y="90" width="13" height="15" rx="6" fill="#232933" ' + INK + '/><ellipse cx="59" cy="107" rx="8.5" ry="5" fill="#1C2026" ' + INK + '/>' +
      '<g class="rig-idle-body">' +
        /* Plump round body & open dark navy robe */
        '<ellipse cx="48" cy="78" rx="24" ry="20" fill="#2F3947" ' + INK + '/>' +
        '<ellipse cx="48" cy="79" rx="14.5" ry="15" fill="#FFC4C4" ' + INK2 + '/>' +
        '<path d="M45,83 Q48,86 51,83" fill="none" stroke="#D98287" stroke-width="2" stroke-linecap="round"/>' +
        '<path d="M27,84 Q48,92 69,84" fill="none" stroke="#9C6635" stroke-width="5" stroke-linecap="round"/>' +
        '<circle cx="48" cy="88" r="4" fill="#C48745" ' + INK2 + '/>' +
        /* Left plump arm */
        '<path d="M26,70 Q18,78 24,86" fill="none" stroke="#2B1810" stroke-width="11" stroke-linecap="round"/>' +
        '<path d="M26,70 Q18,78 24,86" fill="none" stroke="#2F3947" stroke-width="6.5" stroke-linecap="round"/>' +
        '<circle cx="25" cy="86" r="5" fill="#FFC4C4" ' + INK2 + '/>' +
        bajieHead(48, 42, -0.7) +
        /* Right arm holding silver Nine-Tooth Rake */
        '<g class="rig-idle-arm">' +
          '<rect x="86" y="24" width="5.5" height="86" rx="2.7" fill="#8C582B" ' + INK2 + '/>' +
          '<path d="M74,26 C74,17 104,17 104,26 L101,34 L97,27 L93,34 L89,27 L85,34 L81,27 L77,34 Z" fill="#DCE5EC" ' + INK2 + '/>' +
          '<path d="M68,70 Q77,74 86,70" fill="none" stroke="#2B1810" stroke-width="10" stroke-linecap="round"/>' +
          '<path d="M68,70 Q77,74 86,70" fill="none" stroke="#2F3947" stroke-width="6" stroke-linecap="round"/>' +
          '<circle cx="87" cy="70" r="5.5" fill="#FFC4C4" ' + INK2 + '/>' +
        '</g>' +
      '</g>'
    );
  }

  function buildBajieWalk() {
    return svg(140, 124,
      '<ellipse class="rig-walk-shd" cx="62" cy="116" rx="30" ry="6" fill="#10291D"/>' +
      '<g class="rig-leg-b"><rect x="65" y="90" width="13" height="16" rx="6" fill="#1E242E" ' + INK + '/><ellipse cx="70" cy="108" rx="8.5" ry="5" fill="#181C24" ' + INK + '/></g>' +
      '<g class="rig-leg-a"><rect x="46" y="90" width="13" height="16" rx="6" fill="#2A3240" ' + INK + '/><ellipse cx="50" cy="108" rx="8.5" ry="5" fill="#181C24" ' + INK + '/></g>' +
      '<g class="rig-walk-body">' +
        '<g class="rig-arm-b"><path d="M78,72 Q90,79 88,88" fill="none" stroke="#2B1810" stroke-width="11" stroke-linecap="round"/><path d="M78,72 Q90,79 88,88" fill="none" stroke="#2A3240" stroke-width="6.5" stroke-linecap="round"/><circle cx="88" cy="89" r="5" fill="#FFC4C4" ' + INK2 + '/></g>' +
        '<ellipse cx="62" cy="79" rx="24" ry="20" fill="#2F3947" ' + INK + '/>' +
        '<ellipse cx="59" cy="80" rx="14" ry="14.5" fill="#FFC4C4" ' + INK2 + '/>' +
        '<path d="M40,86 Q62,93 84,86" fill="none" stroke="#9C6635" stroke-width="5" stroke-linecap="round"/>' +
        bajieHead(60, 42, -2.0) +
        /* Diagonal Nine-Tooth Rake over shoulder */
        '<g class="rig-arm-a" style="transform-origin:48% 55%">' +
          '<g transform="translate(74,56) rotate(-22)">' +
            '<rect x="-52" y="-3" width="102" height="6" rx="3" fill="#8C582B" ' + INK2 + '/>' +
            '<path d="M40,-15 C54,-16 62,-8 60,12 L52,14 L54,5 L47,12 L49,2 L42,10 L44,-1 L37,7 L40,-5 Z" fill="#DCE5EC" ' + INK2 + '/>' +
          '</g>' +
          '<path d="M48,70 Q42,67 43,62" fill="none" stroke="#2B1810" stroke-width="10" stroke-linecap="round"/>' +
          '<path d="M48,70 Q42,67 43,62" fill="none" stroke="#2F3947" stroke-width="6" stroke-linecap="round"/>' +
          '<circle cx="43" cy="62" r="5.5" fill="#FFC4C4" ' + INK2 + '/>' +
        '</g>' +
      '</g>'
    );
  }

  /* =========================================================================
     4. SA TĂNG (Standing & Walking)
     ========================================================================= */
  function satangHead(cx, cy, delay) {
    return '<g class="rig-head">' +
      '<circle cx="' + (cx - 20) + '" cy="' + (cy + 2) + '" r="5" fill="#F2C29B" ' + INK2 + '/>' +
      '<circle cx="' + (cx + 20) + '" cy="' + (cy + 2) + '" r="5" fill="#F2C29B" ' + INK2 + '/>' +
      /* Fluffy dark side hair */
      '<path d="M' + (cx - 22) + ',' + (cy - 8) + ' C' + (cx - 25) + ',' + (cy + 6) + ' ' + (cx - 22) + ',' + (cy + 16) + ' ' + (cx - 14) + ',' + (cy + 18) + ' L' + (cx + 14) + ',' + (cy + 18) + ' C' + (cx + 22) + ',' + (cy + 16) + ' ' + (cx + 25) + ',' + (cy + 6) + ' ' + (cx + 22) + ',' + (cy - 8) + ' Z" fill="#3B2B26" ' + INK + '/>' +
      mochiHead(cx, cy, '#F4C59E', '#DE9F73', 0.96, 0.96) +
      /* Golden wavy headband */
      '<path d="M' + (cx - 19) + ',' + (cy - 10) + ' Q' + (cx - 9) + ',' + (cy - 16) + ' ' + cx + ',' + (cy - 12) + ' Q' + (cx + 9) + ',' + (cy - 16) + ' ' + (cx + 19) + ',' + (cy - 10) + ' L' + (cx + 18) + ',' + (cy - 6) + ' Q' + cx + ',' + (cy - 10) + ' ' + (cx - 18) + ',' + (cy - 6) + ' Z" fill="#F8CA3E" ' + INK2 + '/>' +
      /* Cute thick eyebrows */
      '<path d="M' + (cx - 12) + ',' + (cy - 4) + ' L' + (cx - 4) + ',' + (cy - 2.5) + ' M' + (cx + 12) + ',' + (cy - 4) + ' L' + (cx + 4) + ',' + (cy - 2.5) + '" stroke="#3B2B26" stroke-width="3" stroke-linecap="round"/>' +
      cuteEyes(cx - 7.5, cx + 7.5, cy + 2, delay, false) +
      /* Plushy cute dark full beard */
      '<path d="M' + (cx - 19) + ',' + (cy + 5) + ' C' + (cx - 20) + ',' + (cy + 20) + ' ' + (cx - 8) + ',' + (cy + 25) + ' ' + cx + ',' + (cy + 24) + ' C' + (cx + 8) + ',' + (cy + 25) + ' ' + (cx + 20) + ',' + (cy + 20) + ' ' + (cx + 19) + ',' + (cy + 5) + ' C' + (cx + 13) + ',' + (cy + 13) + ' ' + (cx + 6) + ',' + (cy + 10) + ' ' + cx + ',' + (cy + 11) + ' C' + (cx - 6) + ',' + (cy + 10) + ' ' + (cx - 13) + ',' + (cy + 13) + ' ' + (cx - 19) + ',' + (cy + 5) + ' Z" fill="#3B2B26" ' + INK + '/>' +
      '<path d="M' + (cx - 4) + ',' + (cy + 14) + ' Q' + cx + ',' + (cy + 16.5) + ' ' + (cx + 4) + ',' + (cy + 14) + '" fill="none" stroke="#FFE0C2" stroke-width="2" stroke-linecap="round"/>' +
      '</g>';
  }

  function prayerBeads(cx, cy) {
    var pts = [[-13,0],[-9,5],[-3,8],[3,8],[9,5],[13,0]];
    return pts.map(function (p) {
      return '<circle cx="' + (cx + p[0]) + '" cy="' + (cy + p[1]) + '" r="4.2" fill="#9E5B28" ' + INK2 + '/>';
    }).join('');
  }

  function buildSatangStand() {
    return svg(102, 120,
      '<ellipse class="rig-shadow" cx="46" cy="113" rx="25" ry="5.5" fill="#10291D"/>' +
      '<rect x="32" y="90" width="12" height="15" rx="5" fill="#2A404B" ' + INK + '/><ellipse cx="37" cy="107" rx="8" ry="5" fill="#24272E" ' + INK + '/>' +
      '<rect x="50" y="90" width="12" height="15" rx="5" fill="#2A404B" ' + INK + '/><ellipse cx="56" cy="107" rx="8" ry="5" fill="#24272E" ' + INK + '/>' +
      '<g class="rig-idle-body">' +
        '<path d="M29,63 C29,59 63,59 63,63 L67,90 C67,94 25,94 25,90 Z" fill="#467E8F" ' + INK + '/>' +
        '<rect x="28" y="79" width="36" height="6" rx="3" fill="#B57E42" ' + INK2 + '/>' +
        '<path d="M28,67 Q20,76 26,84" fill="none" stroke="#2B1810" stroke-width="10" stroke-linecap="round"/>' +
        '<path d="M28,67 Q20,76 26,84" fill="none" stroke="#467E8F" stroke-width="6" stroke-linecap="round"/>' +
        '<circle cx="27" cy="85" r="4.8" fill="#F4C59E" ' + INK2 + '/>' +
        prayerBeads(46, 65) +
        satangHead(46, 40, -1.5) +
        /* Right arm holding Crescent Monk Spade */
        '<g class="rig-idle-arm">' +
          '<rect x="79" y="20" width="5.5" height="90" rx="2.7" fill="#7D4C25" ' + INK2 + '/>' +
          '<path d="M70,14 C75,26 89,26 94,14 C94,28 70,28 70,14 Z" fill="#DCE5EC" ' + INK2 + '/>' +
          '<path d="M75,104 L88,104 L81.5,113 Z" fill="#DCE5EC" ' + INK2 + '/>' +
          '<path d="M62,69 Q71,73 79,70" fill="none" stroke="#2B1810" stroke-width="10" stroke-linecap="round"/>' +
          '<path d="M62,69 Q71,73 79,70" fill="none" stroke="#467E8F" stroke-width="6" stroke-linecap="round"/>' +
          '<circle cx="80" cy="70" r="5" fill="#F4C59E" ' + INK2 + '/>' +
        '</g>' +
      '</g>'
    );
  }

  function buildSatangWalk() {
    return svg(146, 124,
      '<ellipse class="rig-walk-shd" cx="68" cy="116" rx="28" ry="6" fill="#10291D"/>' +
      '<g class="rig-leg-b"><rect x="70" y="90" width="12" height="16" rx="5" fill="#233742" ' + INK + '/><ellipse cx="75" cy="108" rx="8" ry="5" fill="#20242C" ' + INK + '/></g>' +
      '<g class="rig-leg-a"><rect x="52" y="90" width="12" height="16" rx="5" fill="#2E4A57" ' + INK + '/><ellipse cx="56" cy="108" rx="8" ry="5" fill="#20242C" ' + INK + '/></g>' +
      '<g class="rig-walk-body">' +
        '<g class="rig-arm-b"><path d="M80,70 Q91,78 90,88" fill="none" stroke="#2B1810" stroke-width="10" stroke-linecap="round"/><path d="M80,70 Q91,78 90,88" fill="none" stroke="#366473" stroke-width="6" stroke-linecap="round"/><circle cx="90" cy="89" r="4.8" fill="#F4C59E" ' + INK2 + '/></g>' +
        '<path d="M50,64 C50,60 84,60 84,64 L88,91 C88,95 46,95 46,91 Z" fill="#467E8F" ' + INK + '/>' +
        '<rect x="49" y="80" width="36" height="6" rx="3" fill="#B57E42" ' + INK2 + '/>' +
        prayerBeads(66, 66) +
        satangHead(66, 40, -2.7) +
        /* Spade + swinging round luggage pouch on back */
        '<g class="rig-arm-a" style="transform-origin:48% 55%">' +
          '<g transform="translate(68,58) rotate(-22)">' +
            '<rect x="-56" y="-3" width="114" height="6" rx="3" fill="#7D4C25" ' + INK2 + '/>' +
            '<path d="M-64,-12 C-54,-4 -54,4 -64,12 C-52,10 -50,-10 -64,-12 Z" fill="#DCE5EC" ' + INK2 + '/>' +
            '<path d="M52,-10 L66,0 L52,10 Z" fill="#DCE5EC" ' + INK2 + '/>' +
          '</g>' +
          '<g class="rig-sway" style="--ox:50%;--oy:10%;animation-duration:.7s">' +
            '<circle cx="102" cy="67" r="14" fill="#DFB676" ' + INK + '/>' +
            '<path d="M96,54 L108,54 L102,46 Z" fill="#C99B57" ' + INK2 + '/>' +
            '<path d="M93,56 Q102,62 111,56" fill="none" stroke="#7D4C25" stroke-width="2.2"/>' +
          '</g>' +
          '<path d="M53,68 Q45,67 45,61" fill="none" stroke="#2B1810" stroke-width="10" stroke-linecap="round"/>' +
          '<path d="M53,68 Q45,67 45,61" fill="none" stroke="#467E8F" stroke-width="6" stroke-linecap="round"/>' +
          '<circle cx="45" cy="61" r="5" fill="#F4C59E" ' + INK2 + '/>' +
        '</g>' +
      '</g>'
    );
  }

  /* =========================================================================
     5. 4 CHƯ VỊ CỐ VẤN NGỰ MÂY VÀNG (Bồ Đề, Quan Âm, Thái Thượng, Nguyên Thủy)
     ========================================================================= */
  function buildBoDe() {
    return svg(96, 118,
      goldenCloud(48, 102, 1) +
      '<g class="rig-idle-body">' +
        /* Royal indigo-violet Taoist robe */
        '<path d="M28,60 L68,60 L74,98 C62,102 34,102 22,98 Z" fill="#5D4794" ' + INK + '/>' +
        '<path d="M38,60 L48,76 L58,60" fill="#EFE8FA" ' + INK2 + '/>' +
        '<path d="M36,62 L48,79 L60,62" fill="none" stroke="#F8CA3E" stroke-width="2.5"/>' +
        '<rect x="30" y="76" width="36" height="5" rx="2.5" fill="#F8CA3E" ' + INK2 + '/>' +
        /* Head + white topknot & hairpin + long flowing white beard */
        '<g class="rig-head">' +
          '<circle cx="48" cy="14" r="8" fill="#FFFFFF" ' + INK2 + '/>' +
          '<line x1="36" y1="14" x2="60" y2="14" stroke="#F8CA3E" stroke-width="3" stroke-linecap="round"/>' +
          mochiHead(48, 36, '#FFE2C6', '#F4C29B', 0.94, 0.94) +
          '<path d="M29,28 C31,15 65,15 67,28 C60,21 36,21 29,28 Z" fill="#FFFFFF" ' + INK2 + '/>' +
          /* Fluffy white wise eyebrows */
          '<path d="M36,31 Q41,28 45,32 M60,31 Q55,28 51,32" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>' +
          cuteEyes(41, 55, 37, -0.5, true) +
          /* Swaying long snow-white beard */
          '<g class="rig-sway" style="--ox:50%;--oy:10%;animation-duration:2.2s">' +
            '<path d="M36,44 C36,60 44,70 48,72 C52,70 60,60 60,44 C54,48 42,48 36,44 Z" fill="#FFFFFF" ' + INK2 + '/>' +
          '</g>' +
        '</g>' +
        /* Waving horsehair whisk */
        '<g class="rig-idle-arm">' +
          '<line x1="29" y1="73" x2="18" y2="54" stroke="#8C582B" stroke-width="3.5" stroke-linecap="round"/>' +
          '<path d="M18,54 C8,48 6,62 11,75 C16,66 20,62 21,56 Z" fill="#FFFFFF" ' + INK2 + '/>' +
          '<circle cx="29" cy="73" r="4.5" fill="#FFE2C6" ' + INK2 + '/>' +
        '</g>' +
        '<circle cx="62" cy="75" r="4.5" fill="#FFE2C6" ' + INK2 + '/>' +
      '</g>'
    );
  }

  function buildQuanAm() {
    return svg(102, 124,
      goldenCloud(51, 108, 1.04) +
      /* Pink blooming lotus pedestal */
      '<g class="rig-cloud">' +
        '<path d="M24,99 C28,89 38,91 42,98 C45,88 57,88 60,98 C64,91 74,89 78,99 C68,105 34,105 24,99 Z" fill="#FF9EB5" ' + INK2 + '/>' +
        '<path d="M32,100 C38,93 45,94 51,99 C57,94 64,93 70,100 Z" fill="#FFC7D6"/>' +
      '</g>' +
      '<g class="rig-idle-body">' +
        /* Glowing golden halo behind head */
        '<circle class="rig-orb" cx="51" cy="36" r="24" fill="#FFE57F" opacity=".55"/>' +
        '<circle class="rig-orb" cx="51" cy="36" r="21" fill="none" stroke="#F8CA3E" stroke-width="2.5"/>' +
        /* Pure white flowing robe */
        '<path d="M30,58 L72,58 L78,96 C66,100 36,100 24,96 Z" fill="#FFFDF8" ' + INK + '/>' +
        '<path d="M34,62 Q51,74 68,62" fill="none" stroke="#F8CA3E" stroke-width="2.4"/>' +
        '<path d="M40,74 Q51,86 62,74" fill="none" stroke="#E6B325" stroke-width="2" opacity=".8"/>' +
        /* Head with serene white veil & gold crown ornament */
        '<g class="rig-head">' +
          '<path d="M27,48 C25,18 37,10 51,10 C65,10 77,18 75,48 C70,56 32,56 27,48 Z" fill="#FFFDF8" ' + INK + '/>' +
          mochiHead(51, 38, '#FFE4CA', '#F5C4A0', 0.9, 0.9) +
          '<path d="M34,29 C38,18 64,18 68,29 C60,24 42,24 34,29 Z" fill="#2B1E1A"/>' +
          '<path d="M44,19 L51,12 L58,19 Z" fill="#F8CA3E" ' + INK2 + '/>' +
          '<circle cx="51" cy="31" r="1.7" fill="#E03B2F"/>' +
          cuteEyes(44.5, 57.5, 39, -1.6, false) +
          '<path d="M48,46 Q51,48.5 54,46" fill="none" stroke="#2B1810" stroke-width="1.8" stroke-linecap="round"/>' +
        '</g>' +
        /* Porcelain vase & swaying green willow sprig */
        '<g class="rig-sway" style="--ox:60%;--oy:80%;animation-duration:1.8s">' +
          '<path d="M33,74 C24,62 20,50 22,42" fill="none" stroke="#3FA35D" stroke-width="2.4" stroke-linecap="round"/>' +
          '<ellipse cx="20" cy="48" rx="4" ry="2" transform="rotate(-35 20 48)" fill="#5AC478"/>' +
          '<ellipse cx="27" cy="54" rx="4" ry="2" transform="rotate(25 27 54)" fill="#5AC478"/>' +
          '<ellipse cx="22" cy="60" rx="4" ry="2" transform="rotate(-30 22 60)" fill="#5AC478"/>' +
        '</g>' +
        '<ellipse cx="51" cy="76" rx="6" ry="8" fill="#E8F6FA" ' + INK2 + '/>' +
        '<circle cx="44" cy="77" r="4.2" fill="#FFE4CA" ' + INK2 + '/><circle cx="58" cy="77" r="4.2" fill="#FFE4CA" ' + INK2 + '/>' +
      '</g>'
    );
  }

  function buildThaiThuong() {
    return svg(96, 118,
      goldenCloud(48, 102, 1) +
      '<g class="rig-idle-body">' +
        /* Sky-blue & white Taiji Taoist robe */
        '<path d="M27,60 L69,60 L75,98 C62,102 34,102 21,98 Z" fill="#5998CC" ' + INK + '/>' +
        '<path d="M39,60 L57,60 L60,99 L36,99 Z" fill="#F5FAFF" ' + INK2 + '/>' +
        '<circle cx="48" cy="82" r="6" fill="#2B1810"/><path d="M48,76 A6,6 0 0 1 48,88 A3,3 0 0 1 48,82 A3,3 0 0 0 48,76 Z" fill="#FFFFFF"/>' +
        '<g class="rig-head">' +
          '<path d="M40,18 L43,9 L53,9 L56,18 Z" fill="#F8CA3E" ' + INK2 + '/>' +
          mochiHead(48, 36, '#FFE2C6', '#F4C29B', 0.94, 0.94) +
          '<path d="M29,28 C31,15 65,15 67,28 C60,21 36,21 29,28 Z" fill="#FFFFFF" ' + INK2 + '/>' +
          '<path d="M36,31 Q41,28 45,32 M60,31 Q55,28 51,32" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>' +
          cuteEyes(41, 55, 37, -2.3, true) +
          '<g class="rig-sway" style="--ox:50%;--oy:10%;animation-duration:2.4s">' +
            '<path d="M36,44 C36,62 44,72 48,75 C52,72 60,62 60,44 C54,48 42,48 36,44 Z" fill="#FFFFFF" ' + INK2 + '/>' +
          '</g>' +
        '</g>' +
        /* Whisk on left */
        '<g class="rig-idle-arm">' +
          '<line x1="29" y1="74" x2="18" y2="56" stroke="#8C582B" stroke-width="3.2" stroke-linecap="round"/>' +
          '<path d="M18,56 C9,50 7,62 12,74 C16,66 20,62 21,58 Z" fill="#FFFFFF" ' + INK2 + '/>' +
          '<circle cx="29" cy="74" r="4.5" fill="#FFE2C6" ' + INK2 + '/>' +
        '</g>' +
        /* Floating golden alchemy gourd on right */
        '<g class="rig-orb">' +
          '<circle cx="74" cy="60" r="5" fill="#F8CA3E" ' + INK2 + '/>' +
          '<circle cx="74" cy="69" r="7.5" fill="#F8CA3E" ' + INK2 + '/>' +
          '<line x1="69" y1="64" x2="79" y2="64" stroke="#E03B2F" stroke-width="2.4" stroke-linecap="round"/>' +
        '</g>' +
        '<circle cx="67" cy="75" r="4.5" fill="#FFE2C6" ' + INK2 + '/>' +
      '</g>'
    );
  }

  function buildNguyenThuy() {
    return svg(96, 118,
      goldenCloud(48, 102, 1) +
      '<g class="rig-idle-body">' +
        /* Deep emerald-jade & gold imperial Taoist robe */
        '<path d="M27,60 L69,60 L75,98 C62,102 34,102 21,98 Z" fill="#23734E" ' + INK + '/>' +
        '<path d="M35,60 L48,76 L61,60" fill="#F8CA3E" ' + INK2 + '/>' +
        '<path d="M28,77 Q48,83 68,77" fill="none" stroke="#D93B2E" stroke-width="4.5" stroke-linecap="round"/>' +
        '<path d="M32,62 V96 M64,62 V96" stroke="#F8CA3E" stroke-width="2.4" opacity=".85"/>' +
        '<g class="rig-head">' +
          /* Majestic golden celestial crown */
          '<path d="M33,22 L38,8 L45,14 L48,5 L51,14 L58,8 L63,22 Z" fill="#F8CA3E" ' + INK + '/>' +
          '<circle cx="48" cy="14" r="3" fill="#E03B2F"/>' +
          mochiHead(48, 36, '#FFE0C2', '#EBB890', 0.94, 0.94) +
          '<path d="M30,27 C33,18 63,18 66,27 C58,23 38,23 30,27 Z" fill="#2B1C16"/>' +
          cuteEyes(41, 55, 36, -0.9, false) +
          /* Dignified dark beard */
          '<path d="M38,44 C39,57 45,64 48,65 C51,64 57,57 58,44 C53,48 43,48 38,44 Z" fill="#2B1C16" ' + INK2 + '/>' +
        '</g>' +
        /* Levitating glowing Hỗn Nguyên Châu orb between hands */
        '<g class="rig-orb">' +
          '<circle cx="48" cy="70" r="10.5" fill="#FFE680" opacity=".45"/>' +
          '<circle cx="48" cy="70" r="6.8" fill="#F8CA3E" ' + INK2 + '/>' +
          '<circle cx="46" cy="68" r="2.2" fill="#FFFFFF"/>' +
        '</g>' +
        '<circle cx="38" cy="77" r="4.5" fill="#FFE0C2" ' + INK2 + '/>' +
        '<circle cx="58" cy="77" r="4.5" fill="#FFE0C2" ' + INK2 + '/>' +
      '</g>'
    );
  }

  /* =========================================================================
     6. CHUYÊN GIA CHÍNH SÁCH (Slide 12 — typing rapidly on laptop!)
     ========================================================================= */
  function buildChuyenGia() {
    return svg(170, 124,
      '<ellipse cx="86" cy="118" rx="68" ry="6" fill="#061C12" opacity=".45"/>' +
      /* Office chair back */
      '<rect x="34" y="42" width="28" height="44" rx="10" fill="#37474F" ' + INK + '/>' +
      /* Specialist body */
      '<g class="rig-idle-body">' +
        '<path d="M44,58 C44,53 74,53 74,58 L78,86 H40 Z" fill="#FFFFFF" ' + INK + '/>' +
        '<path d="M47,58 L59,70 L71,58 L74,86 H44 Z" fill="#2E4B3E" ' + INK2 + '/>' +
        /* Cute head with dark hair & round glasses */
        '<g class="rig-head">' +
          '<path d="M39,28 C37,10 78,8 80,26 C81,34 77,38 74,36 C68,24 46,24 39,28 Z" fill="#2B1C16" ' + INK + '/>' +
          mochiHead(59, 36, '#FFE2C6', '#F4C29B', 0.92, 0.88) +
          '<path d="M41,25 C46,16 74,16 77,28 C68,22 50,22 41,25 Z" fill="#2B1C16" ' + INK2 + '/>' +
          cuteEyes(53, 66, 36, -1.1, false) +
          /* Cute round glasses */
          '<circle cx="53" cy="36" r="6" fill="none" stroke="#2B1810" stroke-width="2"/>' +
          '<circle cx="66" cy="36" r="6" fill="none" stroke="#2B1810" stroke-width="2"/>' +
          '<line x1="59" y1="36" x2="60" y2="36" stroke="#2B1810" stroke-width="2"/>' +
          '<path d="M56,44 Q60,47 64,44" fill="none" stroke="#2B1810" stroke-width="1.9" stroke-linecap="round"/>' +
        '</g>' +
      '</g>' +
      /* Warm wooden desk */
      '<rect x="26" y="84" width="118" height="10" rx="4" fill="#C98A4B" ' + INK + '/>' +
      '<rect x="34" y="94" width="9" height="24" rx="3" fill="#9E6530" ' + INK2 + '/>' +
      '<rect x="127" y="94" width="9" height="24" rx="3" fill="#9E6530" ' + INK2 + '/>' +
      /* Sleek silver laptop facing specialist */
      '<rect x="78" y="80" width="44" height="5" rx="2.5" fill="#B0BEC5" ' + INK2 + '/>' +
      '<path d="M116,80 L132,52 C133,50 131,48 129,48 L96,48 C94,48 92,50 91,52 L110,80 Z" fill="#CFD8DC" ' + INK + '/>' +
      '<circle cx="112" cy="64" r="4.5" fill="#2E7D57"/>' +
      /* Cute chibi hands actively typing! */
      '<g class="rig-type-a"><circle cx="84" cy="79" r="5" fill="#FFE2C6" ' + INK2 + '/></g>' +
      '<g class="rig-type-b"><circle cx="96" cy="79" r="5" fill="#FFE2C6" ' + INK2 + '/></g>'
    );
  }

  /* Register all 15 character rigs with exact bounding boxes */
  var nkStand = buildWukongStand();
  PX.def('ngokhong-di',    { wPx: 100, hPx: 96,  svg: buildWukongWalk() });
  PX.def('tang-di',        { wPx: 126, hPx: 136, svg: buildTangHorse(true, false) });
  PX.def('batgioi-di',     { wPx: 116, hPx: 102, svg: buildBajieWalk() });
  PX.def('satang-di',      { wPx: 120, hPx: 102, svg: buildSatangWalk() });

  PX.def('ngokhong-dung',  { wPx: 76,  hPx: 92,  svg: nkStand });
  PX.def('tang-dung',      { wPx: 116, hPx: 130, svg: buildTangHorse(false, true) });
  PX.def('batgioi-dung',   { wPx: 88,  hPx: 94,  svg: buildBajieStand() });
  PX.def('satang-dung',    { wPx: 78,  hPx: 92,  svg: buildSatangStand() });

  PX.def('tang-chibi',     { wPx: 82,  hPx: 126, svg: buildTangChibi() });
  PX.def('ngokhong-chibi', { wPx: 86,  hPx: 108, svg: nkStand });

  PX.def('chuyengia-ban',  { wPx: 170, hPx: 124, svg: buildChuyenGia() });
  PX.def('chuyengia-dau',  { wPx: 1,   hPx: 1,   svg: '' });

  var tt = buildThaiThuong(), nt = buildNguyenThuy();
  PX.def('bo-de',          { wPx: 68,  hPx: 84,  svg: buildBoDe() });
  PX.def('quan-am',        { wPx: 74,  hPx: 90,  svg: buildQuanAm() });
  PX.def('thai-thuong',    { wPx: 68,  hPx: 84,  svg: tt });
  PX.def('nguyen-thuy',    { wPx: 68,  hPx: 84,  svg: nt });
  PX.def('thai-bach',      { wPx: 68,  hPx: 84,  svg: tt });
  PX.def('thien-than',     { wPx: 68,  hPx: 84,  svg: nt });
})();
