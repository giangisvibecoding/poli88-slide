/* Nhân vật hoạt hình 2D concept "Tiểu Yêu Quái Núi Lãng Lãng" (《浪浪山小妖怪》) có khớp chuyển động kiểu game 2D:
   5 thầy trò núi Lãng Lãng: Khỉ Đột Tinh (vai Ngộ Không), Cóc Tinh (vai Đường Tăng), Lão Bạch Mã Lãng Lãng,
   Tiểu Trư Yêu (vai Bát Giới), Hoàng Thử Lang Tinh (vai Sa Tăng) — cùng 4 Chư vị Tiên Phật Cố vấn trên mây vàng. */
(function () {
  var INK = 'stroke="#241712" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"';
  var INK2 = 'stroke="#241712" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';

  function svg(w, h, inner) {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" width="100%" height="100%" overflow="visible">' + inner + '</svg>';
  }

  function mochiHead(cx, cy, fill, shade, sx, sy) {
    sx = sx || 1; sy = sy || 1;
    return '<g transform="translate(' + cx + ',' + cy + ') scale(' + sx + ',' + sy + ')">' +
      '<path d="M-20,-6 C-20,-22 20,-22 20,-6 C22,3 24,11 16,17 C9,21 -9,21 -16,17 C-24,11 -22,3 -20,-6 Z" fill="' + fill + '" ' + INK + '/>' +
      (shade ? '<path d="M-19,5 C-19,15 -9,19 0,19 C9,19 19,15 19,5 C15,13 7,15 0,15 C-7,15 -15,13 -19,5 Z" fill="' + shade + '" opacity=".55"/>' : '') +
      '</g>';
  }

  function cuteEyes(lx, rx, y, delay, happy) {
    var d = delay ? ' style="animation-delay:' + delay + 's"' : '';
    var blush = '<ellipse cx="' + (lx - 5) + '" cy="' + (y + 5.5) + '" rx="4.4" ry="2.5" fill="#FF8FA3" opacity=".58"/>' +
                '<ellipse cx="' + (rx + 5) + '" cy="' + (y + 5.5) + '" rx="4.4" ry="2.5" fill="#FF8FA3" opacity=".58"/>';
    if (happy) {
      return blush + '<g class="rig-blink"' + d + '>' +
        '<path d="M' + (lx - 4) + ' ' + (y + 1) + ' Q' + lx + ' ' + (y - 4.5) + ' ' + (lx + 4) + ' ' + (y + 1) + '" fill="none" stroke="#241712" stroke-width="2.8" stroke-linecap="round"/>' +
        '<path d="M' + (rx - 4) + ' ' + (y + 1) + ' Q' + rx + ' ' + (y - 4.5) + ' ' + (rx + 4) + ' ' + (y + 1) + '" fill="none" stroke="#241712" stroke-width="2.8" stroke-linecap="round"/>' +
        '</g>';
    }
    return blush + '<g class="rig-blink"' + d + '>' +
      '<ellipse cx="' + lx + '" cy="' + y + '" rx="3.4" ry="4.2" fill="#241712"/>' +
      '<circle cx="' + (lx - 1.1) + '" cy="' + (y - 1.4) + '" r="1.4" fill="#FFFFFF"/>' +
      '<circle cx="' + (lx + 1.1) + '" cy="' + (y + 1.4) + '" r="0.65" fill="#FFFFFF"/>' +
      '<ellipse cx="' + rx + '" cy="' + y + '" rx="3.4" ry="4.2" fill="#241712"/>' +
      '<circle cx="' + (rx - 1.1) + '" cy="' + (y - 1.4) + '" r="1.4" fill="#FFFFFF"/>' +
      '<circle cx="' + (rx + 1.1) + '" cy="' + (y + 1.4) + '" r="0.65" fill="#FFFFFF"/>' +
      '</g>';
  }

  function goldenCloud(cx, cy, s) {
    s = s || 1;
    return '<g transform="translate(' + cx + ',' + cy + ') scale(' + s + ')"><g class="rig-cloud">' +
      '<path d="M-36,4 C-40,-4 -30,-11 -21,-8 C-17,-16 -3,-18 4,-11 C13,-16 26,-12 27,-4 C36,-5 41,2 35,9 C29,15 16,14 9,12 C2,16 -10,16 -17,12 C-27,15 -38,11 -36,4 Z" fill="#FFE68C" ' + INK + '/>' +
      '<path d="M-31,6 C-26,11 -16,11 -9,9 C-2,13 9,12 16,9 C23,11 31,9 33,4 C28,8 21,8 15,6 C8,9 -2,9 -9,6 C-16,8 -25,8 -31,6 Z" fill="#E6B325" opacity=".75"/>' +
      '<path d="M-20,0 C-16,-4 -10,-3 -10,1 C-10,4 -15,5 -16,2 M10,-1 C14,-5 20,-3 19,1 C18,4 14,4 13,2" fill="none" stroke="#C98A1C" stroke-width="1.8" stroke-linecap="round"/>' +
      '</g></g>';
  }

  /* =========================================================================
     1. TINH TINH QUÁI (Khỉ Đột Tinh đóng giả Tôn Ngộ Không — hướng nội, hiền khô, khỏe!)
     ========================================================================= */
  function gorillaHead(cx, cy, delay) {
    return '<g class="rig-head">' +
      /* 2 cọng lông gà rừng cắm lệch trên vòng kim cô tự chế */
      '<g class="rig-sway" style="--ox:20%;--oy:85%;animation-duration:1.15s">' +
        '<path d="M' + (cx - 4) + ',' + (cy - 22) + ' C' + (cx - 17) + ',' + (cy - 36) + ' ' + (cx - 32) + ',' + (cy - 32) + ' ' + (cx - 34) + ',' + (cy - 20) + ' C' + (cx - 26) + ',' + (cy - 25) + ' ' + (cx - 14) + ',' + (cy - 25) + ' ' + (cx - 4) + ',' + (cy - 19) + ' Z" fill="#E8A938" ' + INK2 + '/>' +
        '<path d="M' + (cx + 2) + ',' + (cy - 22) + ' C' + (cx - 5) + ',' + (cy - 38) + ' ' + (cx - 21) + ',' + (cy - 41) + ' ' + (cx - 28) + ',' + (cy - 31) + ' C' + (cx - 19) + ',' + (cy - 34) + ' ' + (cx - 7) + ',' + (cy - 30) + ' ' + (cx + 2) + ',' + (cy - 19) + ' Z" fill="#D44A38" ' + INK2 + '/>' +
      '</g>' +
      /* Tai khỉ đột tròn */
      '<circle cx="' + (cx - 23) + '" cy="' + (cy + 2) + '" r="5.8" fill="#423E3E" ' + INK + '/><circle cx="' + (cx - 23) + '" cy="' + (cy + 2) + '" r="2.8" fill="#D4BA9E"/>' +
      '<circle cx="' + (cx + 23) + '" cy="' + (cy + 2) + '" r="5.8" fill="#423E3E" ' + INK + '/><circle cx="' + (cx + 23) + '" cy="' + (cy + 2) + '" r="2.8" fill="#D4BA9E"/>' +
      /* Đầu khỉ đột lông đen xám xù mũm mĩm + chỏm lông đỉnh đầu */
      '<path d="M' + (cx - 22) + ',' + (cy - 4) + ' C' + (cx - 24) + ',' + (cy - 19) + ' ' + (cx - 11) + ',' + (cy - 24) + ' ' + (cx - 3) + ',' + (cy - 24) + ' L' + cx + ',' + (cy - 28) + ' L' + (cx + 5) + ',' + (cy - 23) + ' C' + (cx + 15) + ',' + (cy - 23) + ' ' + (cx + 24) + ',' + (cy - 17) + ' ' + (cx + 22) + ',' + (cy - 4) + ' C' + (cx + 25) + ',' + (cy + 6) + ' ' + (cx + 23) + ',' + (cy + 15) + ' ' + (cx + 14) + ',' + (cy + 19) + ' C' + (cx + 6) + ',' + (cy + 22) + ' ' + (cx - 6) + ',' + (cy + 22) + ' ' + (cx - 14) + ',' + (cy + 19) + ' C' + (cx - 23) + ',' + (cy + 15) + ' ' + (cx - 25) + ',' + (cy + 6) + ' ' + (cx - 22) + ',' + (cy - 4) + ' Z" fill="#423E3E" ' + INK + '/>' +
      /* Mặt khỉ đột màu nâu kem ấm */
      '<path d="M' + cx + ',' + (cy - 7) + ' C' + (cx - 5) + ',' + (cy - 12) + ' ' + (cx - 17) + ',' + (cy - 8) + ' ' + (cx - 17) + ',' + (cy + 2) + ' C' + (cx - 18) + ',' + (cy + 14) + ' ' + (cx - 9) + ',' + (cy + 19) + ' ' + cx + ',' + (cy + 19) + ' C' + (cx + 9) + ',' + (cy + 19) + ' ' + (cx + 18) + ',' + (cy + 14) + ' ' + (cx + 17) + ',' + (cy + 2) + ' C' + (cx + 17) + ',' + (cy - 8) + ' ' + (cx + 5) + ',' + (cy - 12) + ' ' + cx + ',' + (cy - 7) + ' Z" fill="#DEC4AD"/>' +
      /* Vòng kim cô tự chế bằng dây đồng/mây xoắn hơi nghiêng */
      '<path d="M' + (cx - 20) + ',' + (cy - 10) + ' Q' + cx + ',' + (cy - 17) + ' ' + (cx + 20) + ',' + (cy - 11) + '" fill="none" stroke="#241712" stroke-width="5.6" stroke-linecap="round"/>' +
      '<path d="M' + (cx - 20) + ',' + (cy - 10) + ' Q' + cx + ',' + (cy - 17) + ' ' + (cx + 20) + ',' + (cy - 11) + '" fill="none" stroke="#EAB838" stroke-width="3" stroke-linecap="round"/>' +
      '<circle cx="' + (cx - 3) + '" cy="' + (cy - 14) + '" r="3.2" fill="none" stroke="#EAB838" stroke-width="2"/>' +
      '<circle cx="' + (cx + 3) + '" cy="' + (cy - 14) + '" r="3.2" fill="none" stroke="#EAB838" stroke-width="2"/>' +
      /* Đôi mắt to tròn rụt rè đáng yêu */
      cuteEyes(cx - 7.5, cx + 7.5, cy + 2, delay, false) +
      /* Mũi khỉ đột nhỏ + miệng cười hiền */
      '<circle cx="' + (cx - 2) + '" cy="' + (cy + 7.5) + '" r="1.2" fill="#5E463B"/><circle cx="' + (cx + 2) + '" cy="' + (cy + 7.5) + '" r="1.2" fill="#5E463B"/>' +
      '<path d="M' + (cx - 4) + ',' + (cy + 12.5) + ' Q' + cx + ',' + (cy + 15) + ' ' + (cx + 4) + ',' + (cy + 12) + '" fill="none" stroke="#241712" stroke-width="2" stroke-linecap="round"/>' +
      '</g>';
  }

  /* Cây gậy gỗ rừng tự chế (quấn vải vàng 2 đầu + mọc chồi lá xanh!) */
  function branchClub(x, y, len) {
    return '<g transform="translate(' + x + ',' + y + ')">' +
      '<rect x="-4" y="0" width="8" height="' + len + '" rx="4" fill="#8C5932" ' + INK + '/>' +
      '<rect x="-4.5" y="4" width="9" height="12" rx="2.5" fill="#F2C249" ' + INK2 + '/>' +
      '<rect x="-4.5" y="' + (len - 16) + '" width="9" height="12" rx="2.5" fill="#F2C249" ' + INK2 + '/>' +
      '<path d="M4,24 L10,18" stroke="#241712" stroke-width="3" stroke-linecap="round"/>' +
      '<ellipse cx="13" cy="14" rx="5.5" ry="3" transform="rotate(-30 13 14)" fill="#6EC259" ' + INK2 + '/>' +
      '</g>';
  }

  function buildGorillaStand() {
    return svg(102, 120,
      '<ellipse class="rig-shadow" cx="46" cy="113" rx="26" ry="5.5" fill="#10291D"/>' +
      /* Chân khỉ đột to mũm mĩm */
      '<rect x="31" y="88" width="13" height="16" rx="5.5" fill="#423E3E" ' + INK + '/><path d="M29,102 H45 C47,102 47,111 43,111 H30 C27,111 27,102 29,102 Z" fill="#302A29" ' + INK + '/>' +
      '<rect x="49" y="88" width="13" height="16" rx="5.5" fill="#423E3E" ' + INK + '/><path d="M48,102 H64 C66,102 66,111 62,111 H49 C46,111 46,102 48,102 Z" fill="#302A29" ' + INK + '/>' +
      '<g class="rig-idle-body">' +
        /* Khăn đỏ cột cổ bay nhẹ */
        '<g class="rig-sway" style="--ox:85%;--oy:30%;animation-duration:1.4s">' +
          '<path d="M32,62 C20,65 15,74 13,80 C21,79 28,74 34,68 Z" fill="#D43E32" ' + INK2 + '/>' +
        '</g>' +
        /* Tay trái rụt rè đặt bên hông */
        '<path d="M28,68 C19,73 20,84 30,86" fill="none" stroke="#241712" stroke-width="10.5" stroke-linecap="round"/>' +
        '<path d="M28,68 C19,73 20,84 30,86" fill="none" stroke="#423E3E" stroke-width="6" stroke-linecap="round"/>' +
        '<circle cx="30" cy="86" r="4.8" fill="#DEC4AD" ' + INK2 + '/>' +
        /* Thân khỉ đột mập mạp mặc áo giáp vàng vá & váy hổ chắp vá */
        '<path d="M27,62 C27,57 65,57 65,62 L68,88 C68,93 24,93 24,88 Z" fill="#F0BE42" ' + INK + '/>' +
        '<path d="M29,77 H63 M27,84 H65" stroke="#8C521A" stroke-width="2.2" stroke-dasharray="5 4" stroke-linecap="round"/>' +
        /* Miếng vá khâu chỉ tay đáng yêu trên váy hổ */
        '<rect x="31" y="76" width="12" height="10" rx="2" fill="#D98B3A" ' + INK2 + '/>' +
        '<path d="M35,79 L39,83 M39,79 L35,83" stroke="#FFF1C2" stroke-width="1.3"/>' +
        '<rect x="26" y="70" width="40" height="6" rx="3" fill="#C93B2F" ' + INK2 + '/>' +
        '<path d="M31,60 Q46,68 61,60 Q55,66 46,67 Q37,66 31,60 Z" fill="#D43E32" ' + INK2 + '/>' +
        gorillaHead(46, 38, -0.4) +
        /* Tay phải cầm cây gậy gỗ rừng mọc lá non */
        '<g class="rig-idle-arm">' +
          branchClub(79, 16, 94) +
          '<path d="M62,67 Q71,71 78,68" fill="none" stroke="#241712" stroke-width="10.5" stroke-linecap="round"/>' +
          '<path d="M62,67 Q71,71 78,68" fill="none" stroke="#423E3E" stroke-width="6" stroke-linecap="round"/>' +
          '<circle cx="79" cy="68" r="5" fill="#DEC4AD" ' + INK2 + '/>' +
        '</g>' +
      '</g>'
    );
  }

  function buildGorillaWalk() {
    return svg(126, 120,
      '<ellipse class="rig-walk-shd" cx="62" cy="113" rx="28" ry="5.5" fill="#10291D"/>' +
      '<g class="rig-leg-b"><rect x="64" y="86" width="12" height="17" rx="5.5" fill="#302C2D" ' + INK + '/><path d="M60,101 H76 C78,101 78,110 74,110 H61 C57,110 57,101 60,101 Z" fill="#242020" ' + INK + '/></g>' +
      '<g class="rig-leg-a"><rect x="46" y="86" width="12" height="17" rx="5.5" fill="#423E3E" ' + INK + '/><path d="M41,101 H58 C60,101 60,110 56,110 H43 C39,110 39,101 41,101 Z" fill="#242020" ' + INK + '/></g>' +
      '<g class="rig-walk-body">' +
        '<g class="rig-sway" style="--ox:10%;--oy:45%;animation-duration:.75s">' +
          '<path d="M76,60 C90,57 101,63 107,57 C101,68 90,71 76,67 Z" fill="#D43E32" ' + INK2 + '/>' +
        '</g>' +
        '<g class="rig-arm-b"><path d="M75,66 Q86,74 85,84" fill="none" stroke="#241712" stroke-width="10.5" stroke-linecap="round"/><path d="M75,66 Q86,74 85,84" fill="none" stroke="#363233" stroke-width="6" stroke-linecap="round"/><circle cx="85" cy="85" r="4.8" fill="#DEC4AD" ' + INK2 + '/></g>' +
        '<path d="M44,60 C44,56 80,56 80,60 L83,87 C83,92 41,92 41,87 Z" fill="#F0BE42" ' + INK + '/>' +
        '<path d="M46,76 H78 M44,83 H80" stroke="#8C521A" stroke-width="2.2" stroke-dasharray="5 4" stroke-linecap="round"/>' +
        '<rect x="64" y="75" width="11" height="10" rx="2" fill="#D98B3A" ' + INK2 + '/>' +
        '<rect x="43" y="70" width="38" height="6" rx="3" fill="#C93B2F" ' + INK2 + '/>' +
        '<g transform="translate(122,0) scale(-1,1)">' + gorillaHead(61, 38, -1.2) + '</g>' +
        /* Gậy gỗ rừng mọc chồi lá vác chéo vai */
        '<g class="rig-arm-a" style="transform-origin:52% 45%">' +
          '<g transform="translate(60,55) rotate(-28)">' +
            '<rect x="-54" y="-4" width="104" height="8" rx="4" fill="#8C5932" ' + INK + '/>' +
            '<rect x="-52" y="-4.5" width="14" height="9" rx="2.5" fill="#F2C249" ' + INK2 + '/>' +
            '<rect x="34" y="-4.5" width="14" height="9" rx="2.5" fill="#F2C249" ' + INK2 + '/>' +
            '<ellipse cx="52" cy="-7" rx="5.5" ry="3" transform="rotate(-25 52 -7)" fill="#6EC259" ' + INK2 + '/>' +
          '</g>' +
          '<path d="M51,65 Q42,63 41,57" fill="none" stroke="#241712" stroke-width="10.5" stroke-linecap="round"/>' +
          '<path d="M51,65 Q42,63 41,57" fill="none" stroke="#423E3E" stroke-width="6" stroke-linecap="round"/>' +
          '<circle cx="41" cy="57" r="5" fill="#DEC4AD" ' + INK2 + '/>' +
        '</g>' +
      '</g>'
    );
  }

  /* =========================================================================
     2 & 3. CÁP MÔ TINH (Cóc Tinh vai Đường Tăng) + LÃO BẠCH MÃ LÃNG LÃNG (Thành viên thứ 5!)
     ========================================================================= */
  function frogMonkHead(cx, cy, delay) {
    var d = delay ? ' style="animation-delay:' + delay + 's"' : '';
    return '<g class="rig-head">' +
      /* Dải lụa mũ giấy đung đưa */
      '<g class="rig-sway" style="--ox:50%;--oy:10%;animation-duration:1.6s">' +
        '<path d="M' + (cx - 18) + ',' + (cy - 10) + ' C' + (cx - 25) + ',' + (cy + 2) + ' ' + (cx - 27) + ',' + (cy + 12) + ' ' + (cx - 22) + ',' + (cy + 19) + '" fill="none" stroke="#D43D2F" stroke-width="3.4" stroke-linecap="round"/>' +
        '<path d="M' + (cx + 18) + ',' + (cy - 10) + ' C' + (cx + 25) + ',' + (cy + 2) + ' ' + (cx + 27) + ',' + (cy + 12) + ' ' + (cx + 22) + ',' + (cy + 19) + '" fill="none" stroke="#D43D2F" stroke-width="3.4" stroke-linecap="round"/>' +
      '</g>' +
      /* Đầu cóc xanh lá mạ rộng tròn đáng yêu */
      '<path d="M' + (cx - 22) + ',' + (cy + 1) + ' C' + (cx - 22) + ',' + (cy - 13) + ' ' + (cx + 22) + ',' + (cy - 13) + ' ' + (cx + 22) + ',' + (cy + 1) + ' C' + (cx + 24) + ',' + (cy + 12) + ' ' + (cx + 14) + ',' + (cy + 19) + ' ' + cx + ',' + (cy + 19) + ' C' + (cx - 14) + ',' + (cy + 19) + ' ' + (cx - 24) + ',' + (cy + 12) + ' ' + (cx - 22) + ',' + (cy + 1) + ' Z" fill="#82B555" ' + INK + '/>' +
      /* Cằm cóc màu kem vàng nhạt */
      '<path d="M' + (cx - 17) + ',' + (cy + 9) + ' C' + (cx - 12) + ',' + (cy + 18) + ' ' + (cx + 12) + ',' + (cy + 18) + ' ' + (cx + 17) + ',' + (cy + 9) + ' Q' + cx + ',' + (cy + 13) + ' ' + (cx - 17) + ',' + (cy + 9) + ' Z" fill="#EFE7B6"/>' +
      /* Đôi mắt cóc to tròn lồi đặc trưng nhô cao! */
      '<circle cx="' + (cx - 12) + '" cy="' + (cy - 8) + '" r="8.2" fill="#82B555" ' + INK + '/>' +
      '<circle cx="' + (cx + 12) + '" cy="' + (cy - 8) + '" r="8.2" fill="#82B555" ' + INK + '/>' +
      '<g class="rig-blink"' + d + '>' +
        '<circle cx="' + (cx - 12) + '" cy="' + (cy - 8) + '" r="5.6" fill="#FFFFFF" ' + INK2 + '/>' +
        '<circle cx="' + (cx - 11.5) + '" cy="' + (cy - 8) + '" r="3.1" fill="#241712"/><circle cx="' + (cx - 12.7) + '" cy="' + (cy - 9.3) + '" r="1.2" fill="#FFFFFF"/>' +
        '<circle cx="' + (cx + 12) + '" cy="' + (cy - 8) + '" r="5.6" fill="#FFFFFF" ' + INK2 + '/>' +
        '<circle cx="' + (cx + 12.5) + '" cy="' + (cy - 8) + '" r="3.1" fill="#241712"/><circle cx="' + (cx + 11.3) + '" cy="' + (cy - 9.3) + '" r="1.2" fill="#FFFFFF"/>' +
      '</g>' +
      /* Mũ Tỳ Lư gấp giấy đỏ-vàng hơi lệch ngồi giữa 2 mắt cóc */
      '<g transform="translate(' + cx + ',' + (cy - 17) + ') rotate(-4)">' +
        '<path d="M-14,5 L-11,-7 L-5,-2 L0,-12 L5,-2 L11,-7 L14,5 Q0,2 -14,5 Z" fill="#F5C445" ' + INK + '/>' +
        '<path d="M-11,4 C-10,-4 10,-4 11,4 Z" fill="#D43D2F" ' + INK2 + '/>' +
        '<circle cx="0" cy="-3" r="2.6" fill="#D43D2F"/>' +
      '</g>' +
      /* Má hồng + miệng cóc cười nghiêm túc cố ra vẻ cao tăng */
      '<ellipse cx="' + (cx - 15) + '" cy="' + (cy + 5) + '" rx="4" ry="2.4" fill="#FF927B" opacity=".62"/>' +
      '<ellipse cx="' + (cx + 15) + '" cy="' + (cy + 5) + '" rx="4" ry="2.4" fill="#FF927B" opacity=".62"/>' +
      '<path d="M' + (cx - 11) + ',' + (cy + 6) + ' Q' + cx + ',' + (cy + 12) + ' ' + (cx + 11) + ',' + (cy + 6) + '" fill="none" stroke="#241712" stroke-width="2.2" stroke-linecap="round"/>' +
      '</g>';
  }

  function buildFrogMonkStand() {
    return svg(98, 144,
      '<ellipse class="rig-shadow" cx="44" cy="136" rx="24" ry="5.5" fill="#10291D"/>' +
      /* Bàn chân cóc mang giày vải */
      '<ellipse cx="35" cy="132" rx="8" ry="4.8" fill="#6E4B2E" ' + INK + '/>' +
      '<ellipse cx="53" cy="132" rx="8" ry="4.8" fill="#6E4B2E" ' + INK + '/>' +
      '<g class="rig-idle-body">' +
        /* Áo lót nâu nhạt & Cà sa đỏ vá miếng vàng mộc mạc */
        '<path d="M27,70 L61,70 L67,128 C67,131 21,131 21,128 Z" fill="#F2E6C9" ' + INK + '/>' +
        '<path d="M25,70 L63,70 L67,121 C56,126 32,126 21,121 Z" fill="#D43D2F" ' + INK + '/>' +
        '<path d="M26,75 L64,98 M23,97 L66,115 M43,72 L37,123" stroke="#F5C445" stroke-width="2" opacity=".85"/>' +
        /* Miếng vá vàng khâu tay nổi bật ở vạt áo */
        '<rect x="27" y="102" width="13" height="12" rx="2" fill="#E8A938" ' + INK2 + '/>' +
        '<path d="M30,105 L37,111 M37,105 L30,111" stroke="#FFF2CC" stroke-width="1.3"/>' +
        /* Thẻ bài gỗ nhỏ của Đại Vương Động đeo trước cổ */
        '<path d="M36,70 L44,82 L52,70" fill="#EFE7B6" ' + INK2 + '/>' +
        '<rect x="46" y="79" width="8" height="12" rx="2" fill="#C48B45" ' + INK2 + '/>' +
        '<circle cx="42" cy="95" r="5" fill="#82B555" ' + INK2 + '/>' +
        frogMonkHead(44, 48, -1.7) +
        /* Tay phải cầm Tích Trượng bằng cành trúc buộc vòng đồng */
        '<g class="rig-idle-arm">' +
          '<rect x="75" y="34" width="5.5" height="101" rx="2.7" fill="#7D9E49" ' + INK2 + '/>' +
          '<path d="M74,56 H82 M74,80 H82 M74,106 H82" stroke="#4D6926" stroke-width="1.8"/>' +
          '<path d="M77.5,14 C68,14 66,33 77.5,37 C89,33 87,14 77.5,14 Z" fill="none" stroke="#241712" stroke-width="5"/>' +
          '<path d="M77.5,14 C68,14 66,33 77.5,37 C89,33 87,14 77.5,14 Z" fill="none" stroke="#EAB838" stroke-width="2.5"/>' +
          '<circle cx="67" cy="27" r="2.8" fill="#FFE07D" ' + INK2 + '/><circle cx="88" cy="27" r="2.8" fill="#FFE07D" ' + INK2 + '/>' +
          '<path d="M60,80 Q68,85 75,83" fill="none" stroke="#241712" stroke-width="9" stroke-linecap="round"/>' +
          '<path d="M60,80 Q68,85 75,83" fill="none" stroke="#D43D2F" stroke-width="5" stroke-linecap="round"/>' +
          '<circle cx="76" cy="83" r="5" fill="#82B555" ' + INK2 + '/>' +
        '</g>' +
      '</g>'
    );
  }

  /* Cáp Mô Tinh cưỡi Lão Bạch Mã Lãng Lãng (Thành viên thứ 5!) */
  function buildFrogOnPony(walking, mirrorRight) {
    var bodyCls = walking ? 'rig-walk-body' : 'rig-idle-body';
    var la = walking ? 'rig-trot-a' : '';
    var lb = walking ? 'rig-trot-b' : '';
    var inner =
      '<ellipse class="' + (walking ? 'rig-walk-shd' : 'rig-shadow') + '" cx="74" cy="150" rx="46" ry="7.5" fill="#10291D"/>' +
      /* Đuôi ngựa xù vẫy phe phẩy */
      '<g class="rig-sway" style="--ox:12%;--oy:25%;animation-duration:1.15s">' +
        '<path d="M112,96 C131,96 139,112 133,130 C124,124 121,113 114,108 Z" fill="#F5ECD8" ' + INK + '/>' +
        '<path d="M117,103 C127,106 131,116 128,125" fill="none" stroke="#C9BCA4" stroke-width="2.4" stroke-linecap="round"/>' +
      '</g>' +
      /* 4 chân ngựa lùn trắng ngà bước lộc cộc */
      '<g class="' + lb + '"><path d="M46,115 L43,144 C43,148 52,148 52,144 L54,115 Z" fill="#E3DAC6" ' + INK + '/><rect x="42.5" y="141" width="10" height="6" rx="2.5" fill="#634B3C" ' + INK2 + '/></g>' +
      '<g class="' + la + '"><path d="M95,115 L92,144 C92,148 101,148 101,144 L103,115 Z" fill="#E3DAC6" ' + INK + '/><rect x="91.5" y="141" width="10" height="6" rx="2.5" fill="#634B3C" ' + INK2 + '/></g>' +
      '<g class="' + la + '"><path d="M55,115 L53,146 C53,150 62,150 62,146 L63,115 Z" fill="#FAF3E3" ' + INK + '/><rect x="52.5" y="143" width="10" height="6" rx="2.5" fill="#4D372B" ' + INK2 + '/></g>' +
      '<g class="' + lb + '"><path d="M104,115 L106,146 C106,150 115,150 115,146 L113,115 Z" fill="#FAF3E3" ' + INK + '/><rect x="105.5" y="143" width="10" height="6" rx="2.5" fill="#4D372B" ' + INK2 + '/></g>' +
      '<g class="' + bodyCls + '">' +
        /* Thân Lão Bạch Mã mũm mĩm màu trắng ngà ấm */
        '<path d="M36,84 C36,64 52,58 60,74 C76,78 104,76 116,88 C126,98 122,121 104,123 L54,123 C40,123 34,108 36,84 Z" fill="#FAF3E3" ' + INK + '/>' +
        '<path d="M44,117 C64,121 96,121 114,113 C110,120 102,122 90,122 L54,122 Z" fill="#E3DAC6"/>' +
        /* Đầu Lão Bạch Mã hiền khô bờm xù mắt cụp ngộ nghĩnh */
        '<g class="rig-head" style="transform-origin:68% 72%;animation-duration:1.6s">' +
          '<path d="M42,58 L37,48 L47,54 Z" fill="#FAF3E3" ' + INK2 + '/>' +
          '<path d="M49,57 L48,47 L55,54 Z" fill="#FAF3E3" ' + INK2 + '/>' +
          '<path d="M38,60 C46,52 58,56 58,68 C58,76 48,85 36,87 C25,89 17,85 17,77 C17,68 27,64 38,60 Z" fill="#FAF3E3" ' + INK + '/>' +
          /* Mõm hồng phớt */
          '<path d="M18,75 C23,73 27,76 27,83 C21,86 17,82 18,75 Z" fill="#F2C6BE"/>' +
          /* Bờm xù rơm bù xù cực duyên */
          '<path d="M37,57 L31,54 L36,61 L51,57 C62,60 66,70 62,79 C57,75 55,66 51,59 Z" fill="#DED3BC" ' + INK2 + '/>' +
          /* Mắt ngựa lờ đờ hiền lành chớp chậm */
          '<g class="rig-blink" style="animation-delay:-2.2s">' +
            '<circle cx="36" cy="69" r="3.4" fill="#241712"/><circle cx="35" cy="68" r="1.2" fill="#FFFFFF"/>' +
            '<path d="M31,66.5 L41,67.5" stroke="#241712" stroke-width="2" stroke-linecap="round"/>' +
          '</g>' +
          '<ellipse cx="34" cy="76.5" rx="3.5" ry="2" fill="#FF9EB0" opacity=".48"/>' +
          '<circle cx="22" cy="77" r="1.4" fill="#7A5644"/>' +
          /* Dây cương thừng mộc mạc */
          '<path d="M22,74 L40,63 M24,83 L44,75 L73,77" fill="none" stroke="#9E6E3B" stroke-width="2.4" stroke-linecap="round"/>' +
        '</g>' +
        /* Tấm chăn vải vá thổ cẩm làm yên ngựa */
        '<path d="M63,84 H105 L109,109 H59 Z" fill="#F2C249" ' + INK2 + '/>' +
        '<path d="M66,87 H102 L105,105 H63 Z" fill="#C93B2F"/>' +
        '<rect x="86" y="92" width="12" height="10" rx="2" fill="#467E8F" ' + INK2 + '/>' +
        /* Cáp Mô Tinh ngồi chễm chệ phía trên */
        '<path d="M66,64 L96,64 L102,102 C92,108 72,108 62,102 Z" fill="#D43D2F" ' + INK + '/>' +
        '<path d="M67,70 L98,90 M65,86 L100,101" stroke="#F5C445" stroke-width="2"/>' +
        '<rect x="83" y="88" width="10" height="9" rx="1.5" fill="#E8A938" ' + INK2 + '/>' +
        '<path d="M74,64 L81,74 L88,64" fill="#EFE7B6" ' + INK2 + '/>' +
        '<circle cx="67" cy="79" r="4.5" fill="#82B555" ' + INK2 + '/>' +
        '<ellipse cx="82" cy="108" rx="6.5" ry="4" fill="#593B26" ' + INK2 + '/>' +
        frogMonkHead(81, 44, walking ? -0.9 : -2.6) +
      '</g>';
    return svg(148, 160, mirrorRight ? '<g transform="translate(148,0) scale(-1,1)">' + inner + '</g>' : inner);
  }

  /* =========================================================================
     4. TIỂU TRƯ YÊU (Heo Rừng Nhỏ núi Lãng Lãng — đóng giả Trư Bát Giới, đeo hồ lô nước!)
     ========================================================================= */
  function littlePigHead(cx, cy, delay) {
    return '<g class="rig-head">' +
      /* Đôi tai heo rừng to bè vẫy phành phạch */
      '<g class="rig-ear-l"><path d="M' + (cx - 19) + ',' + (cy - 5) + ' C' + (cx - 36) + ',' + (cy - 15) + ' ' + (cx - 38) + ',' + (cy + 5) + ' ' + (cx - 21) + ',' + (cy + 8) + ' Z" fill="#6E5A4F" ' + INK + '/><path d="M' + (cx - 22) + ',' + (cy - 1) + ' C' + (cx - 30) + ',' + (cy - 6) + ' ' + (cx - 31) + ',' + (cy + 3) + ' ' + (cx - 22) + ',' + (cy + 5) + ' Z" fill="#C98D82"/></g>' +
      '<g class="rig-ear-r"><path d="M' + (cx + 19) + ',' + (cy - 5) + ' C' + (cx + 36) + ',' + (cy - 15) + ' ' + (cx + 38) + ',' + (cy + 5) + ' ' + (cx + 21) + ',' + (cy + 8) + ' Z" fill="#6E5A4F" ' + INK + '/><path d="M' + (cx + 22) + ',' + (cy - 1) + ' C' + (cx + 30) + ',' + (cy - 6) + ' ' + (cx + 31) + ',' + (cy + 3) + ' ' + (cx + 22) + ',' + (cy + 5) + ' Z" fill="#C98D82"/></g>' +
      /* Đầu heo rừng xám nâu lông bờm xờm */
      mochiHead(cx, cy, '#756054', '#57463D', 1.06, 0.98) +
      /* Chỏm lông bờm heo rừng dựng xù trên đỉnh đầu */
      '<path d="M' + (cx - 7) + ',' + (cy - 18) + ' L' + (cx - 4) + ',' + (cy - 27) + ' L' + cx + ',' + (cy - 22) + ' L' + (cx + 5) + ',' + (cy - 28) + ' L' + (cx + 8) + ',' + (cy - 18) + ' Z" fill="#4A3B33" ' + INK2 + '/>' +
      /* Mũ vải đen nhỏ đính cúc đồng giả Bát Giới */
      '<path d="M' + (cx - 15) + ',' + (cy - 13) + ' C' + (cx - 14) + ',' + (cy - 24) + ' ' + (cx + 14) + ',' + (cy - 24) + ' ' + (cx + 15) + ',' + (cy - 13) + ' Q' + cx + ',' + (cy - 16) + ' ' + (cx - 15) + ',' + (cy - 13) + ' Z" fill="#2A303B" ' + INK + '/>' +
      '<circle cx="' + cx + '" cy="' + (cy - 18) + '" r="4" fill="#EAB838" ' + INK2 + '/>' +
      cuteEyes(cx - 10, cx + 10, cy - 2, delay, false) +
      /* Mõm heo hồng nâu tròn to */
      '<ellipse cx="' + cx + '" cy="' + (cy + 5.5) + '" rx="9.5" ry="6.2" fill="#DF9E92" ' + INK2 + '/>' +
      '<ellipse cx="' + (cx - 3.3) + '" cy="' + (cy + 5.2) + '" rx="1.6" ry="2.2" fill="#4A2724"/>' +
      '<ellipse cx="' + (cx + 3.3) + '" cy="' + (cy + 5.2) + '" rx="1.6" ry="2.2" fill="#4A2724"/>' +
      /* Miệng cười kiên định + 2 CHIẾC RĂNG NANH NHỎ TRẮNG XINH ĐẶC TRƯNG TIỂU TRƯ YÊU! */
      '<path d="M' + (cx - 8) + ',' + (cy + 13) + ' Q' + cx + ',' + (cy + 17) + ' ' + (cx + 8) + ',' + (cy + 13) + '" fill="none" stroke="#241712" stroke-width="2.2" stroke-linecap="round"/>' +
      '<path d="M' + (cx - 7.5) + ',' + (cy + 13.5) + ' L' + (cx - 9.5) + ',' + (cy + 8.5) + ' L' + (cx - 4.5) + ',' + (cy + 13.5) + ' Z" fill="#FFFDF7" ' + INK2 + '/>' +
      '<path d="M' + (cx + 7.5) + ',' + (cy + 13.5) + ' L' + (cx + 9.5) + ',' + (cy + 8.5) + ' L' + (cx + 4.5) + ',' + (cy + 13.5) + ' Z" fill="#FFFDF7" ' + INK2 + '/>' +
      '</g>';
  }

  /* Chiếc hồ lô nước nhỏ mẹ trao (đeo bên hông Tiểu Trư Yêu!) */
  function waterGourd(x, y) {
    return '<g transform="translate(' + x + ',' + y + ')"><g class="rig-sway" style="--ox:50%;--oy:10%;animation-duration:1.2s">' +
      '<circle cx="0" cy="-4" r="4" fill="#F0A832" ' + INK2 + '/>' +
      '<circle cx="0" cy="4" r="6" fill="#F0A832" ' + INK2 + '/>' +
      '<line x1="-4" y1="0" x2="4" y2="0" stroke="#D43D2F" stroke-width="2.2" stroke-linecap="round"/>' +
      '</g></g>';
  }

  function buildLittlePigStand() {
    return svg(112, 120,
      '<ellipse class="rig-shadow" cx="48" cy="113" rx="28" ry="5.5" fill="#10291D"/>' +
      '<rect x="31" y="90" width="13" height="15" rx="6" fill="#2A303B" ' + INK + '/><ellipse cx="36" cy="107" rx="8.5" ry="5" fill="#3B2E28" ' + INK + '/>' +
      '<rect x="52" y="90" width="13" height="15" rx="6" fill="#2A303B" ' + INK + '/><ellipse cx="59" cy="107" rx="8.5" ry="5" fill="#3B2E28" ' + INK + '/>' +
      '<g class="rig-idle-body">' +
        '<ellipse cx="48" cy="78" rx="24" ry="20" fill="#333C4A" ' + INK + '/>' +
        '<ellipse cx="48" cy="79" rx="14.5" ry="15" fill="#C9A694" ' + INK2 + '/>' +
        '<path d="M45,83 Q48,86 51,83" fill="none" stroke="#8C6B5C" stroke-width="2" stroke-linecap="round"/>' +
        '<path d="M27,84 Q48,92 69,84" fill="none" stroke="#A6743D" stroke-width="5" stroke-linecap="round"/>' +
        waterGourd(25, 90) +
        '<path d="M26,70 Q18,78 24,86" fill="none" stroke="#241712" stroke-width="11" stroke-linecap="round"/>' +
        '<path d="M26,70 Q18,78 24,86" fill="none" stroke="#333C4A" stroke-width="6.5" stroke-linecap="round"/>' +
        '<circle cx="25" cy="86" r="5" fill="#756054" ' + INK2 + '/>' +
        littlePigHead(48, 42, -0.7) +
        /* Cây cào cỏ nông cụ mộc mạc */
        '<g class="rig-idle-arm">' +
          '<rect x="86" y="24" width="5.5" height="86" rx="2.7" fill="#8C5932" ' + INK2 + '/>' +
          '<path d="M74,26 C74,17 104,17 104,26 L101,34 L97,27 L93,34 L89,27 L85,34 L81,27 L77,34 Z" fill="#C4CDD4" ' + INK2 + '/>' +
          '<path d="M68,70 Q77,74 86,70" fill="none" stroke="#241712" stroke-width="10" stroke-linecap="round"/>' +
          '<path d="M68,70 Q77,74 86,70" fill="none" stroke="#333C4A" stroke-width="6" stroke-linecap="round"/>' +
          '<circle cx="87" cy="70" r="5.5" fill="#756054" ' + INK2 + '/>' +
        '</g>' +
      '</g>'
    );
  }

  function buildLittlePigWalk() {
    return svg(140, 124,
      '<ellipse class="rig-walk-shd" cx="62" cy="116" rx="30" ry="6" fill="#10291D"/>' +
      '<g class="rig-leg-b"><rect x="65" y="90" width="13" height="16" rx="6" fill="#222730" ' + INK + '/><ellipse cx="70" cy="108" rx="8.5" ry="5" fill="#3B2E28" ' + INK + '/></g>' +
      '<g class="rig-leg-a"><rect x="46" y="90" width="13" height="16" rx="6" fill="#2D3542" ' + INK + '/><ellipse cx="50" cy="108" rx="8.5" ry="5" fill="#3B2E28" ' + INK + '/></g>' +
      '<g class="rig-walk-body">' +
        '<g class="rig-arm-b"><path d="M78,72 Q90,79 88,88" fill="none" stroke="#241712" stroke-width="11" stroke-linecap="round"/><path d="M78,72 Q90,79 88,88" fill="none" stroke="#2D3542" stroke-width="6.5" stroke-linecap="round"/><circle cx="88" cy="89" r="5" fill="#756054" ' + INK2 + '/></g>' +
        '<ellipse cx="62" cy="79" rx="24" ry="20" fill="#333C4A" ' + INK + '/>' +
        '<ellipse cx="59" cy="80" rx="14" ry="14.5" fill="#C9A694" ' + INK2 + '/>' +
        '<path d="M40,86 Q62,93 84,86" fill="none" stroke="#A6743D" stroke-width="5" stroke-linecap="round"/>' +
        waterGourd(79, 92) +
        littlePigHead(60, 42, -2.0) +
        '<g class="rig-arm-a" style="transform-origin:48% 55%">' +
          '<g transform="translate(74,56) rotate(-22)">' +
            '<rect x="-52" y="-3" width="102" height="6" rx="3" fill="#8C5932" ' + INK2 + '/>' +
            '<path d="M40,-15 C54,-16 62,-8 60,12 L52,14 L54,5 L47,12 L49,2 L42,10 L44,-1 L37,7 L40,-5 Z" fill="#C4CDD4" ' + INK2 + '/>' +
          '</g>' +
          '<path d="M48,70 Q42,67 43,62" fill="none" stroke="#241712" stroke-width="10" stroke-linecap="round"/>' +
          '<path d="M48,70 Q42,67 43,62" fill="none" stroke="#333C4A" stroke-width="6" stroke-linecap="round"/>' +
          '<circle cx="43" cy="62" r="5.5" fill="#756054" ' + INK2 + '/>' +
        '</g>' +
      '</g>'
    );
  }

  /* =========================================================================
     5. HOÀNG THỬ LANG TINH (Chồn Vàng Tinh lắm mồm — đeo râu giả đóng vai Sa Tăng!)
     ========================================================================= */
  function weaselHead(cx, cy, delay) {
    return '<g class="rig-head">' +
      /* Đôi tai chồn tròn nhỏ dựng đứng tinh anh */
      '<circle cx="' + (cx - 15) + '" cy="' + (cy - 17) + '" r="6.5" fill="#E39E38" ' + INK + '/><circle cx="' + (cx - 15) + '" cy="' + (cy - 17) + '" r="3.2" fill="#FFF0CE"/>' +
      '<circle cx="' + (cx + 15) + '" cy="' + (cy - 17) + '" r="6.5" fill="#E39E38" ' + INK + '/><circle cx="' + (cx + 15) + '" cy="' + (cy - 17) + '" r="3.2" fill="#FFF0CE"/>' +
      /* Đầu chồn vàng thon lanh lợi */
      mochiHead(cx, cy, '#E39E38', '#C47F22', 0.94, 0.92) +
      /* Mõm & má kem sáng của chồn vàng */
      '<path d="M' + (cx - 15) + ',' + (cy + 3) + ' C' + (cx - 14) + ',' + (cy + 16) + ' ' + (cx + 14) + ',' + (cy + 16) + ' ' + (cx + 15) + ',' + (cy + 3) + ' Q' + cx + ',' + (cy - 2) + ' ' + (cx - 15) + ',' + (cy + 3) + ' Z" fill="#FFF0CE"/>' +
      /* Băng trán vải vàng */
      '<path d="M' + (cx - 18) + ',' + (cy - 10) + ' Q' + cx + ',' + (cy - 15) + ' ' + (cx + 18) + ',' + (cy - 10) + ' L' + (cx + 17) + ',' + (cy - 6) + ' Q' + cx + ',' + (cy - 10) + ' ' + (cx - 17) + ',' + (cy - 6) + ' Z" fill="#F8CA3E" ' + INK2 + '/>' +
      /* Mắt lanh lợi tinh quái + ria mép chồn */
      cuteEyes(cx - 7, cx + 7, cy - 1, delay, false) +
      '<ellipse cx="' + cx + '" cy="' + (cy + 4.5) + '" rx="3.2" ry="2.2" fill="#241712"/>' +
      '<path d="M' + (cx - 18) + ',' + (cy + 5) + ' L' + (cx - 10) + ',' + (cy + 6) + ' M' + (cx + 18) + ',' + (cy + 5) + ' L' + (cx + 10) + ',' + (cy + 6) + '" stroke="#241712" stroke-width="1.5" stroke-linecap="round"/>' +
      /* BỘ RÂU GIẢ ĐEN XỒM XOÀM BUỘC DÂY QUA TAI ĐỂ COSPLAY SA TĂNG!! */
      '<path d="M' + (cx - 17) + ',' + (cy + 9) + ' L' + (cx - 18) + ',' + (cy - 12) + ' M' + (cx + 17) + ',' + (cy + 9) + ' L' + (cx + 18) + ',' + (cy - 12) + '" stroke="#EFE6D0" stroke-width="1.4" stroke-dasharray="2.5 2"/>' +
      '<path d="M' + (cx - 16) + ',' + (cy + 9) + ' C' + (cx - 17) + ',' + (cy + 22) + ' ' + (cx - 6) + ',' + (cy + 26) + ' ' + cx + ',' + (cy + 24) + ' C' + (cx + 6) + ',' + (cy + 26) + ' ' + (cx + 17) + ',' + (cy + 22) + ' ' + (cx + 16) + ',' + (cy + 9) + ' Q' + cx + ',' + (cy + 14) + ' ' + (cx - 16) + ',' + (cy + 9) + ' Z" fill="#2B2422" ' + INK + '/>' +
      '<path d="M' + (cx - 3.5) + ',' + (cy + 15) + ' Q' + cx + ',' + (cy + 18) + ' ' + (cx + 3.5) + ',' + (cy + 15) + '" fill="none" stroke="#FFF0CE" stroke-width="1.8" stroke-linecap="round"/>' +
      '</g>';
  }

  function prayerBeads(cx, cy) {
    var pts = [[-13,0],[-9,5],[-3,8],[3,8],[9,5],[13,0]];
    return pts.map(function (p) {
      return '<circle cx="' + (cx + p[0]) + '" cy="' + (cy + p[1]) + '" r="4.2" fill="#9E5B28" ' + INK2 + '/>';
    }).join('');
  }

  function buildWeaselStand() {
    return svg(102, 120,
      '<ellipse class="rig-shadow" cx="46" cy="113" rx="25" ry="5.5" fill="#10291D"/>' +
      /* Đuôi chồn vàng bông xù vẫy phía sau bên trái */
      '<g class="rig-sway" style="--ox:88%;--oy:85%;animation-duration:1.05s">' +
        '<path d="M32,86 C12,90 4,76 11,62 C17,52 26,56 23,68 C21,74 26,78 33,80 Z" fill="#E39E38" ' + INK + '/>' +
        '<path d="M11,62 C14,56 20,56 21,62 C18,65 13,66 11,62 Z" fill="#FFF0CE"/>' +
      '</g>' +
      '<rect x="33" y="90" width="11" height="15" rx="5" fill="#2A404B" ' + INK + '/><ellipse cx="37" cy="107" rx="7.5" ry="5" fill="#24272E" ' + INK + '/>' +
      '<rect x="50" y="90" width="11" height="15" rx="5" fill="#2A404B" ' + INK + '/><ellipse cx="55" cy="107" rx="7.5" ry="5" fill="#24272E" ' + INK + '/>' +
      '<g class="rig-idle-body">' +
        '<path d="M30,63 C30,59 62,59 62,63 L65,90 C65,94 27,94 27,90 Z" fill="#467E8F" ' + INK + '/>' +
        '<rect x="29" y="79" width="34" height="6" rx="3" fill="#B57E42" ' + INK2 + '/>' +
        '<path d="M29,67 Q21,76 27,84" fill="none" stroke="#241712" stroke-width="9.5" stroke-linecap="round"/>' +
        '<path d="M29,67 Q21,76 27,84" fill="none" stroke="#467E8F" stroke-width="5.5" stroke-linecap="round"/>' +
        '<circle cx="28" cy="85" r="4.5" fill="#E39E38" ' + INK2 + '/>' +
        prayerBeads(46, 65) +
        weaselHead(46, 40, -1.5) +
        '<g class="rig-idle-arm">' +
          '<rect x="79" y="20" width="5.5" height="90" rx="2.7" fill="#7D4C25" ' + INK2 + '/>' +
          '<path d="M70,14 C75,26 89,26 94,14 C94,28 70,28 70,14 Z" fill="#CFD8E0" ' + INK2 + '/>' +
          '<path d="M75,104 L88,104 L81.5,113 Z" fill="#CFD8E0" ' + INK2 + '/>' +
          '<path d="M61,69 Q70,73 79,70" fill="none" stroke="#241712" stroke-width="9.5" stroke-linecap="round"/>' +
          '<path d="M61,69 Q70,73 79,70" fill="none" stroke="#467E8F" stroke-width="5.5" stroke-linecap="round"/>' +
          '<circle cx="80" cy="70" r="4.8" fill="#E39E38" ' + INK2 + '/>' +
        '</g>' +
      '</g>'
    );
  }

  function buildWeaselWalk() {
    return svg(146, 124,
      '<ellipse class="rig-walk-shd" cx="68" cy="116" rx="28" ry="6" fill="#10291D"/>' +
      /* Đuôi chồn vàng bông xù vẫy phía sau bên phải */
      '<g class="rig-sway" style="--ox:10%;--oy:80%;animation-duration:.8s">' +
        '<path d="M82,88 C102,94 114,82 108,68 C104,60 95,64 98,74 C98,80 90,82 82,82 Z" fill="#E39E38" ' + INK + '/>' +
      '</g>' +
      '<g class="rig-leg-b"><rect x="70" y="90" width="11" height="16" rx="5" fill="#233742" ' + INK + '/><ellipse cx="75" cy="108" rx="7.5" ry="5" fill="#20242C" ' + INK + '/></g>' +
      '<g class="rig-leg-a"><rect x="52" y="90" width="11" height="16" rx="5" fill="#2E4A57" ' + INK + '/><ellipse cx="56" cy="108" rx="7.5" ry="5" fill="#20242C" ' + INK + '/></g>' +
      '<g class="rig-walk-body">' +
        '<g class="rig-arm-b"><path d="M79,70 Q90,78 89,88" fill="none" stroke="#241712" stroke-width="9.5" stroke-linecap="round"/><path d="M79,70 Q90,78 89,88" fill="none" stroke="#366473" stroke-width="5.5" stroke-linecap="round"/><circle cx="89" cy="89" r="4.5" fill="#E39E38" ' + INK2 + '/></g>' +
        '<path d="M51,64 C51,60 83,60 83,64 L86,91 C86,95 48,95 48,91 Z" fill="#467E8F" ' + INK + '/>' +
        '<rect x="50" y="80" width="34" height="6" rx="3" fill="#B57E42" ' + INK2 + '/>' +
        prayerBeads(66, 66) +
        weaselHead(66, 40, -2.7) +
        '<g class="rig-arm-a" style="transform-origin:48% 55%">' +
          '<g transform="translate(68,58) rotate(-22)">' +
            '<rect x="-56" y="-3" width="114" height="6" rx="3" fill="#7D4C25" ' + INK2 + '/>' +
            '<path d="M-64,-12 C-54,-4 -54,4 -64,12 C-52,10 -50,-10 -64,-12 Z" fill="#CFD8E0" ' + INK2 + '/>' +
            '<path d="M52,-10 L66,0 L52,10 Z" fill="#CFD8E0" ' + INK2 + '/>' +
          '</g>' +
          /* Bọc hành lý vải vá to tướng đung đưa */
          '<g class="rig-sway" style="--ox:50%;--oy:10%;animation-duration:.7s">' +
            '<circle cx="102" cy="67" r="14.5" fill="#DFB676" ' + INK + '/>' +
            '<rect x="96" y="64" width="10" height="8" rx="1.5" fill="#B85242" ' + INK2 + '/>' +
            '<path d="M96,54 L108,54 L102,46 Z" fill="#C99B57" ' + INK2 + '/>' +
            '<path d="M93,56 Q102,62 111,56" fill="none" stroke="#7D4C25" stroke-width="2.2"/>' +
          '</g>' +
          '<path d="M53,68 Q45,67 45,61" fill="none" stroke="#241712" stroke-width="9.5" stroke-linecap="round"/>' +
          '<path d="M53,68 Q45,67 45,61" fill="none" stroke="#467E8F" stroke-width="5.5" stroke-linecap="round"/>' +
          '<circle cx="45" cy="61" r="4.8" fill="#E39E38" ' + INK2 + '/>' +
        '</g>' +
      '</g>'
    );
  }

  /* =========================================================================
     6. 4 CHƯ VỊ TIÊN PHẬT CỐ VẤN NGỰ MÂY VÀNG (Soi đường cho đoàn tiểu yêu!)
     ========================================================================= */
  function buildBoDe() {
    return svg(96, 118,
      goldenCloud(48, 102, 1) +
      '<g class="rig-idle-body">' +
        '<path d="M28,60 L68,60 L74,98 C62,102 34,102 22,98 Z" fill="#5D4794" ' + INK + '/>' +
        '<path d="M38,60 L48,76 L58,60" fill="#EFE8FA" ' + INK2 + '/>' +
        '<path d="M36,62 L48,79 L60,62" fill="none" stroke="#F8CA3E" stroke-width="2.5"/>' +
        '<rect x="30" y="76" width="36" height="5" rx="2.5" fill="#F8CA3E" ' + INK2 + '/>' +
        '<g class="rig-head">' +
          '<circle cx="48" cy="14" r="8" fill="#FFFFFF" ' + INK2 + '/>' +
          '<line x1="36" y1="14" x2="60" y2="14" stroke="#F8CA3E" stroke-width="3" stroke-linecap="round"/>' +
          mochiHead(48, 36, '#FFE2C6', '#F4C29B', 0.94, 0.94) +
          '<path d="M29,28 C31,15 65,15 67,28 C60,21 36,21 29,28 Z" fill="#FFFFFF" ' + INK2 + '/>' +
          '<path d="M36,31 Q41,28 45,32 M60,31 Q55,28 51,32" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>' +
          cuteEyes(41, 55, 37, -0.5, true) +
          '<g class="rig-sway" style="--ox:50%;--oy:10%;animation-duration:2.2s">' +
            '<path d="M36,44 C36,60 44,70 48,72 C52,70 60,60 60,44 C54,48 42,48 36,44 Z" fill="#FFFFFF" ' + INK2 + '/>' +
          '</g>' +
        '</g>' +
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
      '<g class="rig-cloud">' +
        '<path d="M24,99 C28,89 38,91 42,98 C45,88 57,88 60,98 C64,91 74,89 78,99 C68,105 34,105 24,99 Z" fill="#FF9EB5" ' + INK2 + '/>' +
        '<path d="M32,100 C38,93 45,94 51,99 C57,94 64,93 70,100 Z" fill="#FFC7D6"/>' +
      '</g>' +
      '<g class="rig-idle-body">' +
        '<circle class="rig-orb" cx="51" cy="36" r="24" fill="#FFE57F" opacity=".55"/>' +
        '<circle class="rig-orb" cx="51" cy="36" r="21" fill="none" stroke="#F8CA3E" stroke-width="2.5"/>' +
        '<path d="M30,58 L72,58 L78,96 C66,100 36,100 24,96 Z" fill="#FFFDF8" ' + INK + '/>' +
        '<path d="M34,62 Q51,74 68,62" fill="none" stroke="#F8CA3E" stroke-width="2.4"/>' +
        '<path d="M40,74 Q51,86 62,74" fill="none" stroke="#E6B325" stroke-width="2" opacity=".8"/>' +
        '<g class="rig-head">' +
          '<path d="M27,48 C25,18 37,10 51,10 C65,10 77,18 75,48 C70,56 32,56 27,48 Z" fill="#FFFDF8" ' + INK + '/>' +
          mochiHead(51, 38, '#FFE4CA', '#F5C4A0', 0.9, 0.9) +
          '<path d="M34,29 C38,18 64,18 68,29 C60,24 42,24 34,29 Z" fill="#2B1E1A"/>' +
          '<path d="M44,19 L51,12 L58,19 Z" fill="#F8CA3E" ' + INK2 + '/>' +
          '<circle cx="51" cy="31" r="1.7" fill="#E03B2F"/>' +
          cuteEyes(44.5, 57.5, 39, -1.6, false) +
          '<path d="M48,46 Q51,48.5 54,46" fill="none" stroke="#241712" stroke-width="1.8" stroke-linecap="round"/>' +
        '</g>' +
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
        '<path d="M27,60 L69,60 L75,98 C62,102 34,102 21,98 Z" fill="#5998CC" ' + INK + '/>' +
        '<path d="M39,60 L57,60 L60,99 L36,99 Z" fill="#F5FAFF" ' + INK2 + '/>' +
        '<circle cx="48" cy="82" r="6" fill="#241712"/><path d="M48,76 A6,6 0 0 1 48,88 A3,3 0 0 1 48,82 A3,3 0 0 0 48,76 Z" fill="#FFFFFF"/>' +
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
        '<g class="rig-idle-arm">' +
          '<line x1="29" y1="74" x2="18" y2="56" stroke="#8C582B" stroke-width="3.2" stroke-linecap="round"/>' +
          '<path d="M18,56 C9,50 7,62 12,74 C16,66 20,62 21,58 Z" fill="#FFFFFF" ' + INK2 + '/>' +
          '<circle cx="29" cy="74" r="4.5" fill="#FFE2C6" ' + INK2 + '/>' +
        '</g>' +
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
        '<path d="M27,60 L69,60 L75,98 C62,102 34,102 21,98 Z" fill="#23734E" ' + INK + '/>' +
        '<path d="M35,60 L48,76 L61,60" fill="#F8CA3E" ' + INK2 + '/>' +
        '<path d="M28,77 Q48,83 68,77" fill="none" stroke="#D93B2E" stroke-width="4.5" stroke-linecap="round"/>' +
        '<path d="M32,62 V96 M64,62 V96" stroke="#F8CA3E" stroke-width="2.4" opacity=".85"/>' +
        '<g class="rig-head">' +
          '<path d="M33,22 L38,8 L45,14 L48,5 L51,14 L58,8 L63,22 Z" fill="#F8CA3E" ' + INK + '/>' +
          '<circle cx="48" cy="14" r="3" fill="#E03B2F"/>' +
          mochiHead(48, 36, '#FFE0C2', '#EBB890', 0.94, 0.94) +
          '<path d="M30,27 C33,18 63,18 66,27 C58,23 38,23 30,27 Z" fill="#2B1C16"/>' +
          cuteEyes(41, 55, 36, -0.9, false) +
          '<path d="M38,44 C39,57 45,64 48,65 C51,64 57,57 58,44 C53,48 43,48 38,44 Z" fill="#2B1C16" ' + INK2 + '/>' +
        '</g>' +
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
     7. CHUYÊN GIA CHÍNH SÁCH (Slide 12 — gõ laptop liên tục)
     ========================================================================= */
  function buildChuyenGia() {
    return svg(170, 124,
      '<ellipse cx="86" cy="118" rx="68" ry="6" fill="#061C12" opacity=".45"/>' +
      '<rect x="34" y="42" width="28" height="44" rx="10" fill="#37474F" ' + INK + '/>' +
      '<g class="rig-idle-body">' +
        '<path d="M44,58 C44,53 74,53 74,58 L78,86 H40 Z" fill="#FFFFFF" ' + INK + '/>' +
        '<path d="M47,58 L59,70 L71,58 L74,86 H44 Z" fill="#2E4B3E" ' + INK2 + '/>' +
        '<g class="rig-head">' +
          '<path d="M39,28 C37,10 78,8 80,26 C81,34 77,38 74,36 C68,24 46,24 39,28 Z" fill="#2B1C16" ' + INK + '/>' +
          mochiHead(59, 36, '#FFE2C6', '#F4C29B', 0.92, 0.88) +
          '<path d="M41,25 C46,16 74,16 77,28 C68,22 50,22 41,25 Z" fill="#2B1C16" ' + INK2 + '/>' +
          cuteEyes(53, 66, 36, -1.1, false) +
          '<circle cx="53" cy="36" r="6" fill="none" stroke="#241712" stroke-width="2"/>' +
          '<circle cx="66" cy="36" r="6" fill="none" stroke="#241712" stroke-width="2"/>' +
          '<line x1="59" y1="36" x2="60" y2="36" stroke="#241712" stroke-width="2"/>' +
          '<path d="M56,44 Q60,47 64,44" fill="none" stroke="#241712" stroke-width="1.9" stroke-linecap="round"/>' +
        '</g>' +
      '</g>' +
      '<rect x="26" y="84" width="118" height="10" rx="4" fill="#C98A4B" ' + INK + '/>' +
      '<rect x="34" y="94" width="9" height="24" rx="3" fill="#9E6530" ' + INK2 + '/>' +
      '<rect x="127" y="94" width="9" height="24" rx="3" fill="#9E6530" ' + INK2 + '/>' +
      '<rect x="78" y="80" width="44" height="5" rx="2.5" fill="#B0BEC5" ' + INK2 + '/>' +
      '<path d="M116,80 L132,52 C133,50 131,48 129,48 L96,48 C94,48 92,50 91,52 L110,80 Z" fill="#CFD8DC" ' + INK + '/>' +
      '<circle cx="112" cy="64" r="4.5" fill="#2E7D57"/>' +
      '<g class="rig-type-a"><circle cx="84" cy="79" r="5" fill="#FFE2C6" ' + INK2 + '/></g>' +
      '<g class="rig-type-b"><circle cx="96" cy="79" r="5" fill="#FFE2C6" ' + INK2 + '/></g>'
    );
  }

  /* Đăng ký đủ bộ 5 thầy trò Núi Lãng Lãng + 4 Chư vị Cố vấn */
  var gorStand = buildGorillaStand();
  PX.def('ngokhong-di',    { wPx: 100, hPx: 96,  svg: buildGorillaWalk() });
  PX.def('tang-di',        { wPx: 126, hPx: 136, svg: buildFrogOnPony(true, false) });
  PX.def('batgioi-di',     { wPx: 116, hPx: 102, svg: buildLittlePigWalk() });
  PX.def('satang-di',      { wPx: 120, hPx: 102, svg: buildWeaselWalk() });

  PX.def('ngokhong-dung',  { wPx: 76,  hPx: 92,  svg: gorStand });
  PX.def('tang-dung',      { wPx: 116, hPx: 130, svg: buildFrogOnPony(false, true) });
  PX.def('batgioi-dung',   { wPx: 88,  hPx: 94,  svg: buildLittlePigStand() });
  PX.def('satang-dung',    { wPx: 78,  hPx: 92,  svg: buildWeaselStand() });

  PX.def('tang-chibi',     { wPx: 82,  hPx: 126, svg: buildFrogMonkStand() });
  PX.def('ngokhong-chibi', { wPx: 86,  hPx: 108, svg: gorStand });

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
