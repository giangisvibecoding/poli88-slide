/* Nhân vật hoạt hình 2D phong cách thủy mặc quốc phong Thượng Hải (上美影)
   theo phim "Tiểu Yêu Quái Núi Lãng Lãng" (《浪浪山小妖怪》 / Nobody):
   - 猩猩怪 Tinh Tinh Quái (Khỉ Đột Tinh · vai Ngộ Không): to lớn vạm vỡ, lông đen xù, mặt khỉ đột rụt rè hướng nội, vòng kim cô lệch cắm lông trĩ, váy hổ vá, gậy gỗ sắt thô
   - 小猪妖 Tiểu Trư Yêu (Heo Rừng Nhỏ · vai Bát Giới): thấp tròn, bờm lông đen dựng xù, tai to bè, mõm heo dẹt & đôi nanh trắng cong, áo vải đỏ ngũ hành, hồ lô xanh lá mẹ cho, đinh ba sắt sứt răng
   - 蛤蟆精 Cáp Mô Tinh (Cóc Tinh · vai Đường Tăng): lùn mập đầu dẹt rộng, mắt cóc lồi mí cụp khôn ngoan, miệng rộng ngang má, mũ Tỳ Lư giấy lệch, cà sa đỏ vàng rộng thùng thình, thẻ gỗ 9981, thiền trượng cong
   - 草根老白马 Lão Bạch Mã (Thành viên thứ 5): ngựa trắng già dáng hơi võng lưng, nét thủy mặc xám ấm, mắt lim dim hiền khô, bờm rơm rối, yên vải vá
   - 黄鼠狼精 Hoàng Thử Lang Tinh (Chồn Vàng Tinh · vai Sa Tăng): gầy còm khom lưng, mõm nhọn lanh lợi, mắt nhỏ tinh anh, râu giả buộc dây qua tai, đuôi vàng xù dài, gùi hành lý khổng lồ vá chằng chịt, nguyệt nha sạn mộc
   Cùng 4 Chư vị Tiên Phật Cố vấn ngự mây vàng & Chuyên gia chính sách. */
(function () {
  var INK = 'stroke="#231D19" stroke-width="2.35" stroke-linecap="round" stroke-linejoin="round"';
  var INK2 = 'stroke="#28211C" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"';
  var INKF = 'stroke="#2E2620" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"';

  function svg(w, h, inner) {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" width="100%" height="100%" overflow="visible">' + inner + '</svg>';
  }

  /* Giữ lại hàm phụ cho 4 vị Tiên Phật Cố vấn & Chuyên gia bàn làm việc */
  function mochiHead(cx, cy, fill, shade, sx, sy) {
    sx = sx || 1; sy = sy || 1;
    return '<g transform="translate(' + cx + ',' + cy + ') scale(' + sx + ',' + sy + ')">' +
      '<path d="M-20,-6 C-20,-22 20,-22 20,-6 C22,3 24,11 16,17 C9,21 -9,21 -16,17 C-24,11 -22,3 -20,-6 Z" fill="' + fill + '" ' + INK + '/>' +
      (shade ? '<path d="M-19,5 C-19,15 -9,19 0,19 C9,19 19,15 19,5 C15,13 7,15 0,15 C-7,15 -15,13 -19,5 Z" fill="' + shade + '" opacity=".55"/>' : '') +
      '</g>';
  }

  function cuteEyes(lx, rx, y, delay, happy) {
    var d = delay ? ' style="animation-delay:' + delay + 's"' : '';
    var blush = '<ellipse cx="' + (lx - 5) + '" cy="' + (y + 5.5) + '" rx="4.2" ry="2.2" fill="#E88B84" opacity=".42"/>' +
                '<ellipse cx="' + (rx + 5) + '" cy="' + (y + 5.5) + '" rx="4.2" ry="2.2" fill="#E88B84" opacity=".42"/>';
    if (happy) {
      return blush + '<g class="rig-blink"' + d + '>' +
        '<path d="M' + (lx - 4) + ' ' + (y + 1) + ' Q' + lx + ' ' + (y - 4.5) + ' ' + (lx + 4) + ' ' + (y + 1) + '" fill="none" stroke="#231D19" stroke-width="2.5" stroke-linecap="round"/>' +
        '<path d="M' + (rx - 4) + ' ' + (y + 1) + ' Q' + rx + ' ' + (y - 4.5) + ' ' + (rx + 4) + ' ' + (y + 1) + '" fill="none" stroke="#231D19" stroke-width="2.5" stroke-linecap="round"/>' +
        '</g>';
    }
    return blush + '<g class="rig-blink"' + d + '>' +
      '<ellipse cx="' + lx + '" cy="' + y + '" rx="3.1" ry="3.8" fill="#231D19"/>' +
      '<circle cx="' + (lx - 1) + '" cy="' + (y - 1.2) + '" r="1.2" fill="#FFFDF7"/>' +
      '<ellipse cx="' + rx + '" cy="' + y + '" rx="3.1" ry="3.8" fill="#231D19"/>' +
      '<circle cx="' + (rx - 1) + '" cy="' + (y - 1.2) + '" r="1.2" fill="#FFFDF7"/>' +
      '</g>';
  }

  function goldenCloud(cx, cy, s) {
    s = s || 1;
    return '<g transform="translate(' + cx + ',' + cy + ') scale(' + s + ')"><g class="rig-cloud">' +
      '<path d="M-36,4 C-40,-4 -30,-11 -21,-8 C-17,-16 -3,-18 4,-11 C13,-16 26,-12 27,-4 C36,-5 41,2 35,9 C29,15 16,14 9,12 C2,16 -10,16 -17,12 C-27,15 -38,11 -36,4 Z" fill="#FBE59B" ' + INK + '/>' +
      '<path d="M-31,6 C-26,11 -16,11 -9,9 C-2,13 9,12 16,9 C23,11 31,9 33,4 C28,8 21,8 15,6 C8,9 -2,9 -9,6 C-16,8 -25,8 -31,6 Z" fill="#DDA934" opacity=".72"/>' +
      '<path d="M-20,0 C-16,-4 -10,-3 -10,1 C-10,4 -15,5 -16,2 M10,-1 C14,-5 20,-3 19,1 C18,4 14,4 13,2" fill="none" stroke="#B57B1C" stroke-width="1.6" stroke-linecap="round"/>' +
      '</g></g>';
  }

  /* =========================================================================
     1. TINH TINH QUÁI (猩猩怪 · Khỉ Đột Tinh vai Ngộ Không)
        Cao lớn vạm vỡ nhất nhóm, vai gù xù lông mực đen, mặt khỉ đột xám nâu,
        mắt nhỏ rụt rè chân mày bát tự ("社恐小哭包"), vòng kim cô tự chế + 2 lông trĩ,
        áo vàng chật vá, váy hổ vằn mực đen & gậy gỗ sắt thô nặng.
     ========================================================================= */
  var GOR_DEFS =
    '<defs>' +
      '<linearGradient id="ll-gor-fur" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#3E3835"/><stop offset="55%" stop-color="#292422"/><stop offset="100%" stop-color="#191615"/></linearGradient>' +
      '<linearGradient id="ll-gor-face" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#766A61"/><stop offset="55%" stop-color="#5E534B"/><stop offset="100%" stop-color="#473E38"/></linearGradient>' +
      '<linearGradient id="ll-gor-vest" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#D9AE4E"/><stop offset="100%" stop-color="#A87E29"/></linearGradient>' +
      '<linearGradient id="ll-gor-tiger" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#E3A53B"/><stop offset="100%" stop-color="#B0721B"/></linearGradient>' +
      '<linearGradient id="ll-gor-wood" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#7D522E"/><stop offset="55%" stop-color="#5B391E"/><stop offset="100%" stop-color="#3E2512"/></linearGradient>' +
    '</defs>';

  function gorillaHead(cx, cy, delay, faceLeft) {
    var d = delay ? ' style="animation-delay:' + delay + 's"' : '';
    var dir = faceLeft ? -1 : 1;
    return '<g transform="translate(' + cx + ',' + cy + ') scale(' + dir + ',1)"><g class="rig-head">' +
      /* 2 cọng lông gà trĩ dài cong phất phơ cắm lệch trên đầu */
      '<g transform="translate(-3,-21)"><g class="rig-sway" style="--ox:88%;--oy:90%;animation-duration:1.3s">' +
        '<path d="M0,0 C-10,-16 -28,-22 -40,-10 C-30,-13 -15,-10 -2,3 Z" fill="#C94532" ' + INK2 + '/>' +
        '<path d="M3,-2 C-4,-20 -20,-30 -35,-23 C-23,-23 -10,-16 1,2 Z" fill="#E3AD42" ' + INK2 + '/>' +
        '<path d="M-24,-18 L-28,-13 M-15,-14 L-18,-9" stroke="#231D19" stroke-width="1.2" opacity=".7"/>' +
      '</g></g>' +
      /* Tai khỉ đột nhỏ áp sát */
      '<ellipse cx="-24" cy="2" rx="4.6" ry="6.2" fill="#524842" ' + INK2 + '/>' +
      '<ellipse cx="22" cy="2" rx="4.4" ry="5.8" fill="#524842" ' + INK2 + '/>' +
      /* Đầu khỉ đột lông đen xù có chỏm đỉnh & tua lông nét bút lông */
      '<path d="M-22,-3 C-25,-16 -17,-25 -8,-24 L-4,-29 L1,-24 L7,-28 L10,-23 C19,-22 25,-13 22,-2 C25,7 22,17 14,21 C5,24 -7,24 -15,20 C-23,16 -26,7 -22,-3 Z" fill="url(#ll-gor-fur)" ' + INK + '/>' +
      /* Mặt da khỉ đột nâu xám sẫm, gờ mày nhô và mõm rộng đặc trưng */
      '<path d="M-15,-7 C-16,-14 -6,-16 1,-13 C8,-16 18,-13 18,-5 C20,3 19,15 11,19 C3,22 -7,21 -14,17 C-19,12 -18,1 -15,-7 Z" fill="url(#ll-gor-face)" ' + INK2 + '/>' +
      /* Bóng gờ xương mày nhô rậm đặc trưng khỉ đột */
      '<path d="M-15,-5 Q-6,-10 2,-7 Q10,-10 18,-4 Q10,-2 2,-4 Q-6,-2 -15,-5 Z" fill="#322B27" opacity=".78"/>' +
      /* Đôi mắt nhỏ rụt rè hướng nội + đôi mày bát tự lo âu (社恐小哭包) */
      '<g class="rig-blink"' + d + '>' +
        '<ellipse cx="-5.5" cy="-0.5" rx="3.3" ry="3.4" fill="#F2EBD9" stroke="#231D19" stroke-width="1.3"/>' +
        '<circle cx="-4.6" cy="-0.2" r="1.75" fill="#1F1A17"/>' +
        '<ellipse cx="9.5" cy="-0.5" rx="3.2" ry="3.4" fill="#F2EBD9" stroke="#231D19" stroke-width="1.3"/>' +
        '<circle cx="10.3" cy="-0.2" r="1.75" fill="#1F1A17"/>' +
      '</g>' +
      '<path d="M-11,-5.5 Q-6,-8.5 -1.5,-7 M14,-5.5 Q9.5,-8.5 5.5,-7" fill="none" stroke="#1E1815" stroke-width="2.1" stroke-linecap="round"/>' +
      /* Sống mũi dẹt rộng & 2 lỗ mũi khỉ đột rõ nét */
      '<path d="M-4,7.5 C-4,3.5 9,3.5 9,7.5 C9.5,10 6.5,11 2.5,11 C-1.5,11 -4.5,10 -4,7.5 Z" fill="#4B423C" ' + INKF + '/>' +
      '<ellipse cx="-0.5" cy="7.8" rx="1.6" ry="1.2" fill="#1E1815"/>' +
      '<ellipse cx="5.5" cy="7.8" rx="1.6" ry="1.2" fill="#1E1815"/>' +
      /* Miệng hơi mím rụt rè nhút nhát */
      '<path d="M-6,15 Q2.5,13 10.5,15.5" fill="none" stroke="#231D19" stroke-width="1.9" stroke-linecap="round"/>' +
      '<path d="M-1,18.2 Q2.5,19.4 6,18.2" fill="none" stroke="#362E2A" stroke-width="1.1" opacity=".7"/>' +
      /* Vòng kim cô bằng đồng tự chế hơi lệch trên trán lông xù */
      '<g transform="rotate(-7)">' +
        '<path d="M-21,-13 Q1,-20 22,-12" fill="none" stroke="#231D19" stroke-width="5.2" stroke-linecap="round"/>' +
        '<path d="M-21,-13 Q1,-20 22,-12" fill="none" stroke="#E0AC3A" stroke-width="2.7" stroke-linecap="round"/>' +
        '<circle cx="-1" cy="-16.5" r="3" fill="none" stroke="#E0AC3A" stroke-width="1.8"/>' +
        '<circle cx="4.5" cy="-16.2" r="3" fill="none" stroke="#E0AC3A" stroke-width="1.8"/>' +
      '</g>' +
    '</g></g>';
  }

  function buildGorillaStand() {
    return svg(124, 138,
      GOR_DEFS +
      '<ellipse class="rig-shadow" cx="56" cy="131" rx="36" ry="6" fill="#0E2419"/>' +
      /* Đôi chân khỉ đột ngắn chắc hơi vòng kiềng */
      '<path d="M33,100 C29,109 30,119 32,126 L47,126 C49,118 49,108 47,100 Z" fill="url(#ll-gor-fur)" ' + INK + '/>' +
      '<path d="M27,123 C27,119 48,119 49,125 C49,130 27,130 27,123 Z" fill="#4A413B" ' + INK + '/>' +
      '<path d="M62,100 C61,109 62,118 64,126 L79,126 C81,118 82,109 78,100 Z" fill="url(#ll-gor-fur)" ' + INK + '/>' +
      '<path d="M62,123 C63,119 84,119 84,125 C84,130 62,130 62,123 Z" fill="#4A413B" ' + INK + '/>' +
      '<g class="rig-idle-body">' +
        /* Khăn vải đỏ rách buộc cổ bay nhẹ sau lưng */
        '<g transform="translate(27,54)"><g class="rig-sway" style="--ox:92%;--oy:25%;animation-duration:1.5s">' +
          '<path d="M0,0 C-14,3 -22,12 -24,22 L-16,19 L-12,24 C-6,18 0,12 4,6 Z" fill="#B5372A" ' + INK2 + '/>' +
        '</g></g>' +
        /* Tấm lưng & bờ vai gù to đồ sộ lông mực xù (tạo dáng vạm vỡ khác hẳn nhóm!) */
        '<path d="M19,56 C16,36 31,26 56,26 C81,26 96,36 93,58 L96,63 L91,68 C91,82 86,96 81,103 L31,103 C26,96 20,82 20,67 L16,62 Z" fill="url(#ll-gor-fur)" ' + INK + '/>' +
        /* Nét chải lông thủy mặc trên vai ngực */
        '<path d="M24,47 Q32,43 38,47 M75,46 Q83,42 88,48 M28,60 L23,64 M84,59 L89,64" fill="none" stroke="#4D4540" stroke-width="1.4" stroke-linecap="round" opacity=".65"/>' +
        /* Áo gi-lê vàng chật ních mặc tạm trên bộ ngực lông đen to đùng */
        '<path d="M35,54 C46,57 66,57 77,54 L80,82 L32,82 Z" fill="url(#ll-gor-vest)" ' + INK2 + '/>' +
        '<path d="M56,56 V82" stroke="#7A561A" stroke-width="1.5" stroke-dasharray="4 3"/>' +
        '<path d="M36,64 L44,64 M68,66 L76,66" stroke="#7A561A" stroke-width="1.3" opacity=".7"/>' +
        /* Khăn cổ đỏ buộc thắt nút */
        '<path d="M34,53 Q56,64 78,53 Q68,61 56,62 Q44,61 34,53 Z" fill="#B5372A" ' + INK2 + '/>' +
        /* Váy da hổ chắp vá vằn mực đen quấn hông to */
        '<path d="M29,82 H83 L87,106 L76,103 L67,108 L56,104 L45,108 L36,103 L25,106 Z" fill="url(#ll-gor-tiger)" ' + INK + '/>' +
        '<path d="M32,89 Q40,91 45,88 M58,90 Q66,93 74,89 M36,98 Q46,101 52,97 M64,98 Q74,100 81,96" fill="none" stroke="#241C16" stroke-width="2.6" stroke-linecap="round"/>' +
        '<rect x="33" y="92" width="11" height="9" rx="1.5" fill="#C47432" ' + INKF + '/>' +
        '<path d="M36,94 L41,99 M41,94 L36,99" stroke="#F4E2B6" stroke-width="1.1"/>' +
        /* Đai vải đỏ buộc ngang bụng */
        '<path d="M28,80 Q56,86 84,80 L84,86 Q56,91 28,86 Z" fill="#A63226" ' + INK2 + '/>' +
        /* Cánh tay trái lông xù dài to rụt rè khoanh bên hông */
        '<path d="M24,52 C10,64 9,85 21,98 C25,102 32,100 33,95 C24,86 24,72 31,61 Z" fill="url(#ll-gor-fur)" ' + INK + '/>' +
        '<path d="M23,93 C28,91 34,94 33,100 C31,105 23,105 21,100 Z" fill="#594F48" ' + INK2 + '/>' +
        /* Đầu khỉ đột thụt thấp vào giữa 2 vai gù đồ sộ */
        gorillaHead(56, 42, -0.4, false) +
        /* Tay phải to khỏe cầm cây gậy gỗ thô quấn đai đồng xỉn */
        '<g class="rig-idle-arm">' +
          /* Gậy gỗ sắt thô mộc, đầu hơi to */
          '<path d="M101,16 C105,15 111,16 112,19 L109,128 C108,131 102,131 101,128 L99,19 Z" fill="url(#ll-gor-wood)" ' + INK + '/>' +
          '<path d="M104,35 V68 M107,82 V110" stroke="#362010" stroke-width="1.2" opacity=".6"/>' +
          '<path d="M99,22 H112 V34 H99 Z M100,111 H110 V122 H100 Z" fill="#C99835" ' + INK2 + '/>' +
          '<path d="M111,42 L117,36" stroke="#231D19" stroke-width="2.4" stroke-linecap="round"/>' +
          '<path d="M116,35 C120,30 124,33 121,38 C118,40 115,38 116,35 Z" fill="#5B8F4C" ' + INKF + '/>' +
          /* Cánh tay phải gồng nhẹ giữ gậy */
          '<path d="M87,53 C98,62 104,74 103,86 L93,86 C93,75 88,67 80,62 Z" fill="url(#ll-gor-fur)" ' + INK + '/>' +
          '<path d="M97,81 C104,79 112,82 111,88 C110,94 101,94 97,90 Z" fill="#594F48" ' + INK2 + '/>' +
        '</g>' +
      '</g>'
    );
  }

  function buildGorillaWalk() {
    return svg(144, 140,
      GOR_DEFS +
      '<ellipse class="rig-walk-shd" cx="68" cy="133" rx="38" ry="6" fill="#0E2419"/>' +
      /* Chân bước lạch bạch gù vai tiến sang trái */
      '<g class="rig-leg-b">' +
        '<path d="M74,100 C73,110 75,119 77,127 L91,127 C92,118 91,109 88,100 Z" fill="#1F1B19" ' + INK + '/>' +
        '<path d="M71,124 C71,120 91,120 92,126 C92,131 71,131 71,124 Z" fill="#3C3530" ' + INK + '/>' +
      '</g>' +
      '<g class="rig-leg-a">' +
        '<path d="M51,100 C49,110 50,119 52,127 L66,127 C68,118 67,109 65,100 Z" fill="url(#ll-gor-fur)" ' + INK + '/>' +
        '<path d="M45,124 C45,120 66,120 67,126 C67,131 45,131 45,124 Z" fill="#4A413B" ' + INK + '/>' +
      '</g>' +
      '<g class="rig-walk-body">' +
        /* Khăn đỏ rách bay về sau bên phải */
        '<g transform="translate(94,54)"><g class="rig-sway" style="--ox:10%;--oy:45%;animation-duration:.8s">' +
          '<path d="M0,0 C15,-4 28,2 34,-4 L29,5 L33,10 C22,12 12,11 0,8 Z" fill="#B5372A" ' + INK2 + '/>' +
        '</g></g>' +
        /* Tay sau vung nhẹ */
        '<g class="rig-arm-b">' +
          '<path d="M90,56 C102,68 106,84 100,97 L90,94 C94,83 92,72 84,64 Z" fill="#231F1D" ' + INK + '/>' +
          '<circle cx="94" cy="97" r="6.2" fill="#4E453F" ' + INK2 + '/>' +
        '</g>' +
        /* Thân lưng gù đồ sộ hơi chúi sang trái */
        '<path d="M40,56 C38,34 55,25 76,27 C96,29 106,42 103,64 C102,80 96,95 90,103 L44,103 C38,94 37,76 40,56 Z" fill="url(#ll-gor-fur)" ' + INK + '/>' +
        '<path d="M46,56 C58,59 77,58 88,54 L90,82 L44,82 Z" fill="url(#ll-gor-vest)" ' + INK2 + '/>' +
        /* Váy da hổ vằn mực đen */
        '<path d="M42,82 H93 L97,106 L86,103 L76,108 L65,103 L54,108 L45,103 L38,106 Z" fill="url(#ll-gor-tiger)" ' + INK + '/>' +
        '<path d="M46,90 Q56,92 63,89 M72,90 Q81,93 89,89 M50,99 Q60,101 68,97 M76,98 Q85,100 92,96" fill="none" stroke="#241C16" stroke-width="2.5" stroke-linecap="round"/>' +
        '<path d="M41,80 Q68,86 94,80 L94,86 Q68,91 41,86 Z" fill="#A63226" ' + INK2 + '/>' +
        /* Đầu khỉ đột hướng sang trái rụt rè */
        gorillaHead(62, 43, -1.1, true) +
        /* Tay trước vác cây gậy gỗ sắt nặng chéo vai */
        '<g class="rig-arm-a" style="transform-origin:56% 50%">' +
          '<g transform="translate(69,67) rotate(-22)">' +
            '<path d="M-62,-5 L58,-4 C61,-4 62,4 58,4 L-62,5 C-66,5 -66,-5 -62,-5 Z" fill="url(#ll-gor-wood)" ' + INK + '/>' +
            '<rect x="-56" y="-5.4" width="13" height="10.8" rx="2" fill="#C99835" ' + INK2 + '/>' +
            '<rect x="38" y="-4.8" width="13" height="9.6" rx="2" fill="#C99835" ' + INK2 + '/>' +
            '<path d="M58,-4 C64,-10 68,-6 64,-1 Z" fill="#5B8F4C" ' + INKF + '/>' +
          '</g>' +
          '<path d="M62,62 C51,68 46,75 48,81 L58,79 C58,75 62,70 69,67 Z" fill="url(#ll-gor-fur)" ' + INK + '/>' +
          '<circle cx="49" cy="74" r="6.4" fill="#594F48" ' + INK2 + '/>' +
        '</g>' +
      '</g>'
    );
  }

  /* =========================================================================
     2. TIỂU TRƯ YÊU (小猪妖 · Heo Rừng Nhỏ vai Bát Giới — nhân vật chính!)
        Thấp tròn mũm mĩm, KHÔNG đội mũ đen: chỏm bờm lông heo rừng đen dựng đứng
        (có vài sợi hơi xơ vì từng bị đem cọ nồi!), đôi tai heo to bè vẫy rộng,
        mõm heo dẹt nhô & 2 CHIẾC RĂNG NANH TRẮNG CONG RÕ RỆT,
        áo vải đỏ ngũ hành (赤色), hồ lô nước XANH LÁ (绿葫芦) mẹ cho, đinh ba sắt sứt răng!
     ========================================================================= */
  var PIG_DEFS =
    '<defs>' +
      '<linearGradient id="ll-pig-skin" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#C2A096"/><stop offset="60%" stop-color="#A6867C"/><stop offset="100%" stop-color="#876A61"/></linearGradient>' +
      '<linearGradient id="ll-pig-snout" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#E2B2A6"/><stop offset="100%" stop-color="#C28D82"/></linearGradient>' +
      '<linearGradient id="ll-pig-tunic" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#C24334"/><stop offset="65%" stop-color="#9E3124"/><stop offset="100%" stop-color="#7D2319"/></linearGradient>' +
      '<linearGradient id="ll-pig-gourd" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#84BD73"/><stop offset="55%" stop-color="#5B944E"/><stop offset="100%" stop-color="#3E6B34"/></linearGradient>' +
    '</defs>';

  function littlePigHead(cx, cy, delay, faceLeft) {
    var d = delay ? ' style="animation-delay:' + delay + 's"' : '';
    var dir = faceLeft ? -1 : 1;
    return '<g transform="translate(' + cx + ',' + cy + ') scale(' + dir + ',1)"><g class="rig-head">' +
      /* Tai trái phía xa to bè nhọn */
      '<g transform="translate(-17,-5)"><g class="rig-ear-l">' +
        '<path d="M0,0 C-14,-12 -22,-4 -20,8 C-16,13 -7,12 1,6 Z" fill="#9E7E75" ' + INK + '/>' +
        '<path d="M-2,2 C-11,-4 -15,0 -14,6 C-11,8 -5,8 -1,5 Z" fill="#CFA197"/>' +
      '</g></g>' +
      /* Tai phải phía gần to bè */
      '<g transform="translate(15,-6)"><g class="rig-ear-r">' +
        '<path d="M0,0 C13,-13 21,-5 19,7 C15,12 6,11 -1,5 Z" fill="#AD8D83" ' + INK + '/>' +
        '<path d="M2,2 C10,-4 14,0 13,6 C10,8 4,8 1,5 Z" fill="#D4A69C"/>' +
      '</g></g>' +
      /* Bờm lông gai heo rừng đen nhánh đặc trưng dựng đứng (có sợi hơi gãy xơ!) */
      '<path d="M-15,-12 L-19,-22 L-11,-17 L-11,-28 L-4,-19 L0,-31 L5,-20 L10,-26 L11,-17 L16,-21 L14,-11 Z" fill="#1F1B19" ' + INK2 + '/>' +
      /* Đầu heo rừng bầu bĩnh nét vẽ tay */
      '<path d="M-18,-5 C-19,-18 15,-19 18,-5 C21,4 20,15 11,19 C3,22 -9,21 -16,16 C-22,11 -21,2 -18,-5 Z" fill="url(#ll-pig-skin)" ' + INK + '/>' +
      /* Nét lông lởm chởm ở má heo rừng */
      '<path d="M-18,7 L-22,9 M-17,11 L-20,14" stroke="#231D19" stroke-width="1.5" stroke-linecap="round"/>' +
      /* Đôi mắt chân chất kiên định + lông mày mực đậm (KHÔNG sparkle anime!) */
      '<g class="rig-blink"' + d + '>' +
        '<ellipse cx="-4.5" cy="-3.5" rx="2.7" ry="3.3" fill="#1F1917"/>' +
        '<circle cx="-5.3" cy="-4.6" r="0.85" fill="#F6EFE2"/>' +
        '<ellipse cx="10.5" cy="-3.5" rx="2.6" ry="3.3" fill="#1F1917"/>' +
        '<circle cx="9.8" cy="-4.6" r="0.85" fill="#F6EFE2"/>' +
      '</g>' +
      '<path d="M-9.5,-9 Q-4.5,-11.5 -0.5,-8.5 M6.5,-8.5 Q10.5,-11.5 14.5,-8.5" fill="none" stroke="#1E1815" stroke-width="2.2" stroke-linecap="round"/>' +
      /* Mõm heo rừng dẹt nhô rõ về trước */
      '<path d="M-3,3 C-3,-1 15,-1 16,5 C17,11 12,14 4,14 C-2,14 -5,10 -3,3 Z" fill="url(#ll-pig-snout)" ' + INK2 + '/>' +
      '<ellipse cx="2.5" cy="6.2" rx="1.5" ry="2.2" fill="#3B231E"/>' +
      '<ellipse cx="9.5" cy="6.2" rx="1.5" ry="2.2" fill="#3B231E"/>' +
      /* Miệng cương nghị & 2 CHIẾC RĂNG NANH TRẮNG CONG VÚT ĐẶC TRƯNG TIỂU TRƯ YÊU! */
      '<path d="M-7,13.5 Q3.5,17.5 13,13.5" fill="none" stroke="#231D19" stroke-width="2" stroke-linecap="round"/>' +
      '<path d="M-7.5,14 C-11.5,11.5 -12.5,6.5 -9.5,3.5 C-8.2,7.5 -6.2,10.5 -3.5,13.5 Z" fill="#FAF4E3" ' + INK2 + '/>' +
      '<path d="M12,13.8 C16.5,11.8 18.2,7 16,3.8 C14.2,7.5 12,10.5 9,13.5 Z" fill="#FAF4E3" ' + INK2 + '/>' +
    '</g></g>';
  }

  /* Hồ lô nước XANH LÁ (绿葫芦) mẹ dặn uống đủ nước */
  function greenGourd(x, y) {
    return '<g transform="translate(' + x + ',' + y + ')"><g class="rig-sway" style="--ox:50%;--oy:8%;animation-duration:1.3s">' +
      '<path d="M0,-10 C1,-13 4,-13 5,-11" fill="none" stroke="#4D351E" stroke-width="2" stroke-linecap="round"/>' +
      '<path d="M0,-9 C4,-9 5.5,-5 3.8,-1.5 C7,0.5 8.5,5.5 6,9.5 C3.5,12.5 -3.5,12.5 -6,9.5 C-8.5,5.5 -7,0.5 -3.8,-1.5 C-5.5,-5 -4,-9 0,-9 Z" fill="url(#ll-pig-gourd)" ' + INK2 + '/>' +
      '<path d="M-4.2,-1.5 Q0,0.5 4.2,-1.5" fill="none" stroke="#C43B2B" stroke-width="2.1" stroke-linecap="round"/>' +
      '<path d="M-3,3 C-4,6 -2.5,8.5 0,9" fill="none" stroke="#B7E0A6" stroke-width="1.2" opacity=".65" stroke-linecap="round"/>' +
    '</g></g>';
  }

  /* Đinh ba sắt SỨT RĂNG (缺口钉耙 — 1 răng giữa gãy cụt đặc trưng!) */
  function notchedRakeHead(x, y, rot) {
    return '<g transform="translate(' + x + ',' + y + ') rotate(' + rot + ')">' +
      '<path d="M-15,0 C-15,-7 15,-7 15,0 L14,10 L10,2 L7,10 L3,2 L1,5 L-2,2 L-6,10 L-9,2 L-13,10 Z" fill="#8A9194" ' + INK2 + '/>' +
      '<path d="M-12,-2 H12" stroke="#535A5E" stroke-width="1.3"/>' +
    '</g>';
  }

  function buildLittlePigStand() {
    return svg(110, 108,
      PIG_DEFS +
      '<ellipse class="rig-shadow" cx="48" cy="102" rx="26" ry="5" fill="#0E2419"/>' +
      /* Quần vải thô tối màu + xà cạp quấn chân + giày cỏ */
      '<path d="M33,80 L31,95 H43 L44,80 Z" fill="#4B4643" ' + INK + '/>' +
      '<path d="M32,89 L43,92 M32,93 L43,95" stroke="#B59F7A" stroke-width="1.5"/>' +
      '<ellipse cx="37" cy="98" rx="7.5" ry="4.2" fill="#3A2F28" ' + INK + '/>' +
      '<path d="M52,80 L53,95 H65 L63,80 Z" fill="#4B4643" ' + INK + '/>' +
      '<path d="M53,89 L64,92 M53,93 L64,95" stroke="#B59F7A" stroke-width="1.5"/>' +
      '<ellipse cx="59" cy="98" rx="7.5" ry="4.2" fill="#3A2F28" ' + INK + '/>' +
      '<g class="rig-idle-body">' +
        /* Cánh tay trái */
        '<path d="M27,60 C18,67 19,78 26,83" fill="none" stroke="#231D19" stroke-width="9.5" stroke-linecap="round"/>' +
        '<path d="M27,60 C18,67 19,78 26,83" fill="none" stroke="#A6867C" stroke-width="5.2" stroke-linecap="round"/>' +
        /* Thân tròn mặc ÁO VẢI ĐỎ NGŨ HÀNH (赤色粗布坎肩) */
        '<path d="M26,56 C26,51 70,51 70,56 L73,83 C62,88 34,88 23,83 Z" fill="url(#ll-pig-tunic)" ' + INK + '/>' +
        /* Cổ áo vải gai thô bên trong */
        '<path d="M38,53 L48,64 L58,53" fill="#DDD0B6" ' + INK2 + '/>' +
        /* Miếng vá khâu tay trên vạt áo đỏ */
        '<rect x="53" y="66" width="11" height="9" rx="1.5" fill="#8C4838" ' + INKF + '/>' +
        '<path d="M55,69 L62,69 M55,73 L62,73" stroke="#E8D8B8" stroke-width="1"/>' +
        /* Dây thừng gai buộc bụng */
        '<path d="M24,75 Q48,82 72,75" fill="none" stroke="#231D19" stroke-width="5.2" stroke-linecap="round"/>' +
        '<path d="M24,75 Q48,82 72,75" fill="none" stroke="#C4AB7E" stroke-width="3" stroke-dasharray="5 2" stroke-linecap="round"/>' +
        /* Hồ lô nước xanh lá mẹ trao */
        greenGourd(25, 81) +
        /* Đầu Tiểu Trư Yêu */
        littlePigHead(48, 36, -0.7, false) +
        /* Tay phải cầm Đinh Ba Sắt Sứt Răng */
        '<g class="rig-idle-arm">' +
          '<path d="M87,24 Q89,60 86,99" fill="none" stroke="#231D19" stroke-width="6.5" stroke-linecap="round"/>' +
          '<path d="M87,24 Q89,60 86,99" fill="none" stroke="#7E5430" stroke-width="3.6" stroke-linecap="round"/>' +
          notchedRakeHead(87, 22, 0) +
          '<path d="M68,60 Q78,66 86,62" fill="none" stroke="#231D19" stroke-width="9.5" stroke-linecap="round"/>' +
          '<path d="M68,60 Q78,66 86,62" fill="none" stroke="#A6867C" stroke-width="5.2" stroke-linecap="round"/>' +
          '<circle cx="87" cy="62" r="4.6" fill="#A6867C" ' + INK2 + '/>' +
        '</g>' +
      '</g>'
    );
  }

  function buildLittlePigWalk() {
    return svg(132, 110,
      PIG_DEFS +
      '<ellipse class="rig-walk-shd" cx="60" cy="104" rx="28" ry="5" fill="#0E2419"/>' +
      '<g class="rig-leg-b"><path d="M63,80 L64,96 H75 L74,80 Z" fill="#3B3734" ' + INK + '/><ellipse cx="69" cy="99" rx="7.5" ry="4.2" fill="#2E251F" ' + INK + '/></g>' +
      '<g class="rig-leg-a"><path d="M46,80 L45,96 H57 L58,80 Z" fill="#4B4643" ' + INK + '/><ellipse cx="50" cy="99" rx="7.5" ry="4.2" fill="#3A2F28" ' + INK + '/></g>' +
      '<g class="rig-walk-body">' +
        '<g class="rig-arm-b"><path d="M75,62 Q86,70 84,81" fill="none" stroke="#231D19" stroke-width="9" stroke-linecap="round"/><path d="M75,62 Q86,70 84,81" fill="none" stroke="#96776E" stroke-width="5" stroke-linecap="round"/></g>' +
        /* Áo vải đỏ ngũ hành bước hăng hái */
        '<path d="M39,56 C39,51 81,51 81,56 L84,83 C73,88 47,88 36,83 Z" fill="url(#ll-pig-tunic)" ' + INK + '/>' +
        '<path d="M51,53 L59,63 L68,53" fill="#DDD0B6" ' + INK2 + '/>' +
        '<path d="M37,76 Q60,83 83,76" fill="none" stroke="#231D19" stroke-width="5.2" stroke-linecap="round"/>' +
        '<path d="M37,76 Q60,83 83,76" fill="none" stroke="#C4AB7E" stroke-width="3" stroke-dasharray="5 2" stroke-linecap="round"/>' +
        /* Hồ lô xanh lá đung đưa bên hông */
        greenGourd(81, 82) +
        /* Đầu Tiểu Trư Yêu hướng sang trái */
        littlePigHead(58, 36, -1.9, true) +
        /* Tay vác Đinh Ba Sắt Sứt Răng chéo vai */
        '<g class="rig-arm-a" style="transform-origin:48% 58%">' +
          '<g transform="translate(72,56) rotate(-18)">' +
            '<path d="M-46,0 Q0,-2 48,0" fill="none" stroke="#231D19" stroke-width="6.2" stroke-linecap="round"/>' +
            '<path d="M-46,0 Q0,-2 48,0" fill="none" stroke="#7E5430" stroke-width="3.4" stroke-linecap="round"/>' +
            notchedRakeHead(49, -1, 90) +
          '</g>' +
          '<path d="M51,64 Q44,62 45,58" fill="none" stroke="#231D19" stroke-width="9" stroke-linecap="round"/>' +
          '<path d="M51,64 Q44,62 45,58" fill="none" stroke="#A6867C" stroke-width="5" stroke-linecap="round"/>' +
          '<circle cx="45" cy="59" r="4.6" fill="#A6867C" ' + INK2 + '/>' +
        '</g>' +
      '</g>'
    );
  }

  /* =========================================================================
     3 & 4. CÁP MÔ TINH (蛤蟆精 · Cóc Tinh vai Đường Tăng)
            + LÃO BẠCH MÃ (草根老白马 · Ngựa trắng già thủy mặc — Thành viên thứ 5!)
        Cóc tinh lùn mập, bụng phệ hơi gù, đầu cóc DẸT RỘNG NGANG, mắt cóc lồi mí cụp
        khôn ngoan, miệng rộng ngang má, mũ Tỳ Lư giấy nhỏ lệch, cà sa đỏ vàng rộng
        thùng thình cài khóa đồng, thẻ gỗ "9981", thiền trượng gỗ cong.
     ========================================================================= */
  var TOAD_DEFS =
    '<defs>' +
      '<linearGradient id="ll-toad-skin" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#7EA171"/><stop offset="60%" stop-color="#5F8256"/><stop offset="100%" stop-color="#486642"/></linearGradient>' +
      '<linearGradient id="ll-toad-belly" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#F2EBC4"/><stop offset="100%" stop-color="#D6CC9E"/></linearGradient>' +
      '<linearGradient id="ll-toad-robe" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#CC4332"/><stop offset="65%" stop-color="#A62F22"/><stop offset="100%" stop-color="#822217"/></linearGradient>' +
      '<linearGradient id="ll-hrs-coat" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#F7F2E6"/><stop offset="68%" stop-color="#E6DEC9"/><stop offset="100%" stop-color="#CFC5AE"/></linearGradient>' +
    '</defs>';

  function toadMonkHead(cx, cy, delay) {
    var d = delay ? ' style="animation-delay:' + delay + 's"' : '';
    return '<g transform="translate(' + cx + ',' + cy + ')"><g class="rig-head">' +
      /* 2 dải lụa đỏ mũ giấy đung đưa */
      '<g transform="translate(0,-14)"><g class="rig-sway" style="--ox:50%;--oy:8%;animation-duration:1.7s">' +
        '<path d="M-12,0 C-18,9 -20,18 -16,24 M12,0 C18,9 20,18 16,24" fill="none" stroke="#B83528" stroke-width="2.6" stroke-linecap="round"/>' +
      '</g></g>' +
      /* Đầu cóc DẸT RỘNG NGANG (tỉ lệ rộng:cao ≈ 1.7:1, KHÔNG tròn như chibi!) */
      '<path d="M-24,2 C-25,-9 -12,-13 0,-13 C12,-13 25,-9 24,2 C25,11 15,15 0,15 C-15,15 -25,11 -24,2 Z" fill="url(#ll-toad-skin)" ' + INK + '/>' +
      /* Cổ & cằm cóc phồng màu vàng kem nhạt */
      '<path d="M-20,5 C-15,14 15,14 20,5 Q0,10 -20,5 Z" fill="url(#ll-toad-belly)"/>' +
      /* Vài nốt da cóc lấm tấm nét thủy mặc mờ */
      '<circle cx="-17" cy="0" r="2.1" fill="#3B5735" opacity=".5"/><circle cx="18" cy="-1" r="2.2" fill="#3B5735" opacity=".5"/>' +
      '<circle cx="-13" cy="-5" r="1.4" fill="#3B5735" opacity=".45"/><circle cx="14" cy="-5" r="1.5" fill="#3B5735" opacity=".45"/>' +
      /* 2 bầu mắt cóc LỒI CAO hai bên đỉnh đầu */
      '<circle cx="-13.5" cy="-11.5" r="7.6" fill="url(#ll-toad-skin)" ' + INK + '/>' +
      '<circle cx="13.5" cy="-11.5" r="7.6" fill="url(#ll-toad-skin)" ' + INK + '/>' +
      /* Tròng mắt vàng kem + con ngươi ngang + mí cụp khôn ngoan đặc trưng Cáp Mô Tinh! */
      '<g class="rig-blink"' + d + '>' +
        '<circle cx="-13.5" cy="-11.5" r="5.3" fill="#F8F1CE" ' + INKF + '/>' +
        '<ellipse cx="-13" cy="-11" rx="2.9" ry="1.8" fill="#1F1916"/>' +
        '<path d="M-19,-13.5 Q-13.5,-11.5 -8,-13.5 L-8,-17.5 Q-13.5,-19.5 -19,-17.5 Z" fill="#5D7F54" ' + INKF + '/>' +
        '<circle cx="13.5" cy="-11.5" r="5.3" fill="#F8F1CE" ' + INKF + '/>' +
        '<ellipse cx="14" cy="-11" rx="2.9" ry="1.8" fill="#1F1916"/>' +
        '<path d="M8,-13.5 Q13.5,-11.5 19,-13.5 L19,-17.5 Q13.5,-19.5 8,-17.5 Z" fill="#5D7F54" ' + INKF + '/>' +
      '</g>' +
      /* Mũ Tỳ Lư gấp giấy nhỏ hơi lệch kẹp giữa 2 mắt cóc */
      '<g transform="translate(0,-17) rotate(-5)">' +
        '<path d="M-11,4 L-9,-6 L-4,-2 L0,-11 L4,-2 L9,-6 L11,4 Q0,1 -11,4 Z" fill="#E3B13E" ' + INK2 + '/>' +
        '<path d="M-8,3 C-7,-3 7,-3 8,3 Z" fill="#C23A2C" ' + INKF + '/>' +
        '<circle cx="0" cy="-3.5" r="2.1" fill="#C23A2C"/>' +
      '</g>' +
      /* Miệng cóc RỘNG NGANG HẾT MÁ (扁平大嘴) + 2 lỗ mũi nhỏ */
      '<circle cx="-3.5" cy="-2" r="1" fill="#2E452A"/><circle cx="3.5" cy="-2" r="1" fill="#2E452A"/>' +
      '<path d="M-19.5,3.5 C-11,7.5 11,7.5 19.5,3.5" fill="none" stroke="#231D19" stroke-width="2.1" stroke-linecap="round"/>' +
      '<path d="M-20.5,2.5 L-18.5,4.5 M20.5,2.5 L18.5,4.5" stroke="#231D19" stroke-width="1.5" stroke-linecap="round"/>' +
    '</g></g>';
  }

  /* Thẻ gỗ Đại Vương Động "9981" đeo trước ngực Cáp Mô Tinh */
  function tag9981(x, y, unmirror) {
    return '<g transform="translate(' + x + ',' + y + ') rotate(6)">' +
      '<line x1="0" y1="-8" x2="0" y2="-1" stroke="#3B2B1B" stroke-width="1.2"/>' +
      '<rect x="-5" y="-1" width="10" height="14" rx="2" fill="#CFA15E" ' + INKF + '/>' +
      '<text x="0" y="9"' + (unmirror ? ' transform="scale(-1,1)"' : '') + ' font-family="Arial,sans-serif" font-weight="800" font-size="4.4" fill="#3B2210" text-anchor="middle">9981</text>' +
    '</g>';
  }

  /* Cáp Mô Tinh đứng riêng (Slide 4 — LÙN MẬP RÕ RỆT khi đứng cạnh Khỉ Đột Tinh!) */
  function buildFrogMonkStand() {
    return svg(104, 110,
      TOAD_DEFS +
      '<ellipse class="rig-shadow" cx="46" cy="103" rx="27" ry="5" fill="#0E2419"/>' +
      /* Đôi giày vải lấp ló dưới vạt cà sa dài quét đất */
      '<ellipse cx="34" cy="100" rx="8.5" ry="4.2" fill="#5E422B" ' + INK + '/>' +
      '<ellipse cx="57" cy="100" rx="8.5" ry="4.2" fill="#5E422B" ' + INK + '/>' +
      '<g class="rig-idle-body">' +
        /* Áo lót nhà sư rộng lụng thụng màu kem nâu */
        '<path d="M23,55 C20,70 18,86 19,98 C35,101 59,101 73,97 C74,85 71,70 67,55 Z" fill="#E6D5AA" ' + INK + '/>' +
        /* Cà sa đỏ vàng RỘNG THÙNG THÌNH vắt chéo vai phủ bụng phệ */
        '<path d="M21,55 C34,53 56,53 69,55 C74,70 76,84 74,95 C56,100 32,99 17,94 C17,82 18,68 21,55 Z" fill="url(#ll-toad-robe)" ' + INK + '/>' +
        '<path d="M22,62 L73,82 M19,79 L72,93 M46,56 L38,97" stroke="#E5B242" stroke-width="1.9" opacity=".82"/>' +
        /* Cổ áo chữ V lộ ngực cóc kem + vòng khóa đồng cà sa + thẻ gỗ 9981 */
        '<path d="M35,54 L46,66 L57,54" fill="url(#ll-toad-belly)" ' + INK2 + '/>' +
        '<circle cx="34" cy="63" r="4" fill="none" stroke="#E5B242" stroke-width="2.4"/>' +
        tag9981(51, 68) +
        /* Tay trái cóc xanh chắp trước bụng phệ */
        '<circle cx="40" cy="75" r="4.6" fill="#688B5E" ' + INK2 + '/>' +
        /* Đầu Cóc Tinh rộng ngang */
        toadMonkHead(46, 40, -1.6) +
        /* Tay phải cầm Thiền Trượng gỗ cong ngoằn ngoèo buộc vòng đồng */
        '<g class="rig-idle-arm">' +
          '<path d="M84,29 C81,46 86,66 83,86 C82,92 84,97 83,102" fill="none" stroke="#231D19" stroke-width="6" stroke-linecap="round"/>' +
          '<path d="M84,29 C81,46 86,66 83,86 C82,92 84,97 83,102" fill="none" stroke="#7A5A32" stroke-width="3.2" stroke-linecap="round"/>' +
          '<path d="M84,12 C75,12 73,27 84,31 C95,27 93,12 84,12 Z" fill="none" stroke="#231D19" stroke-width="4.4"/>' +
          '<path d="M84,12 C75,12 73,27 84,31 C95,27 93,12 84,12 Z" fill="none" stroke="#DFA938" stroke-width="2.1"/>' +
          '<circle cx="74" cy="23" r="2.6" fill="#F4D372" ' + INKF + '/><circle cx="94" cy="23" r="2.6" fill="#F4D372" ' + INKF + '/>' +
          '<path d="M67,65 Q75,71 83,68" fill="none" stroke="#231D19" stroke-width="9" stroke-linecap="round"/>' +
          '<path d="M67,65 Q75,71 83,68" fill="none" stroke="#B8372A" stroke-width="5" stroke-linecap="round"/>' +
          '<circle cx="83" cy="68" r="4.6" fill="#688B5E" ' + INK2 + '/>' +
        '</g>' +
      '</g>'
    );
  }

  /* Cáp Mô Tinh cưỡi Lão Bạch Mã Lãng Lãng (Ngựa trắng già thủy mặc võng lưng mắt lờ đờ!) */
  function buildFrogOnPony(walking, mirrorRight) {
    var bodyCls = walking ? 'rig-walk-body' : 'rig-idle-body';
    var la = walking ? 'rig-trot-a' : '';
    var lb = walking ? 'rig-trot-b' : '';
    var inner =
      TOAD_DEFS +
      '<ellipse class="' + (walking ? 'rig-walk-shd' : 'rig-shadow') + '" cx="78" cy="147" rx="48" ry="7" fill="#0E2419"/>' +
      /* Đuôi ngựa xơ thủy mặc phất phơ */
      '<g transform="translate(120,94)"><g class="rig-sway" style="--ox:8%;--oy:15%;animation-duration:1.35s">' +
        '<path d="M0,0 C17,2 25,18 20,37 L15,31 L11,38 C8,28 8,15 0,9 Z" fill="#E6DEC9" ' + INK2 + '/>' +
        '<path d="M5,6 C13,11 16,20 14,31" fill="none" stroke="#A69B86" stroke-width="1.6" stroke-linecap="round"/>' +
      '</g></g>' +
      /* 4 chân ngựa gầy hơi khẳng khiu có khớp gối gồ & móng sẫm */
      '<g class="' + lb + '">' +
        '<path d="M47,111 L44,127 L42,141 H49 L52,126 L54,111 Z" fill="#D4CBB6" ' + INK2 + '/>' +
        '<path d="M41,140 H50 L51,145 H40 Z" fill="#524338" ' + INKF + '/>' +
      '</g>' +
      '<g class="' + la + '">' +
        '<path d="M100,111 L97,127 L96,141 H103 L105,126 L107,111 Z" fill="#D4CBB6" ' + INK2 + '/>' +
        '<path d="M95,140 H104 L105,145 H94 Z" fill="#524338" ' + INKF + '/>' +
      '</g>' +
      '<g class="' + la + '">' +
        '<path d="M55,112 L53,128 L52,143 H59 L61,127 L63,112 Z" fill="url(#ll-hrs-coat)" ' + INK + '/>' +
        '<path d="M51,142 H60 L61,147 H50 Z" fill="#42342B" ' + INKF + '/>' +
      '</g>' +
      '<g class="' + lb + '">' +
        '<path d="M109,112 L111,128 L113,143 H120 L118,127 L116,112 Z" fill="url(#ll-hrs-coat)" ' + INK + '/>' +
        '<path d="M112,142 H121 L122,147 H111 Z" fill="#42342B" ' + INKF + '/>' +
      '</g>' +
      '<g class="' + bodyCls + '">' +
        /* Thân Lão Bạch Mã dáng hơi võng lưng dưới sức nặng Cóc Tinh, loang mực xám ấm */
        '<path d="M38,83 C40,66 51,61 60,76 C75,83 96,83 112,79 C124,81 128,108 113,116 C97,122 65,122 49,116 C37,111 36,97 38,83 Z" fill="url(#ll-hrs-coat)" ' + INK + '/>' +
        '<path d="M46,111 C67,118 98,117 118,106 C113,116 98,119 78,119 C60,119 49,116 46,111 Z" fill="#BFB59F" opacity=".68"/>' +
        /* Đầu ngựa già thuôn dài, bờm rơm lởm chởm & đôi mắt lim dim hiền khô */
        '<g transform="translate(46,72)"><g class="rig-head" style="transform-origin:75% 75%;animation-duration:1.8s">' +
          '<path d="M-4,-15 L-11,-26 L0,-19 Z" fill="#EFE8D8" ' + INK2 + '/>' +
          '<path d="M3,-16 L4,-27 L10,-18 Z" fill="#EFE8D8" ' + INK2 + '/>' +
          /* Khuôn mặt ngựa dài kiểu vẽ tranh liên hoàn họa */
          '<path d="M-8,-14 C2,-21 15,-16 14,-2 C12,8 -3,17 -16,19 C-27,20 -34,14 -33,6 C-32,-2 -19,-7 -8,-14 Z" fill="url(#ll-hrs-coat)" ' + INK + '/>' +
          '<path d="M-32,5 C-26,3 -22,7 -23,15 C-29,18 -33,13 -32,5 Z" fill="#E6C9BC"/>' +
          /* Mũi ngựa & nét miệng hơi hờ hững buồn cười */
          '<ellipse cx="-27" cy="9" rx="1.7" ry="1.2" fill="#5E463A"/>' +
          '<path d="M-31,14 Q-24,15 -19,13" fill="none" stroke="#4D392E" stroke-width="1.4" stroke-linecap="round"/>' +
          /* Bờm rơm lởm chởm xơ xác */
          '<path d="M-9,-17 L-17,-20 L-11,-12 L-16,-11 L-8,-8 M5,-16 C17,-14 23,-3 18,9 L13,4 L14,-5 L9,-10 Z" fill="#C9C0AA" ' + INKF + '/>' +
          /* Mắt ngựa lờ đờ mí sụp chớp chậm */
          '<g class="rig-blink" style="animation-delay:-2.3s">' +
            '<circle cx="-10" cy="-3" r="3.6" fill="#FAF6EA" ' + INKF + '/>' +
            '<circle cx="-10.5" cy="-2.2" r="1.8" fill="#231D19"/>' +
            '<path d="M-15,-5.2 L-5,-3.6" stroke="#231D19" stroke-width="2" stroke-linecap="round"/>' +
          '</g>' +
          /* Dây cương thừng gai mộc mạc */
          '<path d="M-26,7 L-7,-10 M-25,15 L-5,5 L26,10" fill="none" stroke="#8C6235" stroke-width="2.1" stroke-linecap="round"/>' +
        '</g></g>' +
        /* Tấm chăn vải vá thổ cẩm làm yên ngựa */
        '<path d="M63,83 H108 L113,108 H58 Z" fill="#D9A53E" ' + INK2 + '/>' +
        '<path d="M66,86 H105 L108,104 H63 Z" fill="#A63226"/>' +
        '<rect x="88" y="90" width="13" height="10" rx="1.5" fill="#4E6F78" ' + INKF + '/>' +
        /* Cáp Mô Tinh lùn mập ngồi chễm chệ trên lưng ngựa */
        '<path d="M64,61 C74,58 94,58 102,61 L108,97 C94,104 72,104 60,97 Z" fill="url(#ll-toad-robe)" ' + INK + '/>' +
        '<path d="M65,67 L104,86 M62,82 L106,96" stroke="#E5B242" stroke-width="1.8" opacity=".85"/>' +
        '<path d="M74,60 L84,71 L94,60" fill="url(#ll-toad-belly)" ' + INK2 + '/>' +
        tag9981(89, 73, mirrorRight) +
        /* Thiền trượng cong gài chéo bên hông yên */
        '<path d="M98,64 L117,34" stroke="#7A5A32" stroke-width="3.2" stroke-linecap="round"/>' +
        '<circle cx="119" cy="30" r="5" fill="none" stroke="#DFA938" stroke-width="2.1"/>' +
        '<circle cx="68" cy="78" r="4.5" fill="#688B5E" ' + INK2 + '/>' +
        '<ellipse cx="83" cy="105" rx="6.8" ry="3.8" fill="#523824" ' + INK2 + '/>' +
        toadMonkHead(84, 46, walking ? -0.9 : -2.5) +
      '</g>';
    return svg(156, 156, mirrorRight ? '<g transform="translate(156,0) scale(-1,1)">' + inner + '</g>' : inner);
  }

  /* =========================================================================
     5. HOÀNG THỬ LANG TINH (黄鼠狼精 · Chồn Vàng Tinh vai Sa Tăng)
        Gầy còm mảnh khảnh khom lưng ("瘦高精瘦"), MÕM CHỒN NHỌN DÀI ("尖嘴猴腮"),
        mắt nhỏ lanh lợi lắm mồm, bộ râu giả đen xồm buộc dây qua tai treo DƯỚI CẰM
        để mõm nhọn nhô rõ phía trên, đuôi chồn vàng xù dài, gùi hành lý khổng lồ
        vá chằng chịt đè nặng sau lưng & nguyệt nha sạn mộc!
     ========================================================================= */
  var WEA_DEFS =
    '<defs>' +
      '<linearGradient id="ll-wea-fur" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#D9A043"/><stop offset="65%" stop-color="#BA822B"/><stop offset="100%" stop-color="#96641A"/></linearGradient>' +
      '<linearGradient id="ll-wea-robe" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#768578"/><stop offset="65%" stop-color="#58675D"/><stop offset="100%" stop-color="#3E4B43"/></linearGradient>' +
      '<linearGradient id="ll-wea-pack" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#DFB977"/><stop offset="100%" stop-color="#B08748"/></linearGradient>' +
    '</defs>';

  /* Đầu chồn vàng góc nghiêng 3/4 với MÕM NHỌN DÀI rõ nét (KHÔNG mặt gấu tròn!) */
  function weaselHead(cx, cy, delay, faceLeft) {
    var d = delay ? ' style="animation-delay:' + delay + 's"' : '';
    var dir = faceLeft ? -1 : 1;
    return '<g transform="translate(' + cx + ',' + cy + ') scale(' + dir + ',1)"><g class="rig-head">' +
      /* Đôi tai chồn nhỏ tròn thấp phía sau đỉnh đầu */
      '<ellipse cx="-11" cy="-12" rx="4.5" ry="5.5" transform="rotate(-18 -11 -12)" fill="#BA822B" ' + INK2 + '/>' +
      '<ellipse cx="-11" cy="-12" rx="2.2" ry="3" transform="rotate(-18 -11 -12)" fill="#F3E4C2"/>' +
      '<ellipse cx="-2" cy="-14" rx="4.2" ry="5.2" transform="rotate(8 -2 -14)" fill="#D2993D" ' + INK2 + '/>' +
      /* Dải băng trán phất phơ phía sau */
      '<path d="M-16,-7 L-25,-4 L-22,1 L-15,-3 Z" fill="#8C7B5C" ' + INKF + '/>' +
      /* Hộp sọ mảnh + MÕM CHỒN NHỌN DÀI nhô hẳn về phía trước! */
      '<path d="M-15,-2 C-16,-13 -3,-16 7,-10 C13,-6 21,-3 26,0 C26,4 18,9 8,10 C-2,12 -14,10 -15,-2 Z" fill="url(#ll-wea-fur)" ' + INK + '/>' +
      /* Phần dưới mõm & cổ họng màu kem sáng đặc trưng chồn vàng */
      '<path d="M-9,5 C0,4 12,3 24,2 C21,7 13,10 3,11 C-5,11 -11,9 -9,5 Z" fill="#F3E5C4"/>' +
      /* Chóp mũi đen nhọn ở tận đầu mõm + 3 sợi ria chồn mảnh */
      '<path d="M23,-1.5 L27.5,0.5 L24,3.5 Z" fill="#231D19"/>' +
      '<path d="M19,4 L29,5.5 M18,6 L27,9 M17,2 L26,1.5" stroke="#231D19" stroke-width="1.1" stroke-linecap="round"/>' +
      /* Băng trán vải xám nâu hơi cũ quấn ngang trán hẹp */
      '<path d="M-15,-5 Q-3,-11 9,-7 L8,-3 Q-3,-6 -15,-1 Z" fill="#968463" ' + INKF + '/>' +
      /* Mắt chồn nhỏ xếch tinh anh lắm lời + mày nhướng */
      '<g class="rig-blink"' + d + '>' +
        '<ellipse cx="4.5" cy="-2.8" rx="3" ry="2.2" fill="#F7F1DE" ' + INKF + '/>' +
        '<circle cx="5.6" cy="-2.8" r="1.45" fill="#1F1916"/>' +
      '</g>' +
      '<path d="M0,-6.5 Q5,-8.5 9.5,-5.5" fill="none" stroke="#231D19" stroke-width="1.7" stroke-linecap="round"/>' +
      /* Miệng cười lanh lợi nói liên hồi */
      '<path d="M7,6.5 Q14,8.5 20,5" fill="none" stroke="#231D19" stroke-width="1.5" stroke-linecap="round"/>' +
      /* BỘ RÂU GIẢ ĐEN XỒM BUỘC DÂY GAI QUA TAI TREO DƯỚI CẰM (mõm nhọn lòi ra phía trên!) */
      '<path d="M-9,-8 L-3,11" stroke="#EFE6D0" stroke-width="1.3" stroke-dasharray="2.5 2"/>' +
      '<path d="M-8,9 C-7,19 2,24 9,22 C15,20 17,14 14,9 C8,12 -1,12 -8,9 Z" fill="#2A2421" ' + INK2 + '/>' +
      '<path d="M-2,13 L-3,19 M4,13 L4,20 M10,12 L11,18" stroke="#453D39" stroke-width="1.1"/>' +
    '</g></g>';
  }

  /* Tràng hạt gỗ nâu to kiểu Sa Tăng */
  function walnutBeads(cx, cy) {
    var pts = [[-9,0],[-5,4],[0,6],[5,5],[10,2]];
    return pts.map(function (p) {
      return '<circle cx="' + (cx + p[0]) + '" cy="' + (cy + p[1]) + '" r="3.8" fill="#7D4A23" ' + INKF + '/>';
    }).join('');
  }

  /* Gùi hành lý khổng lồ vá chằng chịt + chiếu cuộn + ấm đất đè nặng trên lưng gầy */
  function giantLuggagePack(x, y, sideDir) {
    return '<g transform="translate(' + x + ',' + y + ') scale(' + sideDir + ',1)"><g class="rig-sway" style="--ox:75%;--oy:55%;animation-duration:1.1s">' +
      /* Chiếu cói cuộn tròn vắt trên đỉnh gùi */
      '<ellipse cx="-14" cy="-20" rx="16" ry="6.5" transform="rotate(-12 -14 -20)" fill="#D8BC7A" ' + INK2 + '/>' +
      '<ellipse cx="-28" cy="-17" rx="3" ry="5.5" transform="rotate(-12 -28 -17)" fill="#A88948" ' + INKF + '/>' +
      /* Gùi mây + bọc hành lý vải vá phồng to hơn cả thân người! */
      '<path d="M-2,-15 C-18,-18 -34,-8 -33,10 C-32,26 -18,32 -2,27 Z" fill="url(#ll-wea-pack)" ' + INK + '/>' +
      /* Miếng vá vải chàm & nâu đỏ khâu tay trên bọc hành lý */
      '<rect x="-27" y="-2" width="12" height="10" rx="1.5" fill="#4B6A75" ' + INKF + '/>' +
      '<rect x="-19" y="12" width="11" height="9" rx="1.5" fill="#A84938" ' + INKF + '/>' +
      '<path d="M-28,6 L-4,2 M-25,18 L-3,14" stroke="#7A5528" stroke-width="1.6"/>' +
      /* Chiếc ấm đất / nồi con treo lủng lẳng bên ngoài gùi */
      '<circle cx="-30" cy="24" r="6.5" fill="#7E6B5A" ' + INK2 + '/>' +
      '<path d="M-33,18 H-27" stroke="#231D19" stroke-width="2"/>' +
    '</g></g>';
  }

  function buildWeaselStand() {
    return svg(120, 118,
      WEA_DEFS +
      '<ellipse class="rig-shadow" cx="56" cy="111" rx="28" ry="5" fill="#0E2419"/>' +
      /* Đuôi chồn vàng bông xù dài cong chữ S vẫy phía sau */
      '<g transform="translate(46,85)"><g class="rig-sway" style="--ox:92%;--oy:82%;animation-duration:1.1s">' +
        '<path d="M0,0 C-18,6 -36,-2 -34,-18 C-32,-28 -22,-27 -22,-17 C-22,-10 -12,-7 0,-5 Z" fill="url(#ll-wea-fur)" ' + INK + '/>' +
        '<path d="M-33,-18 C-30,-25 -23,-25 -23,-18 C-26,-16 -31,-15 -33,-18 Z" fill="#F3E5C4"/>' +
      '</g></g>' +
      /* Đôi chân khẳng khiu quấn xà cạp + dép cỏ */
      '<path d="M47,86 L45,104 H53 L55,86 Z" fill="#3B4942" ' + INK2 + '/>' +
      '<path d="M46,96 L53,99 M46,100 L53,103" stroke="#C4AE84" stroke-width="1.4"/>' +
      '<ellipse cx="49" cy="107" rx="7" ry="3.8" fill="#6E5233" ' + INK2 + '/>' +
      '<path d="M60,86 L61,104 H69 L68,86 Z" fill="#3B4942" ' + INK2 + '/>' +
      '<path d="M61,96 L68,99 M61,100 L68,103" stroke="#C4AE84" stroke-width="1.4"/>' +
      '<ellipse cx="66" cy="107" rx="7" ry="3.8" fill="#6E5233" ' + INK2 + '/>' +
      '<g class="rig-idle-body">' +
        /* Gùi hành lý khổng lồ đeo sau lưng gầy */
        giantLuggagePack(45, 62, 1) +
        /* Thân chồn vàng mảnh khảnh hơi khom vai mặc áo hành giả xám đất vá */
        '<path d="M44,54 C46,48 68,49 71,56 L73,88 C63,91 50,91 42,87 Z" fill="url(#ll-wea-robe)" ' + INK + '/>' +
        /* Dây quai gùi chéo ngực + đai vải */
        '<path d="M47,54 L67,82 M43,75 Q58,80 72,75" fill="none" stroke="#B5935A" stroke-width="3.2" stroke-linecap="round"/>' +
        '<rect x="46" y="77" width="10" height="8" rx="1.5" fill="#9E7E4E" ' + INKF + '/>' +
        /* Tràng hạt gỗ nâu to */
        walnutBeads(59, 56) +
        /* Cổ gầy & Đầu chồn mõm nhọn nghiêng về trước */
        '<path d="M53,45 L62,45 L64,56 L51,56 Z" fill="#BA822B" ' + INKF + '/>' +
        weaselHead(61, 34, -1.4, false) +
        /* Tay gầy chống cây Nguyệt Nha Sạn mộc */
        '<g class="rig-idle-arm">' +
          '<path d="M94,20 Q96,62 93,108" fill="none" stroke="#231D19" stroke-width="5.8" stroke-linecap="round"/>' +
          '<path d="M94,20 Q96,62 93,108" fill="none" stroke="#7A4C25" stroke-width="3.2" stroke-linecap="round"/>' +
          '<path d="M84,12 C89,23 101,23 106,12 C106,26 84,26 84,12 Z" fill="#AEB8BC" ' + INK2 + '/>' +
          '<path d="M88,101 H99 L93.5,111 Z" fill="#AEB8BC" ' + INK2 + '/>' +
          '<path d="M68,61 Q81,66 93,62" fill="none" stroke="#231D19" stroke-width="8" stroke-linecap="round"/>' +
          '<path d="M68,61 Q81,66 93,62" fill="none" stroke="#58675D" stroke-width="4.4" stroke-linecap="round"/>' +
          '<circle cx="93" cy="62" r="4" fill="#D2993D" ' + INKF + '/>' +
        '</g>' +
      '</g>'
    );
  }

  function buildWeaselWalk() {
    return svg(150, 124,
      WEA_DEFS +
      '<ellipse class="rig-walk-shd" cx="72" cy="117" rx="32" ry="5.5" fill="#0E2419"/>' +
      /* Đuôi chồn vàng bông xù dài phất phơ phía sau bên phải */
      '<g transform="translate(86,90)"><g class="rig-sway" style="--ox:8%;--oy:80%;animation-duration:.85s">' +
        '<path d="M0,0 C19,7 38,-1 36,-17 C34,-27 24,-26 24,-16 C24,-9 13,-6 0,-5 Z" fill="url(#ll-wea-fur)" ' + INK + '/>' +
        '<path d="M35,-17 C32,-24 25,-24 25,-17 C28,-15 33,-14 35,-17 Z" fill="#F3E5C4"/>' +
      '</g></g>' +
      '<g class="rig-leg-b"><path d="M72,90 L73,109 H81 L80,90 Z" fill="#323F39" ' + INK2 + '/><ellipse cx="76" cy="112" rx="7" ry="3.8" fill="#5E462C" ' + INK2 + '/></g>' +
      '<g class="rig-leg-a"><path d="M55,90 L53,109 H61 L63,90 Z" fill="#42524A" ' + INK2 + '/><ellipse cx="56" cy="112" rx="7" ry="3.8" fill="#6E5233" ' + INK2 + '/></g>' +
      '<g class="rig-walk-body">' +
        /* Gùi hành lý khổng lồ vá chằng chịt đè nặng phía sau bên phải */
        giantLuggagePack(88, 66, -1) +
        /* Thân chồn gầy khom người bước sang trái */
        '<path d="M54,58 C57,52 78,52 82,58 L84,92 C74,95 61,95 52,91 Z" fill="url(#ll-wea-robe)" ' + INK + '/>' +
        '<path d="M78,57 L58,85 M53,79 Q68,84 83,79" fill="none" stroke="#B5935A" stroke-width="3.2" stroke-linecap="round"/>' +
        walnutBeads(66, 60) +
        '<path d="M60,48 L70,48 L72,59 L58,59 Z" fill="#BA822B" ' + INKF + '/>' +
        /* Đầu chồn mõm nhọn hướng sang trái */
        weaselHead(62, 37, -2.5, true) +
        /* Tay vác Nguyệt Nha Sạn mộc chéo vai */
        '<g class="rig-arm-a" style="transform-origin:48% 58%">' +
          '<g transform="translate(62,61) rotate(-17)">' +
            '<path d="M-54,0 Q0,-2 54,0" fill="none" stroke="#231D19" stroke-width="5.6" stroke-linecap="round"/>' +
            '<path d="M-54,0 Q0,-2 54,0" fill="none" stroke="#7A4C25" stroke-width="3" stroke-linecap="round"/>' +
            '<path d="M-62,-10 C-53,-3 -53,3 -62,10 C-51,9 -49,-9 -62,-10 Z" fill="#AEB8BC" ' + INK2 + '/>' +
            '<path d="M50,-8 L63,0 L50,8 Z" fill="#AEB8BC" ' + INK2 + '/>' +
          '</g>' +
          '<path d="M58,67 Q49,65 49,61" fill="none" stroke="#231D19" stroke-width="8" stroke-linecap="round"/>' +
          '<path d="M58,67 Q49,65 49,61" fill="none" stroke="#58675D" stroke-width="4.4" stroke-linecap="round"/>' +
          '<circle cx="49" cy="61" r="4" fill="#D2993D" ' + INKF + '/>' +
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
          '<path d="M48,46 Q51,48.5 54,46" fill="none" stroke="#231D19" stroke-width="1.8" stroke-linecap="round"/>' +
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
        '<circle cx="48" cy="82" r="6" fill="#231D19"/><path d="M48,76 A6,6 0 0 1 48,88 A3,3 0 0 1 48,82 A3,3 0 0 0 48,76 Z" fill="#FFFFFF"/>' +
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
          '<circle cx="53" cy="36" r="6" fill="none" stroke="#231D19" stroke-width="2"/>' +
          '<circle cx="66" cy="36" r="6" fill="none" stroke="#231D19" stroke-width="2"/>' +
          '<line x1="59" y1="36" x2="60" y2="36" stroke="#231D19" stroke-width="2"/>' +
          '<path d="M56,44 Q60,47 64,44" fill="none" stroke="#231D19" stroke-width="1.9" stroke-linecap="round"/>' +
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

  /* Đăng ký đủ bộ 5 thầy trò Núi Lãng Lãng với tỉ lệ chiều cao chuẩn phim + 4 Chư vị Cố vấn */
  var gorStand = buildGorillaStand();
  PX.def('ngokhong-di',    { wPx: 122, hPx: 120, svg: buildGorillaWalk() });
  PX.def('tang-di',        { wPx: 134, hPx: 134, svg: buildFrogOnPony(true, false) });
  PX.def('batgioi-di',     { wPx: 110, hPx: 92,  svg: buildLittlePigWalk() });
  PX.def('satang-di',      { wPx: 128, hPx: 106, svg: buildWeaselWalk() });

  PX.def('ngokhong-dung',  { wPx: 104, hPx: 116, svg: gorStand });
  PX.def('tang-dung',      { wPx: 128, hPx: 128, svg: buildFrogOnPony(false, true) });
  PX.def('batgioi-dung',   { wPx: 92,  hPx: 88,  svg: buildLittlePigStand() });
  PX.def('satang-dung',    { wPx: 102, hPx: 100, svg: buildWeaselStand() });

  PX.def('tang-chibi',     { wPx: 88,  hPx: 94,  svg: buildFrogMonkStand() });
  PX.def('ngokhong-chibi', { wPx: 110, hPx: 124, svg: gorStand });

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
