/* Nhân vật hoạt hình 2D bám sát tạo hình phim "Tiểu Yêu Quái Núi Lãng Lãng" (《浪浪山小妖怪》 / Nobody)
   theo ảnh poster tham chiếu 672×670:
   - Tiểu Trư Yêu (vai Bát Giới): đầu + thân trụ dọc nâu heo rừng lông xù, mắt tròn vàng tươi, mõm hồng & đôi nanh trắng cong,
     khăn cổ xanh cổ vịt, hồ lô vàng sau lưng, quần thụng xanh lục lam buộc dây đỏ nâu, tay chống/vác bồ cào cán gỗ 4 răng sắt.
   - Cóc Tinh (vai Đường Tăng): thấp nhỏ nhất đoàn, da xanh cóc, bầu họng kem phớt xanh phồng rộng, mắt lồi hai bên con ngươi dọc,
     mũ Tỳ Lư 5 cánh sen đỏ cam có dải lụa đỏ, áo trong xanh rêu nhạt + cà sa chắp vá lưới cam đỏ – ô vàng đất, hai tay chắp niệm Phật.
   - Khỉ Đột Tinh (vai Ngộ Không): cao to vạm vỡ nhất đoàn dáng quả lê lông nâu đen, mặt nạ khỉ hình trái tim cam đỏ viền trắng kem,
     mắt trắng ngươi chấm đen ngây ngô, miệng ngang thẳng, kim quan nhỏ cắm 2 sợi lông trĩ vàng cát cong dài, khăn cổ xám xanh ô-liu,
     tay đan lễ phép trước bụng (dáng đứng), váy da báo vàng đốm nâu đen viền tua rua sáng, quần thụng xanh xám.
   - Chồn Vàng Tinh (vai Sa Tăng): mặt tròn vàng nghệ kiểu mèo mắt vàng lục con ngươi dọc, khăn xám buộc 2 tai thỏ,
     râu quai nón giả rậm nâu đen + ria mép vểnh, tràng hạt gỗ nâu to, gi-lê xanh chàm xám ngoài áo dài xám sáng,
     ngồi kiện hành lý vuông nâu rêu buộc dây chữ thập + túi vải cát + lưỡi xẻng cong.
   - Bạch Mã (bach-ma): chú ngựa trắng nhỏ dáng chắc, bờm ngắn & đuôi xù xám, dây thừng gai mộc.
   Cùng 4 Chư vị Tiên Phật Cố vấn & Chuyên gia chính sách. */
(function () {
  var INK = 'stroke="#261F1B" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"';
  var INK2 = 'stroke="#261F1B" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"';
  var INKF = 'stroke="#261F1B" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round"';

  function svg(w, h, inner) {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" width="100%" height="100%" overflow="visible">' + inner + '</svg>';
  }

  /* Hàm phụ giữ nguyên cho 4 vị Tiên Phật Cố vấn & Chuyên gia chính sách */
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
        '<path d="M' + (lx - 4) + ' ' + (y + 1) + ' Q' + lx + ' ' + (y - 4.5) + ' ' + (lx + 4) + ' ' + (y + 1) + '" fill="none" stroke="#261F1B" stroke-width="2.4" stroke-linecap="round"/>' +
        '<path d="M' + (rx - 4) + ' ' + (y + 1) + ' Q' + rx + ' ' + (y - 4.5) + ' ' + (rx + 4) + ' ' + (y + 1) + '" fill="none" stroke="#261F1B" stroke-width="2.4" stroke-linecap="round"/>' +
        '</g>';
    }
    return blush + '<g class="rig-blink"' + d + '>' +
      '<ellipse cx="' + lx + '" cy="' + y + '" rx="3.1" ry="3.8" fill="#261F1B"/>' +
      '<circle cx="' + (lx - 1) + '" cy="' + (y - 1.2) + '" r="1.2" fill="#FFFDF7"/>' +
      '<ellipse cx="' + rx + '" cy="' + y + '" rx="3.1" ry="3.8" fill="#261F1B"/>' +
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
     1. TIỂU TRƯ YÊU (小猪妖 · vai Bát Giới)
        Đầu & thân trên nối liền thành 1 khối trụ dọc màu nâu heo rừng #9C6C48,
        lông cứng ngắn tua tủa #2A2018, tai nhọn dựng, mắt tròn vàng tươi #E8DF52
        nhìn ngơ ngác, mõm hồng #DF8B75 + 2 nanh trắng cong vút #F6F3E6,
        khăn cổ xanh cổ vịt #328273, hồ lô vàng #D8BC55 đeo chéo sau lưng,
        quần thụng xanh lục lam #448764 buộc dây đỏ nâu #9C4835, bồ cào gỗ 4 răng.
     ========================================================================= */
  function boarDefs(p) {
    return '<defs>' +
      '<linearGradient id="' + p + '-fur" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#AD7B54"/><stop offset="52%" stop-color="#9C6C48"/><stop offset="100%" stop-color="#7D5335"/></linearGradient>' +
      '<linearGradient id="' + p + '-pants" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#4FA078"/><stop offset="55%" stop-color="#448764"/><stop offset="100%" stop-color="#2E654B"/></linearGradient>' +
      '<linearGradient id="' + p + '-gourd" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#E8D06B"/><stop offset="100%" stop-color="#D8BC55"/></linearGradient>' +
    '</defs>';
  }

  function boarFaceDetails(cx, cy, delay) {
    var d = delay ? ' style="animation-delay:' + delay + 's"' : '';
    return '' +
      /* Đôi tai heo nhọn dựng đứng có lông xù */
      '<g transform="translate(' + (cx - 10) + ',' + (cy - 18) + ')"><g class="rig-ear-l">' +
        '<path d="M-4,4 L-2,-11 L6,2 Z" fill="#9C6C48" ' + INK2 + '/>' +
        '<path d="M-2,2 L-1,-7 L3,1 Z" fill="#C68572"/>' +
        '<path d="M-3,-6 L-6,-8 M0,-10 L1,-13" stroke="#2A2018" stroke-width="1.1" stroke-linecap="round"/>' +
      '</g></g>' +
      '<g transform="translate(' + (cx + 10) + ',' + (cy - 18) + ')"><g class="rig-ear-r">' +
        '<path d="M-6,2 L2,-11 L4,4 Z" fill="#9C6C48" ' + INK2 + '/>' +
        '<path d="M-3,1 L1,-7 L2,2 Z" fill="#C68572"/>' +
        '<path d="M3,-6 L6,-8 M0,-10 L-1,-13" stroke="#2A2018" stroke-width="1.1" stroke-linecap="round"/>' +
      '</g></g>' +
      /* Lông cứng ngắn tua tủa quanh đỉnh đầu & hai bên má trụ */
      '<path d="M' + (cx - 5) + ',' + (cy - 19) + ' L' + (cx - 6) + ',' + (cy - 22) +
        ' M' + cx + ',' + (cy - 19) + ' L' + cx + ',' + (cy - 23) +
        ' M' + (cx + 5) + ',' + (cy - 19) + ' L' + (cx + 6) + ',' + (cy - 22) +
        ' M' + (cx - 14) + ',' + (cy - 11) + ' L' + (cx - 17) + ',' + (cy - 13) +
        ' M' + (cx - 15) + ',' + (cy - 4) + ' L' + (cx - 18) + ',' + (cy - 5) +
        ' M' + (cx - 15) + ',' + (cy + 8) + ' L' + (cx - 18) + ',' + (cy + 9) +
        ' M' + (cx + 14) + ',' + (cy - 11) + ' L' + (cx + 17) + ',' + (cy - 13) +
        ' M' + (cx + 15) + ',' + (cy - 4) + ' L' + (cx + 18) + ',' + (cy - 5) +
        ' M' + (cx + 15) + ',' + (cy + 8) + ' L' + (cx + 18) + ',' + (cy + 9) +
        '" stroke="#2A2018" stroke-width="1.2" stroke-linecap="round"/>' +
      /* Đôi mắt tròn vàng tươi #E8DF52 chấm ngươi đen nhỏ nhìn ngơ ngác */
      '<g class="rig-blink"' + d + '>' +
        '<circle cx="' + (cx - 6) + '" cy="' + (cy - 6) + '" r="3.6" fill="#E8DF52" ' + INKF + '/>' +
        '<circle cx="' + (cx - 6) + '" cy="' + (cy - 5.8) + '" r="1.15" fill="#1E1915"/>' +
        '<circle cx="' + (cx + 6) + '" cy="' + (cy - 6) + '" r="3.6" fill="#E8DF52" ' + INKF + '/>' +
        '<circle cx="' + (cx + 6) + '" cy="' + (cy - 5.8) + '" r="1.15" fill="#1E1915"/>' +
      '</g>' +
      /* Mõm heo bầu dục hồng cam #DF8B75 + 2 lỗ mũi + 2 nanh trắng cong vút #F6F3E6 */
      '<path d="M' + (cx - 13) + ',' + (cy + 6) + ' C' + (cx - 18) + ',' + (cy + 5) + ' ' + (cx - 21) + ',' + (cy - 1) + ' ' + (cx - 19) + ',' + (cy - 5) + ' C' + (cx - 17) + ',' + (cy - 1) + ' ' + (cx - 14) + ',' + (cy + 2) + ' ' + (cx - 9) + ',' + (cy + 3) + ' Z" fill="#F6F3E6" ' + INKF + '/>' +
      '<path d="M' + (cx + 13) + ',' + (cy + 6) + ' C' + (cx + 18) + ',' + (cy + 5) + ' ' + (cx + 21) + ',' + (cy - 1) + ' ' + (cx + 19) + ',' + (cy - 5) + ' C' + (cx + 17) + ',' + (cy - 1) + ' ' + (cx + 14) + ',' + (cy + 2) + ' ' + (cx + 9) + ',' + (cy + 3) + ' Z" fill="#F6F3E6" ' + INKF + '/>' +
      '<ellipse cx="' + cx + '" cy="' + (cy + 2) + '" rx="5.5" ry="4" fill="#DF8B75" ' + INKF + '/>' +
      '<ellipse cx="' + (cx - 2) + '" cy="' + (cy + 2.2) + '" rx="1.1" ry="1.8" fill="#3B211A"/>' +
      '<ellipse cx="' + (cx + 2) + '" cy="' + (cy + 2.2) + '" rx="1.1" ry="1.8" fill="#3B211A"/>' +
      '<path d="M' + (cx - 8) + ',' + (cy + 6.5) + ' Q' + cx + ',' + (cy + 5) + ' ' + (cx + 8) + ',' + (cy + 6.5) + '" fill="none" stroke="#261F1B" stroke-width="1.35" stroke-linecap="round"/>';
  }

  function buildBoarStand(p) {
    return svg(94, 94,
      boarDefs(p) +
      '<ellipse class="rig-shadow" cx="54" cy="90" rx="22" ry="3.8" fill="#2A441A" opacity=".32"/>' +
      '<g class="rig-idle-body">' +
        /* Hồ lô vàng #D8BC55 đeo sau lưng ló phía phải */
        '<g transform="translate(71,52) rotate(24)">' +
          '<path d="M0,-8 C3,-8 4,-4 2.5,-1 C5,1 6,5 4,8 C2,10 -2,10 -4,8 C-6,5 -5,1 -2.5,-1 C-4,-4 -3,-8 0,-8 Z" fill="url(#' + p + '-gourd)" ' + INK2 + '/>' +
          '<path d="M-2.5,-1 H2.5" stroke="#9C4835" stroke-width="1.6"/>' +
        '</g>' +
        /* Quần thụng xanh lục lam #448764 + giày vải tối màu */
        '<path d="M40,62 H68 L72,85 H59 L55,74 L51,85 H39 Z" fill="url(#' + p + '-pants)" ' + INK + '/>' +
        '<path d="M44,67 Q47,74 45,82 M64,67 Q61,74 63,82" fill="none" stroke="#2B5B43" stroke-width="1.2" opacity=".7"/>' +
        '<ellipse cx="45" cy="87.5" rx="6.2" ry="3" fill="#35302B" ' + INK2 + '/>' +
        '<ellipse cx="66" cy="87.5" rx="6.5" ry="3" fill="#35302B" ' + INK2 + '/>' +
        /* Cánh tay phải (bên trái ảnh) vươn ngang nắm cây bồ cào gỗ đứng */
        '<g class="rig-idle-arm" style="transform-origin:38% 55%">' +
          /* Cán gỗ dài #7A5B3E + đầu bồ cào sắt xám 4 răng #7E8686 */
          '<path d="M11,11 L15,90" fill="none" stroke="#261F1B" stroke-width="4.4" stroke-linecap="round"/>' +
          '<path d="M11,11 L15,90" fill="none" stroke="#7A5B3E" stroke-width="2.4" stroke-linecap="round"/>' +
          '<path d="M2,13 L15,10 L14,13 L11,18 M8,12 L6,18 M5,13 L3,18 M2,13 L1,17" fill="none" stroke="#261F1B" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>' +
          '<path d="M2,13 L15,10 M11,13 L10,17 M7.5,13 L6,17 M4.5,13.5 L3,17.5" fill="none" stroke="#7E8686" stroke-width="1.3" stroke-linecap="round"/>' +
          /* Cánh tay nâu lông xù vươn sang trái */
          '<path d="M40,51 L15,52 C12,52 12,57 15,57 L40,57 Z" fill="url(#' + p + '-fur)" ' + INK + '/>' +
          '<path d="M23,51 L22,48 M30,51 L30,48 M26,57 L25,60" stroke="#2A2018" stroke-width="1.1" stroke-linecap="round"/>' +
          '<circle cx="13.5" cy="54.5" r="3.4" fill="#9C6C48" ' + INK2 + '/>' +
        '</g>' +
        /* Thân + Đầu trụ dọc liền một khối (không thắt cổ!) màu nâu heo rừng #9C6C48 */
        '<path d="M39,24 C39,14 69,14 69,24 L70,63 C60,66 48,66 38,63 Z" fill="url(#' + p + '-fur)" ' + INK + '/>' +
        /* Cánh tay trái chống hông */
        '<path d="M68,50 C77,53 81,58 75,63 L67,64 L66,58 L71,58 C73,57 71,55 68,54 Z" fill="url(#' + p + '-fur)" ' + INK + '/>' +
        '<path d="M77,55 L80,54 M79,59 L82,60" stroke="#2A2018" stroke-width="1.1" stroke-linecap="round"/>' +
        /* Dây đeo chéo hồ lô + Khăn cổ xanh cổ vịt #328273 thắt nút trước ngực */
        '<path d="M43,49 L68,61" stroke="#38281D" stroke-width="2.2" stroke-linecap="round"/>' +
        '<path d="M37,48 Q54,56 71,48 Q64,56 54,57 Q44,56 37,48 Z" fill="#328273" ' + INK2 + '/>' +
        '<path d="M51,55 L46,62 L51,61 L54,56 L57,62 L61,60 L56,55 Z" fill="#328273" ' + INK2 + '/>' +
        /* Dây lưng vải đỏ nâu #9C4835 buộc cạp quần thụng */
        '<path d="M38,62 Q54,66 70,62" fill="none" stroke="#9C4835" stroke-width="3.2" stroke-linecap="round"/>' +
        '<path d="M53,64 L50,74 M55,64 L58,73" stroke="#9C4835" stroke-width="2.2" stroke-linecap="round"/>' +
        /* Khuôn mặt Tiểu Trư Yêu */
        '<g class="rig-head" style="transform-origin:57% 36%">' +
          boarFaceDetails(54, 34, -0.5) +
        '</g>' +
      '</g>'
    );
  }

  function buildBoarWalk(p) {
    return svg(108, 94,
      boarDefs(p) +
      '<ellipse class="rig-walk-shd" cx="56" cy="90" rx="22" ry="3.8" fill="#2A441A" opacity=".32"/>' +
      '<g class="rig-leg-b"><path d="M56,63 L60,84 H70 L66,63 Z" fill="#2E654B" ' + INK + '/><ellipse cx="65" cy="87" rx="6" ry="3" fill="#2B2622" ' + INK2 + '/></g>' +
      '<g class="rig-leg-a"><path d="M44,63 L40,84 H50 L54,63 Z" fill="url(#' + p + '-pants)" ' + INK + '/><ellipse cx="44" cy="87" rx="6" ry="3" fill="#35302B" ' + INK2 + '/></g>' +
      '<g class="rig-walk-body">' +
        /* Hồ lô vàng lắc phía sau lưng bên phải */
        '<g transform="translate(74,52) rotate(18)"><g class="rig-sway" style="--ox:50%;--oy:10%;animation-duration:1.1s">' +
          '<path d="M0,-8 C3,-8 4,-4 2.5,-1 C5,1 6,5 4,8 C2,10 -2,10 -4,8 C-6,5 -5,1 -2.5,-1 C-4,-4 -3,-8 0,-8 Z" fill="url(#' + p + '-gourd)" ' + INK2 + '/>' +
          '<path d="M-2.5,-1 H2.5" stroke="#9C4835" stroke-width="1.5"/>' +
        '</g></g>' +
        /* Cánh tay sau vung */
        '<g class="rig-arm-b"><path d="M66,51 C74,56 76,64 72,69 L66,66 C69,62 67,58 63,55 Z" fill="#7D5335" ' + INK2 + '/></g>' +
        /* Thân trụ liền đầu hướng nhẹ sang trái */
        '<path d="M41,23 C41,14 69,14 69,24 L70,64 C60,67 48,67 39,64 Z" fill="url(#' + p + '-fur)" ' + INK + '/>' +
        '<path d="M43,49 L68,61" stroke="#38281D" stroke-width="2" stroke-linecap="round"/>' +
        /* Khăn xanh cổ vịt bay nhẹ về sau */
        '<path d="M39,48 Q55,55 70,48 Q64,56 54,56 Q44,56 39,48 Z" fill="#328273" ' + INK2 + '/>' +
        '<g transform="translate(68,49)"><g class="rig-sway" style="--ox:10%;--oy:40%;animation-duration:.9s">' +
          '<path d="M0,0 L11,-3 L9,4 L0,4 Z" fill="#328273" ' + INKF + '/>' +
        '</g></g>' +
        '<path d="M39,63 Q55,67 70,63" fill="none" stroke="#9C4835" stroke-width="3.2" stroke-linecap="round"/>' +
        '<g class="rig-head" style="transform-origin:52% 36%">' +
          boarFaceDetails(53, 34, -1.6) +
        '</g>' +
        /* Tay vác bồ cào cán gỗ hướng sang trái */
        '<g class="rig-arm-a" style="transform-origin:48% 55%">' +
          '<g transform="translate(52,48) rotate(-18)">' +
            '<path d="M-40,0 L36,0" stroke="#261F1B" stroke-width="4.4" stroke-linecap="round"/>' +
            '<path d="M-40,0 L36,0" stroke="#7A5B3E" stroke-width="2.4" stroke-linecap="round"/>' +
            '<path d="M-42,-8 L-38,5 M-42,-7 L-47,-4 M-41,-3 L-46,0 M-40,1 L-45,4 M-39,4 L-44,7" fill="none" stroke="#261F1B" stroke-width="2.3" stroke-linecap="round"/>' +
            '<path d="M-42,-8 L-38,5 M-42,-6 L-46,-3.5 M-41,-2.5 L-45.5,0 M-40,1 L-44.5,3.5" fill="none" stroke="#7E8686" stroke-width="1.2" stroke-linecap="round"/>' +
          '</g>' +
          '<path d="M51,54 C44,57 38,55 37,50 L43,49 C45,51 48,52 52,51 Z" fill="url(#' + p + '-fur)" ' + INK2 + '/>' +
          '<circle cx="40" cy="51" r="3.4" fill="#9C6C48" ' + INK2 + '/>' +
        '</g>' +
      '</g>'
    );
  }

  /* =========================================================================
     2. CÓC TINH (蛤蟆精 · vai Đường Tăng)
        Thấp nhỏ nhất đoàn (78×84 khi đứng), lưng tròn, da đầu xanh lá cóc #839E59,
        bầu họng & cằm rộng phồng màu kem phớt xanh #DCE4CE, 2 mắt lồi hẳn hai bên
        con ngươi dọc, mũ Tỳ Lư 5 cánh sen đỏ cam #C84B35 / #E08E5B có 2 dải đỏ,
        áo trong xanh rêu nhạt #B4AF6F + cà sa chắp vá cam đỏ #C84328 & ô vàng đất #D1A04E,
        hai bàn tay cóc xanh chắp niệm Phật trước cằm.
     ========================================================================= */
  function frogDefs(p) {
    return '<defs>' +
      '<linearGradient id="' + p + '-skin" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#92AD66"/><stop offset="60%" stop-color="#839E59"/><stop offset="100%" stop-color="#66803F"/></linearGradient>' +
      '<linearGradient id="' + p + '-throat" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#E7EFE0"/><stop offset="55%" stop-color="#DCE4CE"/><stop offset="100%" stop-color="#CFC9AF"/></linearGradient>' +
      '<linearGradient id="' + p + '-robe" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#C5C184"/><stop offset="100%" stop-color="#B4AF6F"/></linearGradient>' +
      '<linearGradient id="' + p + '-kasaya" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#D95232"/><stop offset="100%" stop-color="#C84328"/></linearGradient>' +
    '</defs>';
  }

  function frogHead(p, cx, cy, delay) {
    var d = delay ? ' style="animation-delay:' + delay + 's"' : '';
    return '<g transform="translate(' + cx + ',' + cy + ')"><g class="rig-head">' +
      /* 2 dải lụa đỏ mũ Tỳ Lư rủ hai bên đầu */
      '<path d="M-14,-4 C-18,6 -19,16 -17,24 L-12,24 C-13,15 -13,6 -10,-3 Z" fill="#C84B35" ' + INKF + '/>' +
      '<path d="M14,-4 C18,6 19,16 17,24 L12,24 C13,15 13,6 10,-3 Z" fill="#C84B35" ' + INKF + '/>' +
      /* Đầu ếch rộng với 2 hốc mắt lồi hai bên thái dương */
      '<path d="M-16,4 C-19,-3 -18,-13 -11,-15 C-6,-17 6,-17 11,-15 C18,-13 19,-3 16,4 C17,12 10,17 0,17 C-10,17 -17,12 -16,4 Z" fill="url(#' + p + '-skin)" ' + INK + '/>' +
      /* Bầu họng & cằm cóc phồng to màu kem phớt xanh #DCE4CE chiếm trọn nửa dưới mặt */
      '<path d="M-15.5,3 C-7,-1 7,-1 15.5,3 C16.5,11 10,17 0,17 C-10,17 -16.5,11 -15.5,3 Z" fill="url(#' + p + '-throat)" ' + INKF + '/>' +
      '<path d="M-8,6 L-7,13 M-2,5 L-2,14 M4,5 L4,14 M9,6 L8,13" stroke="#A7B096" stroke-width="0.95" opacity=".7" stroke-linecap="round"/>' +
      /* Nếp nhăn nhỏ giữa sống mũi ếch */
      '<path d="M-3,-6 L-2,-2 M3,-6 L2,-2" stroke="#485E2B" stroke-width="1.2" stroke-linecap="round"/>' +
      /* 2 Mắt cóc to lồi hẳn hai bên thái dương + con ngươi dọc */
      '<g class="rig-blink"' + d + '>' +
        '<ellipse cx="-14" cy="-3.5" rx="4.8" ry="6.2" fill="#DCE2D3" ' + INK2 + '/>' +
        '<ellipse cx="-15.2" cy="-3.2" rx="1.5" ry="2.9" fill="#1E2414"/>' +
        '<ellipse cx="14" cy="-3.5" rx="4.8" ry="6.2" fill="#DCE2D3" ' + INK2 + '/>' +
        '<ellipse cx="15.2" cy="-3.2" rx="1.5" ry="2.9" fill="#1E2414"/>' +
      '</g>' +
      /* Đường miệng ếch cao cong rộng */
      '<path d="M-15,3 C-6,-0.5 6,-0.5 15,3" fill="none" stroke="#261F1B" stroke-width="1.5" stroke-linecap="round"/>' +
      /* Mũ Tỳ Lư 5 cánh sen đỏ cam #C84B35 / lòng cánh #E08E5B */
      '<g transform="translate(0,-14)">' +
        '<path d="M-13,4 L-15,-7 L-9,-3 L-7,-11 L-2,-4 L0,-13 L2,-4 L7,-11 L9,-3 L15,-7 L13,4 Z" fill="#C84B35" ' + INK2 + '/>' +
        '<path d="M-11,3 L-12,-4 L-8,-1 Z M-5,3 L-6,-7 L-2,-2 Z M-2,3 L0,-10 L2,3 Z M2,3 L6,-7 L5,3 Z M8,-1 L12,-4 L11,3 Z" fill="#E08E5B"/>' +
        '<rect x="-13.5" y="1.5" width="27" height="3.2" rx="1.2" fill="#D4A24C" ' + INKF + '/>' +
      '</g>' +
    '</g></g>';
  }

  function buildFrogMonkStand(p) {
    return svg(78, 84,
      frogDefs(p) +
      '<ellipse class="rig-shadow" cx="39" cy="80" rx="22" ry="3.5" fill="#2A441A" opacity=".32"/>' +
      '<g class="rig-idle-body">' +
        /* Áo tràng lót rộng màu xanh rêu nhạt #B4AF6F */
        '<path d="M19,44 C17,56 16,69 18,79 C30,82 48,82 60,79 C62,69 61,56 59,44 Z" fill="url(#' + p + '-robe)" ' + INK + '/>' +
        /* Cà sa chắp vá đỏ cam #C84328 & ô vàng đất #D1A04E khoác chéo hai vạt */
        '<path d="M18,45 L28,45 L39,55 L50,45 L60,45 L62,79 L46,79 L39,57 L22,79 L16,79 Z" fill="url(#' + p + '-kasaya)" ' + INK + '/>' +
        /* Các ô chữ nhật vàng đất #D1A04E của tấm cà sa chắp vá */
        '<polygon points="20,52 27,50 28,57 20,59" fill="#D1A04E" ' + INKF + '/>' +
        '<polygon points="19,63 29,59 29,67 19,70" fill="#D1A04E" ' + INKF + '/>' +
        '<polygon points="19,73 27,70 25,77 18,77" fill="#D1A04E" ' + INKF + '/>' +
        '<polygon points="49,50 58,52 58,59 49,57" fill="#D1A04E" ' + INKF + '/>' +
        '<polygon points="48,60 59,63 59,70 49,67" fill="#D1A04E" ' + INKF + '/>' +
        '<polygon points="50,71 59,73 59,78 51,78" fill="#D1A04E" ' + INKF + '/>' +
        /* Nút thắt lụa đỏ vàng giữa ngực cà sa */
        '<circle cx="39" cy="56" r="3" fill="#E08E5B" ' + INKF + '/>' +
        /* Đầu Cóc Tinh rộng với mũ Tỳ Lư 5 cánh */
        frogHead(p, 39, 32, -1.2) +
        /* Tay áo xanh rêu & hai bàn tay cóc xanh #839E59 chắp niệm Phật ngay trước cằm */
        '<path d="M21,49 C24,54 31,55 37,51 L37,56 C30,60 22,58 19,54 Z" fill="url(#' + p + '-robe)" ' + INK2 + '/>' +
        '<path d="M36.5,51 C36,45 38,39 39.5,39 C41,39 42.5,45 42,51 C40.5,52.5 38,52.5 36.5,51 Z" fill="#839E59" ' + INK2 + '/>' +
        '<line x1="39.5" y1="40" x2="39.5" y2="51" stroke="#261F1B" stroke-width="1.1"/>' +
      '</g>'
    );
  }

  /* Bạch Mã đứng độc lập (bach-ma · 96×78) & dùng trong tang-di */
  function ponyDefs(p) {
    return '<defs>' +
      '<linearGradient id="' + p + '-coat" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#E5E7DF"/><stop offset="62%" stop-color="#D5D7CC"/><stop offset="100%" stop-color="#B9BDB4"/></linearGradient>' +
    '</defs>';
  }

  function buildWhitePonyStand(p) {
    return svg(96, 78,
      ponyDefs(p) +
      '<ellipse class="rig-shadow" cx="49" cy="74" rx="34" ry="4" fill="#2A441A" opacity=".28"/>' +
      /* Đuôi ngựa xù màu xám #78766A rũ dài phía phải (lộ rõ sau lưng Chồn Vàng) */
      '<g transform="translate(75,32)"><g class="rig-sway" style="--ox:10%;--oy:12%;animation-duration:1.6s">' +
        '<path d="M0,0 C11,2 17,15 15,32 L10,27 L7,34 C4,23 4,12 0,6 Z" fill="#78766A" ' + INK2 + '/>' +
        '<path d="M4,6 C10,12 12,21 11,28" fill="none" stroke="#53524A" stroke-width="1.2" stroke-linecap="round"/>' +
      '</g></g>' +
      /* 4 chân ngựa nhỏ vững chắc + móng sẫm #3A3531 */
      '<path d="M31,52 L29,71 H35 L37,52 Z" fill="#B9BDB4" ' + INK2 + '/>' +
      '<rect x="28.5" y="69" width="7" height="3.8" rx="1" fill="#3A3531" ' + INKF + '/>' +
      '<path d="M63,52 L65,71 H71 L69,52 Z" fill="#B9BDB4" ' + INK2 + '/>' +
      '<rect x="64.5" y="69" width="7" height="3.8" rx="1" fill="#3A3531" ' + INKF + '/>' +
      '<path d="M38,53 L36,72 H43 L44,53 Z" fill="url(#' + p + '-coat)" ' + INK + '/>' +
      '<rect x="35.5" y="70" width="8" height="4" rx="1" fill="#3A3531" ' + INKF + '/>' +
      '<path d="M70,52 L73,72 H80 L76,52 Z" fill="url(#' + p + '-coat)" ' + INK + '/>' +
      '<rect x="72.5" y="70" width="8" height="4" rx="1" fill="#3A3531" ' + INKF + '/>' +
      '<g class="rig-idle-body">' +
        /* Thân ngựa trắng nhỏ hơi mập tròn #D5D7CC */
        '<path d="M23,36 C25,24 34,21 41,28 C51,30 65,28 74,28 C82,30 83,49 74,55 C62,59 42,59 31,54 C23,50 21,43 23,36 Z" fill="url(#' + p + '-coat)" ' + INK + '/>' +
        '<path d="M30,49 C45,55 64,55 76,48 C72,55 60,57 48,57 C37,57 32,54 30,49 Z" fill="#B9BDB4" opacity=".75"/>' +
        /* Vòng dây thừng gai buộc gọn quanh cổ (không che mặt hay mõm) */
        '<path d="M24,41 Q33,39 39,29" fill="none" stroke="#261F1B" stroke-width="4.4" stroke-linecap="round"/>' +
        '<path d="M24,41 Q33,39 39,29" fill="none" stroke="#8A6A42" stroke-width="2.4" stroke-linecap="round"/>' +
        '<circle cx="24.5" cy="41.5" r="2.2" fill="#9B794E" stroke="#261F1B" stroke-width="1"/>' +
        /* Cổ & đầu ngựa nhỏ quay sang trái, bờm xám ngắn #78766A, gương mặt thoáng rõ */
        '<g transform="translate(26,27)"><g class="rig-head" style="transform-origin:70% 70%;animation-duration:2.2s">' +
          '<path d="M-2,-11 L-7,-20 L2,-14 Z" fill="#D5D7CC" ' + INK2 + '/>' +
          '<path d="M4,-12 L5,-20 L9,-13 Z" fill="#D5D7CC" ' + INK2 + '/>' +
          '<path d="M4,-10 C12,-7 15,2 12,11 L7,8 L8,0 L4,-6 Z" fill="#78766A" ' + INKF + '/>' +
          '<path d="M-5,-10 C3,-15 11,-11 10,-1 C9,6 -2,12 -12,14 C-19,14 -23,10 -22,4 C-21,-2 -12,-5 -5,-10 Z" fill="url(#' + p + '-coat)" ' + INK + '/>' +
          '<ellipse cx="-18" cy="7" rx="1.4" ry="1.1" fill="#52463E"/>' +
          '<path d="M-21,10.5 Q-16,11.5 -12,10" fill="none" stroke="#4D423A" stroke-width="1.2" stroke-linecap="round"/>' +
          '<g class="rig-blink" style="animation-delay:-2.1s">' +
            '<circle cx="-7" cy="-2" r="2.8" fill="#FAF8F0" ' + INKF + '/>' +
            '<circle cx="-7.5" cy="-1.6" r="1.35" fill="#261F1B"/>' +
            '<path d="M-10.5,-3.6 L-3.5,-2.6" stroke="#261F1B" stroke-width="1.5" stroke-linecap="round"/>' +
          '</g>' +
        '</g></g>' +
      '</g>'
    );
  }

  /* Cóc Tinh chắp tay cưỡi chú Bạch Mã nhỏ bước kiệu sang trái (tang-di · 130×126) */
  function buildFrogOnPonyWalk(p) {
    return svg(130, 126,
      frogDefs(p) +
      ponyDefs(p + '-h') +
      '<ellipse class="rig-walk-shd" cx="68" cy="121" rx="40" ry="5" fill="#2A441A" opacity=".32"/>' +
      /* Đuôi ngựa xù xám #78766A bay phía phải */
      '<g transform="translate(103,75)"><g class="rig-sway" style="--ox:8%;--oy:15%;animation-duration:1.1s">' +
        '<path d="M0,0 C14,3 20,17 17,33 L12,28 L9,35 C6,24 6,13 0,7 Z" fill="#78766A" ' + INK2 + '/>' +
      '</g></g>' +
      /* 4 chân ngựa bước kiệu */
      '<g class="rig-trot-b"><path d="M41,94 L38,116 H45 L48,94 Z" fill="#B9BDB4" ' + INK2 + '/><rect x="37.5" y="114" width="8" height="4" rx="1" fill="#3A3531" ' + INKF + '/></g>' +
      '<g class="rig-trot-a"><path d="M87,94 L84,116 H91 L94,94 Z" fill="#B9BDB4" ' + INK2 + '/><rect x="83.5" y="114" width="8" height="4" rx="1" fill="#3A3531" ' + INKF + '/></g>' +
      '<g class="rig-trot-a"><path d="M49,95 L47,118 H54 L56,95 Z" fill="url(#' + p + '-h-coat)" ' + INK + '/><rect x="46.5" y="116" width="8" height="4" rx="1" fill="#3A3531" ' + INKF + '/></g>' +
      '<g class="rig-trot-b"><path d="M96,95 L99,118 H106 L103,95 Z" fill="url(#' + p + '-h-coat)" ' + INK + '/><rect x="98.5" y="116" width="8" height="4" rx="1" fill="#3A3531" ' + INKF + '/></g>' +
      '<g class="rig-walk-body">' +
        /* Thân Bạch Mã nhỏ #D5D7CC */
        '<path d="M32,74 C34,60 44,56 52,67 C65,71 84,70 98,69 C108,71 110,92 98,98 C84,103 55,103 42,98 C32,94 30,84 32,74 Z" fill="url(#' + p + '-h-coat)" ' + INK + '/>' +
        '<path d="M40,93 C58,99 84,99 101,91 C96,98 83,101 66,101 C51,101 43,98 40,93 Z" fill="#B9BDB4" opacity=".72"/>' +
        /* Đầu Bạch Mã quay sang trái */
        '<g transform="translate(36,64)"><g class="rig-head" style="transform-origin:75% 75%;animation-duration:1.7s">' +
          '<path d="M-3,-13 L-9,-23 L1,-16 Z" fill="#D5D7CC" ' + INK2 + '/>' +
          '<path d="M3,-14 L4,-23 L9,-15 Z" fill="#D5D7CC" ' + INK2 + '/>' +
          '<path d="M4,-12 C13,-9 17,1 13,12 L8,8 L9,-1 L4,-7 Z" fill="#78766A" ' + INKF + '/>' +
          '<path d="M-6,-11 C2,-17 12,-12 11,-1 C10,7 -2,14 -14,16 C-22,16 -27,11 -26,4 C-25,-2 -14,-6 -6,-11 Z" fill="url(#' + p + '-h-coat)" ' + INK + '/>' +
          '<ellipse cx="-21" cy="8" rx="1.5" ry="1.1" fill="#52463E"/>' +
          '<g class="rig-blink" style="animation-delay:-1.9s">' +
            '<circle cx="-8" cy="-2" r="3" fill="#FAF8F0" ' + INKF + '/>' +
            '<circle cx="-8.6" cy="-1.5" r="1.4" fill="#261F1B"/>' +
            '<path d="M-12,-4 L-4,-2.8" stroke="#261F1B" stroke-width="1.6" stroke-linecap="round"/>' +
          '</g>' +
          /* Dây cương đi gọn dưới cằm về yên, không cắt ngang mắt/trán */
          '<path d="M-16,13 Q-2,13 24,10" fill="none" stroke="#8A6A42" stroke-width="1.8" stroke-linecap="round"/>' +
        '</g></g>' +
        /* Tấm vải đỏ vàng làm yên ngựa */
        '<path d="M55,70 H92 L95,90 H52 Z" fill="#D1A04E" ' + INK2 + '/>' +
        '<path d="M58,73 H89 L91,87 H56 Z" fill="#C84328"/>' +
        /* Cóc Tinh ngồi chắp tay niệm Phật trên lưng ngựa */
        '<path d="M56,49 C64,47 80,47 88,49 L92,82 C80,87 64,87 52,82 Z" fill="url(#' + p + '-robe)" ' + INK + '/>' +
        '<path d="M55,50 L64,50 L72,58 L81,50 L89,50 L92,82 L78,82 L72,60 L58,82 L52,82 Z" fill="url(#' + p + '-kasaya)" ' + INK + '/>' +
        '<polygon points="56,57 63,55 64,63 56,65" fill="#D1A04E" ' + INKF + '/>' +
        '<polygon points="81,55 89,57 89,65 81,63" fill="#D1A04E" ' + INKF + '/>' +
        '<polygon points="81,68 90,70 90,78 82,76" fill="#D1A04E" ' + INKF + '/>' +
        frogHead(p, 72, 36, -0.8) +
        '<path d="M69.5,55 C69,49 71,44 72.5,44 C74,44 75.5,49 75,55 Z" fill="#839E59" ' + INK2 + '/>' +
      '</g>'
    );
  }

  /* =========================================================================
     3. KHỈ ĐỘT TINH (猩猩怪 · vai Tôn Ngộ Không)
        To lớn đồ sộ nhất đoàn (116×132), dáng quả lê vai xuôi rộng lông nâu đen #362F29,
        mặt nạ khỉ hình trái tim/kim cương màu cam đỏ rực #DC682F viền trắng kem #E4DFD3,
        mắt tròn trắng #FFFFFF ngươi chấm đen tí hon, miệng ngang thẳng rộng,
        kim quan nhỏ cắm 2 sợi lông trĩ vàng cát #D8C374 cong dài vút 2 bên,
        khăn cổ xám xanh ô-liu #9D9C70 thắt nơ trước ngực, ngực lông đen trần,
        2 tay khổng lồ đan lễ phép trước bụng (dáng đứng), váy da báo vàng #D5A438
        đốm nâu đen #463018 có hàng tua rua sáng #C9BA8B, quần thụng xanh xám #5B7A80.
     ========================================================================= */
  function gorillaDefs(p) {
    return '<defs>' +
      '<linearGradient id="' + p + '-fur" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#433B34"/><stop offset="50%" stop-color="#362F29"/><stop offset="100%" stop-color="#29231E"/></linearGradient>' +
      '<linearGradient id="' + p + '-mask" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#E87138"/><stop offset="100%" stop-color="#DC682F"/></linearGradient>' +
      '<linearGradient id="' + p + '-scarf" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#B0B387"/><stop offset="100%" stop-color="#9D9C70"/></linearGradient>' +
      '<linearGradient id="' + p + '-skirt" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#E3B548"/><stop offset="100%" stop-color="#D5A438"/></linearGradient>' +
      '<linearGradient id="' + p + '-pants" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#6F9096"/><stop offset="100%" stop-color="#5B7A80"/></linearGradient>' +
    '</defs>';
  }

  function gorillaHead(p, cx, cy, delay, faceLeft) {
    var d = delay ? ' style="animation-delay:' + delay + 's"' : '';
    var dir = faceLeft ? -1 : 1;
    return '<g transform="translate(' + cx + ',' + cy + ') scale(' + dir + ',1)"><g class="rig-head">' +
      /* 2 sợi lông trĩ vàng cát #D8C374 cong dài vút tỏa sang trái & phải */
      '<g transform="translate(0,-19)"><g class="rig-sway" style="--ox:50%;--oy:95%;animation-duration:2.1s">' +
        '<path d="M-1,0 C-10,-21 -30,-22 -44,-3 C-32,-14 -14,-14 -3,1 Z" fill="#D8C374" ' + INK2 + '/>' +
        '<path d="M-12,-14 L-15,-10 M-22,-15 L-24,-10 M-32,-12 L-33,-7" stroke="#6E532A" stroke-width="1.15" stroke-linecap="round"/>' +
        '<path d="M1,0 C11,-20 33,-21 48,-4 C34,-14 15,-13 3,1 Z" fill="#D8C374" ' + INK2 + '/>' +
        '<path d="M13,-14 L16,-10 M24,-15 L26,-10 M35,-12 L37,-7" stroke="#6E532A" stroke-width="1.15" stroke-linecap="round"/>' +
      '</g></g>' +
      /* Kim quan nhỏ đỏ–vàng trên chỏm tóc đỉnh đầu */
      '<path d="M-7,-17 L-5,-23 L0,-21 L5,-23 L7,-17 Z" fill="#C84328" ' + INKF + '/>' +
      '<path d="M-8,-15 Q0,-19 8,-15 L7,-12 Q0,-15 -7,-12 Z" fill="#E0B046" ' + INKF + '/>' +
      /* Tai khỉ đột nhỏ tròn hai bên */
      '<ellipse cx="-16.5" cy="1" rx="3.2" ry="4.5" fill="#362F29" ' + INK2 + '/>' +
      '<ellipse cx="16.5" cy="1" rx="3.2" ry="4.5" fill="#362F29" ' + INK2 + '/>' +
      /* Hộp sọ khỉ đột lông nâu đen #362F29 */
      '<path d="M-16,-2 C-17,-14 -8,-18 0,-18 C8,-18 17,-14 16,-2 C18,6 15,15 0,17 C-15,15 -18,6 -16,-2 Z" fill="url(#' + p + '-fur)" ' + INK + '/>' +
      /* MẶT NẠ KHỈ HÌNH TRÁI TIM/KIM CƯƠNG CAM ĐỎ #DC682F VIỀN TRẮNG KEM #E4DFD3 */
      '<path d="M0,-8 C-4,-13 -12,-10 -12,-3 C-12,2 -14,5 -11,8 L0,15 L11,8 C14,5 12,2 12,-3 C12,-10 4,-13 0,-8 Z" fill="url(#' + p + '-mask)" stroke="#E4DFD3" stroke-width="2.1" stroke-linejoin="round"/>' +
      '<path d="M0,-8 C-4,-13 -12,-10 -12,-3 C-12,2 -14,5 -11,8 L0,15 L11,8 C14,5 12,2 12,-3 C12,-10 4,-13 0,-8 Z" fill="none" stroke="#261F1B" stroke-width="0.9" stroke-linejoin="round"/>' +
      /* Đôi mắt tròn trắng dã #FFFFFF chấm ngươi đen tí hon ngây ngô */
      '<g class="rig-blink"' + d + '>' +
        '<circle cx="-4.8" cy="-2" r="3.4" fill="#FFFFFF" ' + INKF + '/>' +
        '<circle cx="-4.8" cy="-2" r="0.95" fill="#1A1614"/>' +
        '<circle cx="4.8" cy="-2" r="3.4" fill="#FFFFFF" ' + INKF + '/>' +
        '<circle cx="4.8" cy="-2" r="0.95" fill="#1A1614"/>' +
      '</g>' +
      /* 2 lỗ mũi tí hon + Đường miệng ngang thẳng rộng hiền lành */
      '<circle cx="-1.3" cy="3.2" r="0.7" fill="#3A1F14"/><circle cx="1.3" cy="3.2" r="0.7" fill="#3A1F14"/>' +
      '<path d="M-9.5,6.8 Q0,6.2 9.5,6.8" fill="none" stroke="#2B1810" stroke-width="1.5" stroke-linecap="round"/>' +
    '</g></g>';
  }

  function buildGorillaStand(p) {
    return svg(116, 132,
      gorillaDefs(p) +
      '<ellipse class="rig-shadow" cx="58" cy="128" rx="34" ry="4.5" fill="#2A441A" opacity=".32"/>' +
      '<g class="rig-idle-body">' +
        /* Quần thụng xanh xám #5B7A80 + giày vải đen */
        '<path d="M32,104 H84 C84,115 79,123 72,124 L61,123 L58,116 L55,123 L44,124 C37,123 32,115 32,104 Z" fill="url(#' + p + '-pants)" ' + INK + '/>' +
        '<path d="M46,112 L48,122 M70,112 L68,122" stroke="#3F585D" stroke-width="1.2" opacity=".65"/>' +
        '<ellipse cx="48" cy="126" rx="7.5" ry="3.2" fill="#2C2622" ' + INK2 + '/>' +
        '<ellipse cx="68" cy="126" rx="7.5" ry="3.2" fill="#2C2622" ' + INK2 + '/>' +
        /* Váy da báo vàng nghệ #D5A438 đốm nâu đen #463018 + hàng tua rua sáng #C9BA8B */
        '<path d="M28,83 H88 L90,106 H26 Z" fill="url(#' + p + '-skirt)" ' + INK + '/>' +
        '<ellipse cx="36" cy="96" rx="4.2" ry="3.2" fill="#463018"/><ellipse cx="44" cy="102" rx="3.5" ry="2.6" fill="#463018"/>' +
        '<ellipse cx="78" cy="95" rx="4.5" ry="3.4" fill="#463018"/><ellipse cx="70" cy="102" rx="3.8" ry="2.7" fill="#463018"/>' +
        '<ellipse cx="58" cy="101" rx="3.5" ry="2.5" fill="#463018"/>' +
        /* Hàng tua rua sợi sáng #C9BA8B dọc gấu váy */
        '<path d="M27,106 H89 L89,110 H27 Z" fill="#C9BA8B" ' + INKF + '/>' +
        '<path d="M32,106 V110 M38,106 V110 M44,106 V110 M50,106 V110 M56,106 V110 M62,106 V110 M68,106 V110 M74,106 V110 M80,106 V110 M85,106 V110" stroke="#7A6B45" stroke-width="1"/>' +
        /* Dây thắt lưng đen buộc cạp váy da báo */
        '<path d="M29,84 Q58,89 87,84" fill="none" stroke="#26201B" stroke-width="3.2" stroke-linecap="round"/>' +
        /* Thân quả lê vạm vỡ vai rộng ngực lông nâu đen trần #362F29 */
        '<path d="M18,74 C16,52 33,43 58,43 C83,43 100,52 98,74 C98,87 92,94 86,96 L30,96 C24,94 18,87 18,74 Z" fill="url(#' + p + '-fur)" ' + INK + '/>' +
        /* Khăn choàng cổ xám xanh ô-liu #9D9C70 thắt nơ buông trước ngực */
        '<path d="M30,48 C40,56 76,56 86,48 C83,59 73,63 58,63 C43,63 33,59 30,48 Z" fill="url(#' + p + '-scarf)" ' + INK2 + '/>' +
        '<path d="M54,60 L49,76 L55,75 L58,63 L61,75 L67,76 L62,60 Z" fill="url(#' + p + '-scarf)" ' + INK2 + '/>' +
        '<ellipse cx="58" cy="60.5" rx="4.5" ry="3.2" fill="#8C8D64" ' + INKF + '/>' +
        /* Hai cánh tay khổng lồ vòng xuống đan hai bàn tay lễ phép trước bụng */
        '<path d="M22,64 C16,78 21,92 38,96 L59,97 C64,97 64,89 58,88 L42,87 C32,84 29,76 31,66" fill="url(#' + p + '-fur)" ' + INK + '/>' +
        '<path d="M94,64 C100,78 95,92 78,96 L56,97 C51,97 51,89 57,88 L74,87 C84,84 87,76 85,66" fill="url(#' + p + '-fur)" ' + INK + '/>' +
        '<path d="M51,91 Q58,88 65,91 M53,95 Q58,93 63,95" fill="none" stroke="#1C1714" stroke-width="1.3" stroke-linecap="round"/>' +
        /* Đầu Khỉ Đột Tinh với mặt nạ cam viền trắng & 2 lông trĩ dài */
        gorillaHead(p, 58, 38, -0.4, false) +
      '</g>'
    );
  }

  function buildGorillaWalk(p) {
    return svg(128, 132,
      gorillaDefs(p) +
      '<ellipse class="rig-walk-shd" cx="64" cy="128" rx="34" ry="4.5" fill="#2A441A" opacity=".32"/>' +
      '<g class="rig-leg-b"><path d="M68,104 L73,124 H84 L80,104 Z" fill="#466066" ' + INK + '/><ellipse cx="78" cy="126" rx="7.2" ry="3.2" fill="#231E1B" ' + INK2 + '/></g>' +
      '<g class="rig-leg-a"><path d="M46,104 L42,124 H54 L58,104 Z" fill="url(#' + p + '-pants)" ' + INK + '/><ellipse cx="47" cy="126" rx="7.2" ry="3.2" fill="#2C2622" ' + INK2 + '/></g>' +
      '<g class="rig-walk-body">' +
        /* Tay sau vung nhẹ */
        '<g class="rig-arm-b"><path d="M84,62 C95,72 97,85 91,95 L82,92 C86,83 84,74 78,67 Z" fill="#29231E" ' + INK + '/></g>' +
        /* Váy da báo + tua rua */
        '<path d="M36,84 H92 L95,107 H34 Z" fill="url(#' + p + '-skirt)" ' + INK + '/>' +
        '<ellipse cx="44" cy="96" rx="4" ry="3" fill="#463018"/><ellipse cx="64" cy="98" rx="4" ry="3" fill="#463018"/><ellipse cx="83" cy="95" rx="4.2" ry="3" fill="#463018"/>' +
        '<path d="M34,106 H94 L94,110 H34 Z" fill="#C9BA8B" ' + INKF + '/>' +
        /* Thân lưng gù to rộng tiến sang trái */
        '<path d="M32,68 C31,48 47,42 68,43 C88,44 98,55 95,74 C94,84 90,91 84,94 L40,94 C35,89 32,80 32,68 Z" fill="url(#' + p + '-fur)" ' + INK + '/>' +
        /* Khăn cổ xám xanh ô-liu bay về sau */
        '<path d="M38,49 Q62,59 86,50 Q78,61 60,61 Q44,61 38,49 Z" fill="url(#' + p + '-scarf)" ' + INK2 + '/>' +
        '<g transform="translate(84,52)"><g class="rig-sway" style="--ox:10%;--oy:45%;animation-duration:1s">' +
          '<path d="M0,0 L16,-4 L13,5 L0,6 Z" fill="#9D9C70" ' + INK2 + '/>' +
        '</g></g>' +
        gorillaHead(p, 58, 39, -1.3, true) +
        /* Tay trước vác gậy gỗ mộc đai đồng chéo vai */
        '<g class="rig-arm-a" style="transform-origin:54% 55%">' +
          '<g transform="translate(64,67) rotate(-20)">' +
            '<rect x="-52" y="-4" width="104" height="8" rx="3.5" fill="#7A5B3E" ' + INK + '/>' +
            '<rect x="-46" y="-4.5" width="11" height="9" rx="1.5" fill="#D5A438" ' + INK2 + '/>' +
            '<rect x="33" y="-4.5" width="11" height="9" rx="1.5" fill="#D5A438" ' + INK2 + '/>' +
          '</g>' +
          '<path d="M56,64 C47,69 43,75 45,80 L55,78 C55,74 58,70 64,67 Z" fill="url(#' + p + '-fur)" ' + INK + '/>' +
          '<circle cx="47" cy="73" r="5.5" fill="#362F29" ' + INK2 + '/>' +
        '</g>' +
      '</g>'
    );
  }

  /* =========================================================================
     4. CHỒN VÀNG TINH (黄鼠狼精 · vai Sa Tăng)
        Mặt tròn hơi bè kiểu mặt mèo màu vàng nghệ đất #C4B051, mắt vàng lục con ngươi dọc,
        khăn vải xám nhạt #A6A497 buộc 2 tai thỏ vểnh trên đỉnh trái,
        bộ râu quai nón giả rậm màu nâu đen #362E23 + ria mép vểnh hai bên,
        tràng hạt gỗ nâu khổng lồ #7C5230, áo gi-lê xanh chàm xám #54657D ngoài áo dài xám #ACAE99,
        ngồi trên kiện hành lý vuông nâu rêu #686135 buộc dây chữ thập + túi vải cát #B89B58 + lưỡi xẻng cong.
     ========================================================================= */
  function weaselDefs(p) {
    return '<defs>' +
      '<linearGradient id="' + p + '-fur" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#D4C162"/><stop offset="60%" stop-color="#C4B051"/><stop offset="100%" stop-color="#A8943B"/></linearGradient>' +
      '<linearGradient id="' + p + '-vest" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#647791"/><stop offset="100%" stop-color="#54657D"/></linearGradient>' +
      '<linearGradient id="' + p + '-robe" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#BEC0AD"/><stop offset="100%" stop-color="#ACAE99"/></linearGradient>' +
      '<linearGradient id="' + p + '-bale" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#7B7345"/><stop offset="100%" stop-color="#686135"/></linearGradient>' +
    '</defs>';
  }

  function weaselHead(p, cx, cy, delay) {
    var d = delay ? ' style="animation-delay:' + delay + 's"' : '';
    return '<g transform="translate(' + cx + ',' + cy + ')"><g class="rig-head">' +
      /* Bộ râu quai nón giả rậm rạp màu nâu đen #362E23 ôm quanh cằm & má */
      '<path d="M-19,2 C-22,10 -15,17 0,18 C15,17 22,10 19,2 C14,8 -14,8 -19,2 Z" fill="#362E23" ' + INK2 + '/>' +
      /* Đầu chồn tròn hơi bè kiểu mặt mèo vàng nghệ #C4B051 */
      '<path d="M-16,-4 C-17,-14 15,-14 16,-4 C18,3 14,12 0,13 C-14,12 -18,3 -16,-4 Z" fill="url(#' + p + '-fur)" ' + INK + '/>' +
      /* Khăn vải xám nhạt #A6A497 quấn đầu + 2 tai thỏ thắt nút trên đỉnh trái */
      '<path d="M-16,-7 C-14,-16 14,-16 16,-7 C8,-10 -8,-10 -16,-7 Z" fill="#A6A497" ' + INK2 + '/>' +
      '<path d="M-12,-12 C-17,-18 -21,-17 -22,-13 C-17,-12 -13,-10 -10,-10 Z" fill="#A6A497" ' + INK2 + '/>' +
      '<path d="M-9,-12 C-11,-19 -5,-20 -1,-14 L-6,-10 Z" fill="#929184" ' + INK2 + '/>' +
      '<path d="M-12,-10 Q0,-13 12,-10" fill="none" stroke="#737266" stroke-width="1.1"/>' +
      /* Đôi mắt vàng lục con ngươi dọc sắc nét */
      '<g class="rig-blink"' + d + '>' +
        '<ellipse cx="-6.5" cy="-1.2" rx="3.4" ry="2.6" fill="#E6E896" ' + INKF + '/>' +
        '<ellipse cx="-6.5" cy="-1.2" rx="1.05" ry="2.2" fill="#1F1B16"/>' +
        '<ellipse cx="6.5" cy="-1.2" rx="3.4" ry="2.6" fill="#E6E896" ' + INKF + '/>' +
        '<ellipse cx="6.5" cy="-1.2" rx="1.05" ry="2.2" fill="#1F1B16"/>' +
      '</g>' +
      /* Mũi đen nhỏ tam giác + Ria mép vểnh hai bên nổi trên mặt vàng */
      '<polygon points="-2.5,2.5 2.5,2.5 0,5.2" fill="#261F1B"/>' +
      '<path d="M0,5.2 C-4,5 -9,6.5 -14,10 C-9,9 -4,8 0,7.5 C4,8 9,9 14,10 C9,6.5 4,5 0,5.2 Z" fill="#362E23" ' + INKF + '/>' +
      '<path d="M-12,11 L-14,15 M-5,13 L-6,16 M5,13 L6,16 M12,11 L14,15" stroke="#1E1813" stroke-width="1" stroke-linecap="round"/>' +
    '</g></g>';
  }

  function bigPrayerBeads(cx, cy) {
    var pts = [[-13,-1],[-9,3],[-4,5.5],[2,6],[8,4.5],[13,1.5],[16,-2.5]];
    return pts.map(function (pt) {
      return '<circle cx="' + (cx + pt[0]) + '" cy="' + (cy + pt[1]) + '" r="3.9" fill="#7C5230" ' + INKF + '/>' +
             '<circle cx="' + (cx + pt[0] - 1.1) + '" cy="' + (cy + pt[1] - 1.1) + '" r="1" fill="#B58458" opacity=".65"/>';
    }).join('');
  }

  function buildWeaselStand(p) {
    return svg(102, 98,
      weaselDefs(p) +
      '<ellipse class="rig-shadow" cx="56" cy="94" rx="36" ry="4" fill="#2A441A" opacity=".32"/>' +
      /* Lưỡi xẻng cong / liềm sắt nằm dưới cỏ bên trái kiện hành lý */
      '<path d="M6,91 C14,87 22,87 28,90 L22,94 C17,91 12,91 6,91 Z" fill="#8E9696" ' + INKF + '/>' +
      '<path d="M26,90 L38,87" stroke="#5E4B38" stroke-width="2.4" stroke-linecap="round"/>' +
      /* Túi vải vàng cát #B89B58 tựa bên phải kiện hành lý */
      '<path d="M77,70 C86,69 96,74 96,84 C96,91 88,93 78,92 Z" fill="#B89B58" ' + INK + '/>' +
      '<path d="M84,65 L87,70 L92,66" fill="#B89B58" ' + INKF + '/>' +
      /* Kiện hành lý vuông màu nâu rêu #686135 buộc dây thừng chữ thập */
      '<rect x="33" y="65" width="49" height="28" rx="5" fill="url(#' + p + '-bale)" ' + INK + '/>' +
      '<path d="M33,74 H82 M33,84 H82 M46,65 V93 M60,65 V93 M72,65 V93" stroke="#261F1B" stroke-width="1.6"/>' +
      '<g class="rig-idle-body">' +
        /* Đôi chân mặc quần sẫm buông trước kiện hàng + giày đen */
        '<path d="M34,71 L38,87 H46 L45,73 Z" fill="#3A3936" ' + INK2 + '/>' +
        '<path d="M47,72 L49,88 H56 L55,73 Z" fill="#3A3936" ' + INK2 + '/>' +
        '<ellipse cx="42" cy="89" rx="4.5" ry="2.6" fill="#231E1B" ' + INKF + '/>' +
        '<ellipse cx="52" cy="90" rx="4.5" ry="2.6" fill="#231E1B" ' + INKF + '/>' +
        /* Áo dài xám sáng #ACAE99 phủ xuống đùi */
        '<path d="M34,47 C32,57 30,68 29,76 C41,80 57,80 65,75 C66,65 65,55 62,46 Z" fill="url(#' + p + '-robe)" ' + INK + '/>' +
        /* Áo gi-lê không tay màu xanh chàm xám #54657D */
        '<path d="M36,44 L45,45 L50,55 L56,43 L66,46 L63,68 L53,66 L54,53 L42,66 L35,63 Z" fill="url(#' + p + '-vest)" ' + INK + '/>' +
        /* Tay áo xám & bàn tay đặt gọn lên đùi */
        '<path d="M35,54 C39,61 48,63 54,60 L54,65 C46,68 37,65 33,59 Z" fill="url(#' + p + '-robe)" ' + INK2 + '/>' +
        '<circle cx="53" cy="62" r="3" fill="#C4B051" ' + INKF + '/>' +
        /* Chuỗi tràng hạt gỗ nâu khổng lồ #7C5230 */
        bigPrayerBeads(49, 44) +
        /* Đầu Chồn Vàng Tinh */
        weaselHead(p, 47, 29, -1.8) +
      '</g>'
    );
  }

  function buildWeaselWalk(p) {
    return svg(122, 106,
      weaselDefs(p) +
      '<ellipse class="rig-walk-shd" cx="56" cy="102" rx="28" ry="4" fill="#2A441A" opacity=".32"/>' +
      '<g class="rig-leg-b"><path d="M58,76 L62,96 H70 L66,76 Z" fill="#2E2D2A" ' + INK2 + '/><ellipse cx="66" cy="98.5" rx="5.5" ry="2.8" fill="#1F1B18" ' + INKF + '/></g>' +
      '<g class="rig-leg-a"><path d="M46,76 L42,96 H50 L54,76 Z" fill="#3A3936" ' + INK2 + '/><ellipse cx="45" cy="98.5" rx="5.5" ry="2.8" fill="#231E1B" ' + INKF + '/></g>' +
      '<g class="rig-walk-body">' +
        /* Kiện hành lý vuông nâu rêu #686135 buộc dây thừng cõng sau lưng bên phải */
        '<g transform="translate(81,58) rotate(8)"><g class="rig-sway" style="--ox:15%;--oy:55%;animation-duration:1s">' +
          '<rect x="-14" y="-18" width="32" height="36" rx="5" fill="url(#' + p + '-bale)" ' + INK + '/>' +
          '<path d="M-14,-6 H18 M-14,6 H18 M-3,-18 V18 M8,-18 V18" stroke="#261F1B" stroke-width="1.5"/>' +
          '<circle cx="14" cy="14" r="7" fill="#B89B58" ' + INK2 + '/>' +
        '</g></g>' +
        /* Áo dài xám sáng #ACAE99 + áo gi-lê xanh chàm xám #54657D */
        '<path d="M41,49 C42,44 64,44 67,50 L69,80 C59,83 47,83 39,79 Z" fill="url(#' + p + '-robe)" ' + INK + '/>' +
        '<path d="M43,48 L52,58 L64,48 L67,70 L41,70 Z" fill="url(#' + p + '-vest)" ' + INK2 + '/>' +
        bigPrayerBeads(53, 49) +
        weaselHead(p, 52, 33, -2.3) +
        /* Tay vác bảo trượng lưỡi liềm sang trái */
        '<g class="rig-arm-a" style="transform-origin:48% 58%">' +
          '<g transform="translate(50,58) rotate(-14)">' +
            '<path d="M-44,0 L40,0" stroke="#261F1B" stroke-width="4.2" stroke-linecap="round"/>' +
            '<path d="M-44,0 L40,0" stroke="#7A5B3E" stroke-width="2.2" stroke-linecap="round"/>' +
            '<path d="M-49,-9 C-41,-3 -41,3 -49,9 C-39,8 -38,-8 -49,-9 Z" fill="#8E9696" ' + INK2 + '/>' +
          '</g>' +
          '<path d="M49,59 C43,61 39,59 39,55 L45,54 Z" fill="url(#' + p + '-robe)" ' + INK2 + '/>' +
          '<circle cx="41" cy="56" r="3.2" fill="#C4B051" ' + INKF + '/>' +
        '</g>' +
      '</g>'
    );
  }

  /* =========================================================================
     5. 4 CHƯ VỊ TIÊN PHẬT CỐ VẤN NGỰ MÂY VÀNG (Giữ tạo hình hiện có)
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
          '<path d="M48,46 Q51,48.5 54,46" fill="none" stroke="#261F1B" stroke-width="1.8" stroke-linecap="round"/>' +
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
        '<circle cx="48" cy="82" r="6" fill="#261F1B"/><path d="M48,76 A6,6 0 0 1 48,88 A3,3 0 0 1 48,82 A3,3 0 0 0 48,76 Z" fill="#FFFFFF"/>' +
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
     6. CHUYÊN GIA CHÍNH SÁCH (Slide 12 — gõ laptop liên tục)
     ========================================================================= */
  function buildChuyenGia() {
    return svg(170, 124,
      '<ellipse cx="86" cy="118" rx="68" ry="6" fill="#2A441A" opacity=".28"/>' +
      '<rect x="34" y="42" width="28" height="44" rx="10" fill="#37474F" ' + INK + '/>' +
      '<g class="rig-idle-body">' +
        '<path d="M44,58 C44,53 74,53 74,58 L78,86 H40 Z" fill="#FFFFFF" ' + INK + '/>' +
        '<path d="M47,58 L59,70 L71,58 L74,86 H44 Z" fill="#2E4B3E" ' + INK2 + '/>' +
        '<g class="rig-head">' +
          '<path d="M39,28 C37,10 78,8 80,26 C81,34 77,38 74,36 C68,24 46,24 39,28 Z" fill="#2B1C16" ' + INK + '/>' +
          mochiHead(59, 36, '#FFE2C6', '#F4C29B', 0.92, 0.88) +
          '<path d="M41,25 C46,16 74,16 77,28 C68,22 50,22 41,25 Z" fill="#2B1C16" ' + INK2 + '/>' +
          cuteEyes(53, 66, 36, -1.1, false) +
          '<circle cx="53" cy="36" r="6" fill="none" stroke="#261F1B" stroke-width="2"/>' +
          '<circle cx="66" cy="36" r="6" fill="none" stroke="#261F1B" stroke-width="2"/>' +
          '<line x1="59" y1="36" x2="60" y2="36" stroke="#261F1B" stroke-width="2"/>' +
          '<path d="M56,44 Q60,47 64,44" fill="none" stroke="#261F1B" stroke-width="1.9" stroke-linecap="round"/>' +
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

  /* =========================================================================
     7. TỨ ĐẠI YÊU QUÁI TRẤN ẢI (Slide 13 · Bản đồ kiếp nạn triển khai)
        Đồng bộ phong cách hoạt hình 2D gouache "Tiểu Yêu Quái Núi Lãng Lãng"
        với viền mực nâu ấm #261F1B và rig chuyển động (thở, chớp mắt, vung phép).
     ========================================================================= */

  /* 7a. NHỆN TINH · ĐỘNG BÀN TƠ (Ải 1: Excel + VBA — tơ bảng tính cục bộ chằng chịt) */
  function buildYeuNhen(p) {
    return svg(96, 92,
      '<defs>' +
        '<linearGradient id="' + p + '-robe" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#8D4B9E"/><stop offset="55%" stop-color="#6B327D"/><stop offset="100%" stop-color="#4B2159"/></linearGradient>' +
        '<linearGradient id="' + p + '-sash" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#D94B6A"/><stop offset="100%" stop-color="#9E2A45"/></linearGradient>' +
      '</defs>' +
      '<ellipse class="rig-shadow" cx="46" cy="87" rx="28" ry="4.2" fill="#5C4422" opacity=".26"/>' +
      /* Mạng nhện bạc căng phía sau */
      '<g stroke="#8E795E" stroke-opacity=".55" stroke-width="1" fill="none">' +
        '<line x1="12" y1="22" x2="80" y2="66"/><line x1="80" y1="22" x2="12" y2="66"/>' +
        '<line x1="46" y1="10" x2="46" y2="74"/><line x1="10" y1="44" x2="82" y2="44"/>' +
        '<polygon points="46,24 62,33 62,55 46,64 30,55 30,33" stroke="#FFFDF6" stroke-opacity=".75"/>' +
        '<polygon points="46,15 70,29 70,59 46,72 22,59 22,29"/>' +
      '</g>' +
      /* 6 chân nhện tím sẫm xòe cân xứng 2 bên lưng */
      '<g class="rig-idle-body">' +
        '<g fill="none" stroke="#261F1B" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round">' +
          '<path d="M31,52 L17,37 L10,48"/><path d="M29,59 L13,52 L8,64"/><path d="M31,66 L17,67 L13,78"/>' +
          '<path d="M61,52 L75,37 L82,48"/><path d="M63,59 L79,52 L84,64"/><path d="M61,66 L75,67 L79,78"/>' +
        '</g>' +
        '<g fill="none" stroke="#533261" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">' +
          '<path d="M31,52 L17,37 L10,48"/><path d="M29,59 L13,52 L8,64"/><path d="M31,66 L17,67 L13,78"/>' +
          '<path d="M61,52 L75,37 L82,48"/><path d="M63,59 L79,52 L84,64"/><path d="M61,66 L75,67 L79,78"/>' +
        '</g>' +
        /* Áo cổ trang tím mận + dải lụa đỏ thẫm viền kim tuyến */
        '<path d="M32,54 C28,66 25,77 25,84 C36,87 56,87 67,84 C67,77 64,66 60,54 Z" fill="url(#' + p + '-robe)" ' + INK + '/>' +
        '<path d="M37,54 L46,66 L55,54" fill="#F2D7EE" ' + INK2 + '/>' +
        '<path d="M33,66 Q46,70 59,66 L61,72 Q46,76 31,72 Z" fill="url(#' + p + '-sash)" ' + INK2 + '/>' +
        '<path d="M46,69 L42,84 M46,69 L50,84" stroke="#E8BE57" stroke-width="1.8" stroke-linecap="round"/>' +
        /* Tay trái chống hông */
        '<path d="M32,58 Q25,65 29,72" fill="none" stroke="#6B327D" stroke-width="5.5" stroke-linecap="round"/>' +
        '<circle cx="29" cy="72" r="3.6" fill="#F5E8F7" ' + INK2 + '/>' +
        /* Tay phải giăng tơ giữ thẻ bảng tính Excel cục bộ */
        '<g class="rig-idle-arm">' +
          '<path d="M59,57 Q69,56 75,49" fill="none" stroke="#261F1B" stroke-width="6.4" stroke-linecap="round"/>' +
          '<path d="M59,57 Q69,56 75,49" fill="none" stroke="#7B3F8C" stroke-width="3.6" stroke-linecap="round"/>' +
          '<circle cx="76" cy="48" r="3.8" fill="#F5E8F7" ' + INK2 + '/>' +
          '<line x1="76" y1="51" x2="82" y2="66" stroke="#FFFDF6" stroke-width="1.2" stroke-dasharray="2 1.5"/>' +
          '<g transform="translate(73,63) rotate(-10)">' +
            '<rect x="0" y="0" width="15" height="14" rx="2" fill="#1F6E43" ' + INKF + '/>' +
            '<path d="M4,4 L11,10 M11,4 L4,10" stroke="#FFFDF6" stroke-width="1.6" stroke-linecap="round"/>' +
          '</g>' +
        '</g>' +
        /* Đầu Nhện Tinh: búi tóc đôi cài trâm vàng, 4 mắt phụ đỏ trên trán, 2 mắt hổ phách tinh quái & 2 nanh nhỏ */
        '<g class="rig-head">' +
          '<circle cx="31" cy="24" r="9.5" fill="#2A1B2E" ' + INK + '/>' +
          '<circle cx="61" cy="24" r="9.5" fill="#2A1B2E" ' + INK + '/>' +
          '<path d="M22,20 L34,27 M70,20 L58,27" stroke="#E8BE57" stroke-width="2" stroke-linecap="round"/>' +
          '<circle cx="22" cy="20" r="2.2" fill="#E53935" ' + INKF + '/>' +
          '<circle cx="70" cy="20" r="2.2" fill="#E53935" ' + INKF + '/>' +
          '<path d="M29,34 C29,21 63,21 63,34 C65,44 60,54 46,55 C32,54 27,44 29,34 Z" fill="#F5E8F7" ' + INK + '/>' +
          '<path d="M29,32 C35,23 57,23 63,32 C56,28 50,30 46,26 C42,30 36,28 29,32 Z" fill="#2A1B2E"/>' +
          /* 4 mắt nhện đỏ tí hon trên trán */
          '<circle cx="39" cy="31.5" r="1.5" fill="#E53935"/><circle cx="43.5" cy="30" r="1.7" fill="#E53935"/>' +
          '<circle cx="48.5" cy="30" r="1.7" fill="#E53935"/><circle cx="53" cy="31.5" r="1.5" fill="#E53935"/>' +
          /* Đôi mắt hổ phách tinh ranh */
          '<ellipse cx="33.5" cy="44" rx="3.4" ry="1.8" fill="#E88BA8" opacity=".46"/>' +
          '<ellipse cx="58.5" cy="44" rx="3.4" ry="1.8" fill="#E88BA8" opacity=".46"/>' +
          '<g class="rig-blink" style="animation-delay:-.7s">' +
            '<ellipse cx="39" cy="39.5" rx="3.8" ry="4.1" fill="#F5C442" ' + INKF + '/>' +
            '<ellipse cx="39.4" cy="39.6" rx="1.4" ry="2.4" fill="#261F1B"/>' +
            '<circle cx="38.2" cy="38.2" r="1" fill="#FFFDF7"/>' +
            '<ellipse cx="53" cy="39.5" rx="3.8" ry="4.1" fill="#F5C442" ' + INKF + '/>' +
            '<ellipse cx="52.6" cy="39.6" rx="1.4" ry="2.4" fill="#261F1B"/>' +
            '<circle cx="51.8" cy="38.2" r="1" fill="#FFFDF7"/>' +
          '</g>' +
          '<path d="M35,34.5 L42,36 M57,34.5 L50,36" stroke="#261F1B" stroke-width="1.6" stroke-linecap="round"/>' +
          '<path d="M41,47 Q46,50.5 51,47" fill="none" stroke="#261F1B" stroke-width="1.6" stroke-linecap="round"/>' +
          '<path d="M42.5,48 L43.4,50.8 L44.6,48.3 Z M49.5,48 L48.6,50.8 L47.4,48.3 Z" fill="#FFFDF7"/>' +
        '</g>' +
      '</g>'
    );
  }

  /* 7b. BẠCH CỐT TINH · BẠCH CỐT LĨNH (Ải 2: Web lõi & tra cứu — dẹp ảo ảnh bản ghi trùng/lệch) */
  function buildYeuBachCot(p) {
    return svg(92, 94,
      '<defs>' +
        '<linearGradient id="' + p + '-cloak" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#537A7C"/><stop offset="100%" stop-color="#2E4B4E"/></linearGradient>' +
        '<linearGradient id="' + p + '-robe" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FAF7EE"/><stop offset="100%" stop-color="#DCD6C6"/></linearGradient>' +
      '</defs>' +
      '<ellipse class="rig-shadow" cx="44" cy="89" rx="24" ry="3.8" fill="#5C4422" opacity=".25"/>' +
      /* Mây sương bảng lảng sau lưng */
      '<g class="rig-cloud">' +
        '<path d="M10,74 Q22,64 38,72 Q54,62 72,72 Q78,80 66,84 H18 Q8,81 10,74 Z" fill="#C4DBD8" opacity=".55"/>' +
      '</g>' +
      '<g class="rig-idle-body">' +
        /* Áo choàng khói ngọc + áo lụa trắng ngà + đai đỏ son */
        '<path d="M25,52 C19,65 16,78 16,86 C34,89 54,89 70,86 C70,76 66,64 60,52 Z" fill="url(#' + p + '-cloak)" ' + INK + '/>' +
        '<path d="M32,53 L26,85 C37,88 51,88 60,85 L55,53 Z" fill="url(#' + p + '-robe)" ' + INK2 + '/>' +
        '<path d="M35,54 L44,66 L53,54" fill="#3D5E61" ' + INKF + '/>' +
        '<path d="M31,66 Q44,70 57,66 L58,72 Q44,75 30,72 Z" fill="#9E2E3E" ' + INK2 + '/>' +
        '<circle cx="44" cy="69.5" r="3.4" fill="#F2EBD9" ' + INKF + '/>' +
        /* Tay phải cầm quyền trượng xương trắng */
        '<g class="rig-idle-arm">' +
          '<path d="M56,58 Q66,60 72,53" fill="none" stroke="#261F1B" stroke-width="6" stroke-linecap="round"/>' +
          '<path d="M56,58 Q66,60 72,53" fill="none" stroke="#EFECE4" stroke-width="3.4" stroke-linecap="round"/>' +
          '<path d="M74,26 L70,84" fill="none" stroke="#261F1B" stroke-width="5" stroke-linecap="round"/>' +
          '<path d="M74,26 L70,84" fill="none" stroke="#EFE7D2" stroke-width="2.6" stroke-linecap="round"/>' +
          '<circle cx="74.5" cy="23" r="5.2" fill="#F5EFE0" ' + INK2 + '/>' +
          '<circle cx="72.8" cy="22.5" r="1.2" fill="#261F1B"/><circle cx="76.2" cy="22.5" r="1.2" fill="#261F1B"/>' +
          '<circle cx="72" cy="53" r="3.5" fill="#FAF8F2" ' + INK2 + '/>' +
        '</g>' +
        /* Cuộn thư ảo ảnh chồng đôi lơ lửng bên trái (biểu tượng "thật giả lẫn lộn") */
        '<g class="rig-orb" style="animation-delay:-.8s">' +
          '<rect x="9" y="34" width="14" height="18" rx="2" fill="#E8F3F1" stroke="#436668" stroke-width="1.2" opacity=".68" transform="rotate(-10 16 43)"/>' +
          '<rect x="13" y="37" width="14" height="18" rx="2" fill="#FFFDF5" ' + INKF + ' transform="rotate(6 20 46)"/>' +
          '<path d="M16,42 H24 M16,46 H22 M16,50 H24" stroke="#9E2E3E" stroke-width="1.2" stroke-linecap="round"/>' +
        '</g>' +
        /* Đầu Bạch Cốt Tinh: khuôn mặt sứ trắng cổ phong, vương miện xương ngà, mắt xanh ngọc sắc sảo */
        '<g class="rig-head">' +
          '<path d="M27,32 C25,18 63,18 61,32 L63,50 C56,47 32,47 25,50 Z" fill="#231F20" ' + INK + '/>' +
          /* Vương miện xương ngà nhỏ tạo hình hoạt hình duyên dáng */
          '<path d="M33,22 L37,10 L44,16 L51,10 L55,22 Z" fill="#EFE7D2" ' + INK2 + '/>' +
          '<circle cx="44" cy="17.5" r="2.2" fill="#52B782" ' + INKF + '/>' +
          '<path d="M30,33 C30,22 58,22 58,33 C59,43 54,53 44,54 C34,53 29,43 30,33 Z" fill="#FAF8F2" ' + INK + '/>' +
          '<path d="M30,31 C36,24 52,24 58,31 C52,28 47,29 44,26 C41,29 36,28 30,31 Z" fill="#231F20"/>' +
          '<g class="rig-blink" style="animation-delay:-1.4s">' +
            '<ellipse cx="38.5" cy="39" rx="3.4" ry="3.2" fill="#7FD6C2" ' + INKF + '/>' +
            '<circle cx="38.7" cy="39" r="1.4" fill="#1C2927"/>' +
            '<ellipse cx="49.5" cy="39" rx="3.4" ry="3.2" fill="#7FD6C2" ' + INKF + '/>' +
            '<circle cx="49.3" cy="39" r="1.4" fill="#1C2927"/>' +
          '</g>' +
          '<path d="M34,34 Q38.5,32 42,35 M54,34 Q49.5,32 46,35" fill="none" stroke="#261F1B" stroke-width="1.5" stroke-linecap="round"/>' +
          '<path d="M40.5,46.5 Q44,49.2 47.5,46.5" fill="none" stroke="#9E2E3E" stroke-width="1.8" stroke-linecap="round"/>' +
        '</g>' +
      '</g>'
    );
  }

  /* 7c. NGƯU MA VƯƠNG · HỎA DIỆM SƠN (Ải 3: Quản trị & 5C — lửa thử vàng, quạt Ba Tiêu) */
  function buildYeuNguu(p) {
    return svg(104, 98,
      '<defs>' +
        '<linearGradient id="' + p + '-armor" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#4A4E57"/><stop offset="100%" stop-color="#292C33"/></linearGradient>' +
        '<linearGradient id="' + p + '-cape" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#D9452B"/><stop offset="100%" stop-color="#9A2616"/></linearGradient>' +
        '<linearGradient id="' + p + '-horn" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FAF0D4"/><stop offset="100%" stop-color="#C89B49"/></linearGradient>' +
      '</defs>' +
      '<ellipse class="rig-shadow" cx="48" cy="93" rx="28" ry="4.2" fill="#5C4422" opacity=".28"/>' +
      '<g class="rig-idle-body">' +
        /* Áo choàng đỏ lửa bay sau lưng */
        '<path d="M22,52 L11,86 Q48,92 80,86 L72,52 Z" fill="url(#' + p + '-cape)" ' + INK + '/>' +
        /* Đôi chân giáp vững chãi */
        '<rect x="33" y="79" width="11" height="12" rx="4" fill="#3B2B22" ' + INK2 + '/>' +
        '<rect x="52" y="79" width="11" height="12" rx="4" fill="#3B2B22" ' + INK2 + '/>' +
        /* Thân giáp sắt đồng vạm vỡ + thắt lưng da hổ */
        '<path d="M24,52 C24,44 72,44 72,52 L70,82 C58,86 38,86 26,82 Z" fill="url(#' + p + '-armor)" ' + INK + '/>' +
        '<path d="M26,70 H70 L68,78 H28 Z" fill="#E09F3E" ' + INK2 + '/>' +
        '<path d="M35,70 L37,78 M46,70 L48,78 M58,70 L60,78" stroke="#3B2818" stroke-width="2"/>' +
        '<circle cx="48" cy="60" r="6.8" fill="#E8BE57" ' + INK2 + '/>' +
        '<circle cx="48" cy="60" r="3" fill="#C63D28"/>' +
        /* Cầu vai giáp nạm đinh vàng */
        '<path d="M18,55 C19,45 31,45 32,55 Z" fill="#C63D28" ' + INK2 + '/>' +
        '<path d="M64,55 C65,45 77,45 78,55 Z" fill="#C63D28" ' + INK2 + '/>' +
        /* Tay trái chống nạnh */
        '<path d="M24,57 Q15,66 24,74" fill="none" stroke="#261F1B" stroke-width="8" stroke-linecap="round"/>' +
        '<path d="M24,57 Q15,66 24,74" fill="none" stroke="#5A3E30" stroke-width="4.8" stroke-linecap="round"/>' +
        /* Tay phải vung Quạt Ba Tiêu xanh ngọc viền lửa Tam Muội */
        '<g class="rig-idle-arm">' +
          '<path d="M71,58 Q81,56 85,46" fill="none" stroke="#261F1B" stroke-width="7.8" stroke-linecap="round"/>' +
          '<path d="M71,58 Q81,56 85,46" fill="none" stroke="#5A3E30" stroke-width="4.6" stroke-linecap="round"/>' +
          '<g transform="translate(86,44) rotate(14)">' +
            '<line x1="0" y1="10" x2="0" y2="-4" stroke="#7A5230" stroke-width="3.2" stroke-linecap="round"/>' +
            '<path d="M0,-2 C-12,-8 -14,-24 0,-30 C14,-24 12,-8 0,-2 Z" fill="#2E8B57" ' + INK2 + '/>' +
            '<path d="M0,-3 V-28 M0,-10 L-7,-14 M0,-16 L-8,-20 M0,-10 L7,-14 M0,-16 L8,-20" stroke="#A8E6B8" stroke-width="1.2" stroke-linecap="round"/>' +
            '<path d="M-9,-24 Q-13,-31 -6,-33 Q-3,-38 2,-33 Q9,-35 8,-25" fill="none" stroke="#FF7A2F" stroke-width="1.8" stroke-linecap="round"/>' +
          '</g>' +
        '</g>' +
        /* Đầu Ngưu Ma Vương: cặp sừng trâu cong vút, mắt rực, mõm rộng đeo khuyên mũi vàng rực */
        '<g class="rig-head">' +
          '<path d="M27,26 C14,22 10,11 18,4 C17,12 22,17 32,19 Z" fill="url(#' + p + '-horn)" ' + INK + '/>' +
          '<path d="M69,26 C82,22 86,11 78,4 C79,12 74,17 64,19 Z" fill="url(#' + p + '-horn)" ' + INK + '/>' +
          '<g class="rig-ear-l"><ellipse cx="25" cy="31" rx="6" ry="3.5" transform="rotate(-18 25 31)" fill="#4E3629" ' + INK2 + '/></g>' +
          '<g class="rig-ear-r"><ellipse cx="71" cy="31" rx="6" ry="3.5" transform="rotate(18 71 31)" fill="#4E3629" ' + INK2 + '/></g>' +
          '<path d="M27,27 C27,15 69,15 69,27 C71,40 65,50 48,51 C31,50 25,40 27,27 Z" fill="#4E3629" ' + INK + '/>' +
          '<path d="M40,17 L48,11 L56,17 Z" fill="#E8BE57" ' + INK2 + '/>' +
          /* Đôi mắt oai vệ kiểu Lãng Lãng */
          '<g class="rig-blink" style="animation-delay:-.4s">' +
            '<circle cx="38" cy="31" r="4.2" fill="#FFF4C2" ' + INKF + '/>' +
            '<circle cx="38.5" cy="31.2" r="1.8" fill="#1E1612"/>' +
            '<circle cx="58" cy="31" r="4.2" fill="#FFF4C2" ' + INKF + '/>' +
            '<circle cx="57.5" cy="31.2" r="1.8" fill="#1E1612"/>' +
          '</g>' +
          '<path d="M32,25 L43,27.5 M64,25 L53,27.5" stroke="#261F1B" stroke-width="2.6" stroke-linecap="round"/>' +
          /* Mõm trâu rộng + khuyên mũi vàng rực */
          '<ellipse cx="48" cy="42.5" rx="14.5" ry="8.5" fill="#7D5844" ' + INK2 + '/>' +
          '<ellipse cx="42.5" cy="40.5" rx="2.2" ry="1.6" fill="#2A1912"/>' +
          '<ellipse cx="53.5" cy="40.5" rx="2.2" ry="1.6" fill="#2A1912"/>' +
          '<circle cx="48" cy="46.5" r="4.8" fill="none" stroke="#261F1B" stroke-width="3.6"/>' +
          '<circle cx="48" cy="46.5" r="4.8" fill="none" stroke="#FFD24C" stroke-width="2"/>' +
        '</g>' +
      '</g>'
    );
  }

  /* 7d. THANH NGƯU TINH · ĐỘC GIÁC TỶ · KIM ĐÂU SƠN (Ải 4: Phase 3 NAMTD.JR — Vòng Kim Cang) */
  function buildYeuThanhNguu(p) {
    return svg(104, 98,
      '<defs>' +
        '<linearGradient id="' + p + '-hide" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#5B859C"/><stop offset="100%" stop-color="#385A6D"/></linearGradient>' +
        '<linearGradient id="' + p + '-armor" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#2D4F61"/><stop offset="100%" stop-color="#19303D"/></linearGradient>' +
        '<linearGradient id="' + p + '-horn" x1="0" y1="1" x2="0" y2="0"><stop offset="0%" stop-color="#C98E2B"/><stop offset="55%" stop-color="#F6DC8C"/><stop offset="100%" stop-color="#FFFBE0"/></linearGradient>' +
      '</defs>' +
      '<ellipse class="rig-shadow" cx="46" cy="93" rx="28" ry="4.2" fill="#5C4422" opacity=".28"/>' +
      '<g class="rig-idle-body">' +
        /* Áo choàng tím hoàng gia viền vàng */
        '<path d="M21,53 L10,86 Q46,92 78,86 L70,53 Z" fill="#5B3973" ' + INK + '/>' +
        '<path d="M14,83 Q46,89 74,83" fill="none" stroke="#E8BE57" stroke-width="2"/>' +
        /* Chân giáp */
        '<rect x="31" y="79" width="11" height="12" rx="4" fill="#233C4A" ' + INK2 + '/>' +
        '<rect x="50" y="79" width="11" height="12" rx="4" fill="#233C4A" ' + INK2 + '/>' +
        /* Thân giáp thanh đồng + gương hộ tâm vàng */
        '<path d="M23,52 C23,44 69,44 69,52 L67,82 C55,86 37,86 25,82 Z" fill="url(#' + p + '-armor)" ' + INK + '/>' +
        '<path d="M25,70 H67 L65,77 H27 Z" fill="#C65C34" ' + INK2 + '/>' +
        '<circle cx="46" cy="60" r="7.5" fill="#F2C14E" ' + INK2 + '/>' +
        '<circle cx="46" cy="60" r="3.8" fill="#FFF3B0"/>' +
        /* Cầu vai giáp vàng */
        '<path d="M17,55 C18,45 30,45 31,55 Z" fill="#D49B35" ' + INK2 + '/>' +
        '<path d="M61,55 C62,45 74,45 75,55 Z" fill="#D49B35" ' + INK2 + '/>' +
        /* Tay trái cầm giáo nhẹ / nắm đấm */
        '<path d="M23,58 Q15,67 23,74" fill="none" stroke="#261F1B" stroke-width="7.8" stroke-linecap="round"/>' +
        '<path d="M23,58 Q15,67 23,74" fill="none" stroke="#4D7489" stroke-width="4.6" stroke-linecap="round"/>' +
        /* Tay phải giơ cao Vòng Kim Cang (金刚琢) phát sáng chói lọi */
        '<path d="M68,58 Q77,55 81,46" fill="none" stroke="#261F1B" stroke-width="7.8" stroke-linecap="round"/>' +
        '<path d="M68,58 Q77,55 81,46" fill="none" stroke="#4D7489" stroke-width="4.6" stroke-linecap="round"/>' +
        '<g class="rig-orb">' +
          '<circle cx="84" cy="34" r="15.5" fill="#FFE680" opacity=".44"/>' +
          '<circle cx="84" cy="34" r="10.2" fill="none" stroke="#261F1B" stroke-width="6.8"/>' +
          '<circle cx="84" cy="34" r="10.2" fill="none" stroke="#FFD54F" stroke-width="4.2"/>' +
          '<circle cx="84" cy="34" r="10.2" fill="none" stroke="#FFFCE0" stroke-width="1.3" stroke-dasharray="9 24"/>' +
        '</g>' +
        /* Đầu Thanh Ngưu Tinh: da xanh thép, 1 sừng Độc Giác vàng ngà vươn giữa trán, 2 nanh trắng */
        '<g class="rig-head">' +
          '<g class="rig-ear-l"><path d="M26,28 L17,22 L23,34 Z" fill="#466D82" ' + INK2 + '/></g>' +
          '<g class="rig-ear-r"><path d="M66,28 L75,22 L69,34 Z" fill="#466D82" ' + INK2 + '/></g>' +
          '<path d="M25,28 C25,16 67,16 67,28 C69,41 63,51 46,52 C29,51 23,41 25,28 Z" fill="url(#' + p + '-hide)" ' + INK + '/>' +
          /* Độc Giác (sừng giữa trán uy mãnh) */
          '<path d="M40,22 C41,11 45,3 49,2 C51,8 52,15 52,22 C48,24 44,24 40,22 Z" fill="url(#' + p + '-horn)" ' + INK + '/>' +
          '<path d="M43,17 Q46,16 49,17 M44,12 Q47,11 49,12" fill="none" stroke="#9C6A1A" stroke-width="1" stroke-linecap="round"/>' +
          /* Mắt vàng sắc bén */
          '<g class="rig-blink" style="animation-delay:-1.1s">' +
            '<circle cx="36.5" cy="32.5" r="4" fill="#FFE066" ' + INKF + '/>' +
            '<circle cx="37" cy="32.5" r="1.6" fill="#182329"/>' +
            '<circle cx="55.5" cy="32.5" r="4" fill="#FFE066" ' + INKF + '/>' +
            '<circle cx="55" cy="32.5" r="1.6" fill="#182329"/>' +
          '</g>' +
          '<path d="M31,27 L41,29 M61,27 L51,29" stroke="#261F1B" stroke-width="2.4" stroke-linecap="round"/>' +
          /* Mõm xanh nhạt + 2 nanh ngà cong lên */
          '<ellipse cx="46" cy="43.5" rx="13.5" ry="7.8" fill="#6E97AD" ' + INK2 + '/>' +
          '<path d="M34,44 C30,42 29,37 32,34 C33,38 35,40 38,42 Z" fill="#FFFDF5" ' + INKF + '/>' +
          '<path d="M58,44 C62,42 63,37 60,34 C59,38 57,40 54,42 Z" fill="#FFFDF5" ' + INKF + '/>' +
          '<ellipse cx="41.5" cy="41.5" rx="1.9" ry="1.4" fill="#1C313D"/>' +
          '<ellipse cx="50.5" cy="41.5" rx="1.9" ry="1.4" fill="#1C313D"/>' +
          '<path d="M39,47 Q46,45 53,47" fill="none" stroke="#261F1B" stroke-width="1.6" stroke-linecap="round"/>' +
        '</g>' +
      '</g>'
    );
  }

  /* =========================================================================
     10. LÃO RÙA SÔNG THÔNG THIÊN (Bạch Quy · đứng trên bờ cười to "Hô hố!!")
         Mai rùa xanh rêu cổ kính viền vàng ngà, bụng kem phệ rung lắc,
         tay ôm bụng tay chỉ xuống sông, lông mày bạc + râu bạc dài,
         mắt cười tít văng giọt nước mắt vui, miệng há to cười sảng khoái.
     ========================================================================= */
  function buildLaoRuaCuoi(p) {
    return svg(98, 92,
      '<defs>' +
        '<linearGradient id="' + p + '-shell" x1="0" y1="0" x2="1" y2="1">' +
          '<stop offset="0%" stop-color="#7AA67E"/>' +
          '<stop offset="52%" stop-color="#4F7B58"/>' +
          '<stop offset="100%" stop-color="#31543A"/>' +
        '</linearGradient>' +
        '<linearGradient id="' + p + '-belly" x1="0" y1="0" x2="0" y2="1">' +
          '<stop offset="0%" stop-color="#FAF0C8"/>' +
          '<stop offset="60%" stop-color="#EEDB9B"/>' +
          '<stop offset="100%" stop-color="#D4B870"/>' +
        '</linearGradient>' +
        '<linearGradient id="' + p + '-skin" x1="0" y1="0" x2="1" y2="1">' +
          '<stop offset="0%" stop-color="#9AC492"/>' +
          '<stop offset="60%" stop-color="#76A372"/>' +
          '<stop offset="100%" stop-color="#588257"/>' +
        '</linearGradient>' +
      '</defs>' +
      '<ellipse class="rig-shadow" cx="48" cy="87" rx="23" ry="3.8" fill="#2A441A" opacity=".32"/>' +
      '<g class="rig-idle-body">' +
        /* Đuôi rùa nhỏ phía sau bên trái */
        '<path d="M22,71 C14,72 11,68 13,64 C17,65 21,66 25,67 Z" fill="#6F9A6C" ' + INK2 + '/>' +
        /* Mai rùa lớn cong vòm phía sau lưng + chỏm rêu xanh cổ thụ */
        '<path d="M21,74 C11,61 14,38 30,30 C44,24 58,31 59,46 C60,60 51,74 37,77 C29,78 24,76 21,74 Z" fill="url(#' + p + '-shell)" ' + INK + '/>' +
        /* Họa tiết vân lục giác trên mai rùa */
        '<path d="M27,42 L38,37 L47,44 L45,56 L34,60 L25,53 Z" fill="none" stroke="#28432E" stroke-width="1.45" stroke-linejoin="round" opacity=".82"/>' +
        '<path d="M38,37 L41,28 M47,44 L56,42 M45,56 L53,61 M34,60 L32,71 M25,53 L17,56 M27,42 L20,38" fill="none" stroke="#28432E" stroke-width="1.35" stroke-linecap="round" opacity=".78"/>' +
        /* Chỏm cỏ rêu nhỏ mọc trên đỉnh mai lão quy trăm tuổi */
        '<path d="M26,31 C24,25 27,22 29,27 C31,22 35,24 33,29" fill="none" stroke="#6E9E3F" stroke-width="2" stroke-linecap="round"/>' +
        /* Viền vành mai vàng ngà chạy dọc rìa bụng */
        '<path d="M23,75 C36,78 51,75 59,66 C61,56 60,44 55,37 C51,37 49,40 50,48 C50,60 41,70 25,70 Z" fill="#E8D89E" ' + INK2 + '/>' +
        /* Đôi chân rùa ngắn chắc đứng xoạc cười trên bờ cỏ */
        '<path d="M35,74 C33,80 34,85 40,86 C45,86 47,83 46,75 Z" fill="url(#' + p + '-skin)" ' + INK + '/>' +
        '<path d="M51,75 C51,81 53,86 60,86 C65,86 67,82 64,75 Z" fill="url(#' + p + '-skin)" ' + INK + '/>' +
        '<path d="M37,85 L37,83 M41,85 L41,83 M56,85 L56,83 M61,85 L61,83" stroke="#261F1B" stroke-width="1.15" stroke-linecap="round"/>' +
        /* Bụng yếm rùa tròn phệ màu kem vàng hướng về phía sông */
        '<path d="M39,43 C52,38 69,44 71,59 C72,72 62,79 48,79 C36,79 31,71 33,59 C34,51 36,46 39,43 Z" fill="url(#' + p + '-belly)" ' + INK + '/>' +
        '<path d="M40,54 Q55,58 68,54 M38,65 Q54,70 68,65 M52,44 L51,77" fill="none" stroke="#BA9E5B" stroke-width="1.25" stroke-linecap="round" opacity=".75"/>' +
        /* Tay phải giơ sang phải chỉ xuống sông trêu 4 thầy trò */
        '<g class="rig-idle-arm">' +
          '<path d="M67,52 C75,51 82,54 87,58 C89,60 86,64 82,62 C77,60 72,59 66,59 Z" fill="url(#' + p + '-skin)" ' + INK2 + '/>' +
          '<path d="M85,57 L90,59" stroke="#261F1B" stroke-width="1.6" stroke-linecap="round"/>' +
        '</g>' +
        /* Tay trái ôm / vỗ bụng phệ nhẹ nhàng */
        '<g class="rig-idle-arm" style="animation-delay:-.7s">' +
          '<path d="M37,54 C31,60 35,69 47,68 C52,68 54,64 51,61 C46,60 42,58 41,53 Z" fill="url(#' + p + '-skin)" ' + INK2 + '/>' +
        '</g>' +
        /* Cổ & đầu Lão Rùa ngửa ra cười to hô hố */
        '<g class="rig-head">' +
          /* Cổ rùa hơi ngửa ra sau */
          '<path d="M46,45 C47,38 48,33 50,30 L61,32 C61,36 60,41 58,46 Z" fill="url(#' + p + '-skin)" ' + INK2 + '/>' +
          /* Đầu tròn phúc hậu pha chút hóm hỉnh */
          '<path d="M42,24 C41,12 52,7 64,9 C75,11 79,20 75,29 C71,36 58,38 48,35 C43,33 42,29 42,24 Z" fill="url(#' + p + '-skin)" ' + INK + '/>' +
          /* Cặp lông mày bạc rậm cong vút hào sảng */
          '<path d="M44,16 C47,10 53,10 56,14 C53,13 48,14 45,18 Z" fill="#FFFDF5" ' + INKF + '/>' +
          '<path d="M61,13 C65,9 71,10 74,15 C70,13 65,13 61,15 Z" fill="#FFFDF5" ' + INKF + '/>' +
          /* Đôi mắt cười tít hình vòng cung ^ ^ + má ửng hồng + giọt nước mắt cười */
          '<ellipse cx="48" cy="24" rx="4" ry="2.2" fill="#E88B84" opacity=".52"/>' +
          '<ellipse cx="71" cy="24" rx="3.8" ry="2.2" fill="#E88B84" opacity=".52"/>' +
          '<path d="M47,20 Q51,15 55,20" fill="none" stroke="#261F1B" stroke-width="2.2" stroke-linecap="round"/>' +
          '<path d="M62,19 Q66,14 70,19" fill="none" stroke="#261F1B" stroke-width="2.2" stroke-linecap="round"/>' +
          '<path d="M42,21 C39,20 38,23 41,24 Z" fill="#DDF9FF" stroke="#3E8A96" stroke-width=".9"/>' +
          '<path d="M75,19 C78,18 79,21 76,22 Z" fill="#DDF9FF" stroke="#3E8A96" stroke-width=".9"/>' +
          /* Miệng há to cười hô hố thấy lưỡi hồng */
          '<path d="M51,24 Q62,22 72,24 C71,34 54,35 51,24 Z" fill="#8F2D1E" ' + INK2 + '/>' +
          '<path d="M56,31 Q62,27 68,31 C65,34 59,34 56,31 Z" fill="#E68173"/>' +
          '<path d="M54,24.8 L69,24.8" stroke="#FFFDF5" stroke-width="1.6" stroke-linecap="round"/>' +
          /* Chòm râu bạc dài rung theo nhịp cười */
          '<path d="M51,33 C49,42 54,50 61,51 C66,50 71,43 69,33 C65,36 56,36 51,33 Z" fill="#FFFDF5" ' + INK2 + '/>' +
          '<path d="M56,36 C56,42 58,46 60,48 M63,36 C63,42 62,46 61,48" fill="none" stroke="#C9CEBE" stroke-width="1.15" stroke-linecap="round"/>' +
        '</g>' +
      '</g>'
    );
  }

  /* =========================================================================
     11. BỘ 4 THẦY TRÒ RƠI SÔNG THÔNG THIÊN VÙNG VẪY HOẢNG LOẠN (Slide 49)
         Giữ đúng tạo hình & bảng màu gốc Núi Lãng Lãng, đổi sang biểu cảm
         hoảng hốt (mắt trợn tròn ngươi nhỏ, mồ hôi túa ra, miệng há to kêu cứu)
         và hai tay vung vẩy kịch liệt giữa bọt nước tung tóe.
     ========================================================================= */
  function buildBoarPanic(p) {
    return svg(98, 94,
      boarDefs(p) +
      '<g class="rig-idle-body">' +
        /* Giọt bọt nước bắn hai bên khi vùng vẫy */
        '<g class="rig-splash">' +
          '<path d="M16,60 C11,55 13,50 18,54 M84,56 C90,51 92,56 87,60" fill="none" stroke="#E8FCFF" stroke-width="2" stroke-linecap="round"/>' +
          '<circle cx="10" cy="48" r="2.2" fill="#E8FCFF"/><circle cx="91" cy="48" r="2" fill="#E8FCFF"/>' +
        '</g>' +
        /* Hồ lô vàng sau lưng */
        '<g transform="translate(73,53) rotate(28)">' +
          '<path d="M0,-8 C3,-8 4,-4 2.5,-1 C5,1 6,5 4,8 C2,10 -2,10 -4,8 C-6,5 -5,1 -2.5,-1 C-4,-4 -3,-8 0,-8 Z" fill="url(#' + p + '-gourd)" ' + INK2 + '/>' +
          '<path d="M-2.5,-1 H2.5" stroke="#9C4835" stroke-width="1.5"/>' +
        '</g>' +
        /* Quần xanh phần thân dưới chìm dưới nước */
        '<path d="M40,63 H68 L71,86 H39 Z" fill="url(#' + p + '-pants)" ' + INK + '/>' +
        /* Tay trái (bên trái ảnh) vung cao cầm bồ cào khuấy nước điên cuồng */
        '<g class="rig-flail-l" style="transform-origin:40% 56%">' +
          '<g transform="translate(17,22) rotate(-28)">' +
            '<path d="M0,0 L4,58" fill="none" stroke="#261F1B" stroke-width="4.2" stroke-linecap="round"/>' +
            '<path d="M0,0 L4,58" fill="none" stroke="#7A5B3E" stroke-width="2.2" stroke-linecap="round"/>' +
            '<path d="M-8,2 L6,-1 M3,1 L2,6 M-1,2 L-2,6 M-5,2.5 L-6,6.5" fill="none" stroke="#261F1B" stroke-width="2.2" stroke-linecap="round"/>' +
            '<path d="M-8,2 L6,-1 M3,1 L2,5.5 M-1,2 L-2,5.5 M-5,2.5 L-6,6" fill="none" stroke="#7E8686" stroke-width="1.2" stroke-linecap="round"/>' +
          '</g>' +
          '<path d="M41,51 L22,34 C19,32 16,35 18,38 L39,58 Z" fill="url(#' + p + '-fur)" ' + INK + '/>' +
          '<circle cx="19" cy="35" r="3.6" fill="#9C6C48" ' + INK2 + '/>' +
        '</g>' +
        /* Tay phải giơ vung cao lên trời cầu cứu */
        '<g class="rig-flail-r" style="transform-origin:68% 55%">' +
          '<path d="M67,51 L83,31 C86,28 90,31 87,35 L69,58 Z" fill="url(#' + p + '-fur)" ' + INK + '/>' +
          '<circle cx="86" cy="32" r="3.6" fill="#9C6C48" ' + INK2 + '/>' +
          '<path d="M84,27 L83,23 M88,28 L91,25" stroke="#261F1B" stroke-width="1.2" stroke-linecap="round"/>' +
        '</g>' +
        /* Thân trụ liền đầu màu nâu heo rừng */
        '<path d="M39,24 C39,14 69,14 69,24 L70,64 C60,67 48,67 38,64 Z" fill="url(#' + p + '-fur)" ' + INK + '/>' +
        '<path d="M43,50 L68,62" stroke="#38281D" stroke-width="2" stroke-linecap="round"/>' +
        '<path d="M37,49 Q54,57 71,49 Q64,57 54,58 Q44,57 37,49 Z" fill="#328273" ' + INK2 + '/>' +
        '<path d="M51,56 L46,63 L51,62 L54,57 L57,63 L61,61 L56,56 Z" fill="#328273" ' + INK2 + '/>' +
        /* Khuôn mặt Tiểu Trư Yêu hoảng loạn tột độ */
        '<g class="rig-panic-head" style="transform-origin:55% 38%">' +
          /* Đôi tai heo dựng ngược vì hoảng */
          '<path d="M40,20 L42,4 L50,18 Z" fill="#9C6C48" ' + INK2 + '/><path d="M42,18 L43,8 L47,17 Z" fill="#C68572"/>' +
          '<path d="M58,18 L66,4 L68,20 Z" fill="#9C6C48" ' + INK2 + '/><path d="M61,17 L65,8 L66,18 Z" fill="#C68572"/>' +
          '<path d="M49,15 L48,11 M54,15 L54,10 M59,15 L60,11 M39,24 L35,22 M69,24 L73,22" stroke="#2A2018" stroke-width="1.25" stroke-linecap="round"/>' +
          /* Giọt mồ hôi xanh bay ngang thái dương */
          '<path d="M34,26 C30,27 30,32 34,32 C36,32 36,28 34,26 Z" fill="#DDF9FF" stroke="#2D7E8F" stroke-width="1"/>' +
          '<path d="M74,23 C78,24 78,29 74,29 C72,29 72,25 74,23 Z" fill="#DDF9FF" stroke="#2D7E8F" stroke-width="1"/>' +
          /* Mắt vàng trợn tròn cực đại + con ngươi bé xíu hoảng hồn + lông mày hốt hoảng */
          '<path d="M43,23 L50,21 M65,23 L58,21" stroke="#261F1B" stroke-width="1.8" stroke-linecap="round"/>' +
          '<circle cx="47.5" cy="28" r="4.6" fill="#F4EC6A" ' + INKF + '/>' +
          '<circle cx="47.5" cy="28.3" r="1.25" fill="#1E1915"/>' +
          '<circle cx="60.5" cy="28" r="4.6" fill="#F4EC6A" ' + INKF + '/>' +
          '<circle cx="60.5" cy="28.3" r="1.25" fill="#1E1915"/>' +
          /* Mõm hồng + 2 nanh trắng + Miệng há to gào thét */
          '<path d="M41,41 C36,40 33,34 35,30 C37,34 40,37 45,38 Z" fill="#F6F3E6" ' + INKF + '/>' +
          '<path d="M67,41 C72,40 75,34 73,30 C71,34 68,37 63,38 Z" fill="#F6F3E6" ' + INKF + '/>' +
          '<ellipse cx="54" cy="35" rx="5.2" ry="3.4" fill="#DF8B75" ' + INKF + '/>' +
          '<ellipse cx="52.2" cy="35.1" rx="1" ry="1.5" fill="#3B211A"/><ellipse cx="55.8" cy="35.1" rx="1" ry="1.5" fill="#3B211A"/>' +
          '<ellipse cx="54" cy="43.5" rx="6.2" ry="5.6" fill="#8F2D1E" ' + INK2 + '/>' +
          '<path d="M49.5,46 Q54,43 58.5,46 C56.5,48.5 51.5,48.5 49.5,46 Z" fill="#E68173"/>' +
        '</g>' +
      '</g>'
    );
  }

  function buildFrogPanic(p) {
    return svg(94, 86,
      frogDefs(p) +
      '<g class="rig-idle-body">' +
        /* Bọt nước & bong bóng khí nổi quanh Cóc Tinh */
        '<g class="rig-splash">' +
          '<circle cx="14" cy="36" r="2.6" fill="#E8FCFF" stroke="#3E8A96" stroke-width=".9"/>' +
          '<circle cx="80" cy="32" r="2.2" fill="#E8FCFF" stroke="#3E8A96" stroke-width=".9"/>' +
          '<path d="M12,56 C7,51 10,46 15,50 M82,56 C87,51 84,46 79,50" fill="none" stroke="#E8FCFF" stroke-width="2" stroke-linecap="round"/>' +
        '</g>' +
        /* Hai tay cóc xanh bung rộng vung vẩy điên cuồng thay vì chắp tay */
        '<g class="rig-flail-l" style="transform-origin:28% 58%">' +
          '<path d="M27,49 L10,33 C7,30 11,26 15,29 L31,45 Z" fill="url(#' + p + '-robe)" ' + INK2 + '/>' +
          '<path d="M11,30 L5,25 M12,28 L9,21 M14,31 L8,32" stroke="#261F1B" stroke-width="2.1" stroke-linecap="round"/>' +
          '<circle cx="11" cy="30" r="3.4" fill="#839E59" ' + INKF + '/>' +
        '</g>' +
        '<g class="rig-flail-r" style="transform-origin:72% 58%">' +
          '<path d="M67,49 L84,33 C87,30 83,26 79,29 L63,45 Z" fill="url(#' + p + '-robe)" ' + INK2 + '/>' +
          '<path d="M83,30 L89,25 M82,28 L85,21 M80,31 L86,32" stroke="#261F1B" stroke-width="2.1" stroke-linecap="round"/>' +
          '<circle cx="83" cy="30" r="3.4" fill="#839E59" ' + INKF + '/>' +
        '</g>' +
        /* Áo tràng + cà sa chắp vá */
        '<path d="M27,45 C25,57 24,70 26,80 C38,83 56,83 68,80 C70,70 69,57 67,45 Z" fill="url(#' + p + '-robe)" ' + INK + '/>' +
        '<path d="M26,46 L36,46 L47,56 L58,46 L68,46 L70,80 L54,80 L47,58 L30,80 L24,80 Z" fill="url(#' + p + '-kasaya)" ' + INK + '/>' +
        '<polygon points="28,53 35,51 36,58 28,60" fill="#D1A04E" ' + INKF + '/>' +
        '<polygon points="57,51 66,53 66,60 57,58" fill="#D1A04E" ' + INKF + '/>' +
        '<circle cx="47" cy="57" r="3" fill="#E08E5B" ' + INKF + '/>' +
        /* Đầu Cóc Tinh hoảng loạn: mũ lệch, 2 mắt lồi trợn ngược, miệng há chữ O */
        '<g transform="translate(47,33)"><g class="rig-panic-head">' +
          '<path d="M-14,-4 C-20,6 -22,16 -20,24 L-14,23 C-15,14 -14,5 -10,-3 Z" fill="#C84B35" ' + INKF + '/>' +
          '<path d="M14,-4 C20,6 22,16 20,24 L14,23 C15,14 14,5 10,-3 Z" fill="#C84B35" ' + INKF + '/>' +
          '<path d="M-17,4 C-20,-3 -19,-13 -11,-15 C-6,-17 6,-17 11,-15 C19,-13 20,-3 17,4 C18,13 10,18 0,18 C-10,18 -18,13 -17,4 Z" fill="url(#' + p + '-skin)" ' + INK + '/>' +
          '<path d="M-16,3 C-7,-1 7,-1 16,3 C17,12 10,18 0,18 C-10,18 -17,12 -16,3 Z" fill="url(#' + p + '-throat)" ' + INKF + '/>' +
          /* Mắt cóc trợn to hết cỡ, con ngươi bé xíu run rẩy */
          '<ellipse cx="-14.5" cy="-4.5" rx="5.8" ry="7" fill="#FFFFFF" ' + INK2 + '/>' +
          '<circle cx="-15.2" cy="-4" r="1.45" fill="#1E2414"/>' +
          '<ellipse cx="14.5" cy="-4.5" rx="5.8" ry="7" fill="#FFFFFF" ' + INK2 + '/>' +
          '<circle cx="15.2" cy="-4" r="1.45" fill="#1E2414"/>' +
          /* Miệng há to gào thét + bong bóng nước nhỏ */
          '<ellipse cx="0" cy="7.5" rx="8.5" ry="6.5" fill="#8F2D1E" ' + INK2 + '/>' +
          '<path d="M-5.5,11 Q0,7.5 5.5,11 C3,13.5 -3,13.5 -5.5,11 Z" fill="#E68173"/>' +
          '<path d="M-22,-11 C-26,-10 -26,-5 -22,-5 C-20,-5 -20,-9 -22,-11 Z" fill="#DDF9FF" stroke="#2D7E8F" stroke-width="1"/>' +
          /* Mũ Tỳ Lư xô lệch vì sóng đánh */
          '<g transform="translate(-1,-14) rotate(-8)">' +
            '<path d="M-13,4 L-15,-7 L-9,-3 L-7,-11 L-2,-4 L0,-13 L2,-4 L7,-11 L9,-3 L15,-7 L13,4 Z" fill="#C84B35" ' + INK2 + '/>' +
            '<path d="M-11,3 L-12,-4 L-8,-1 Z M-5,3 L-6,-7 L-2,-2 Z M-2,3 L0,-10 L2,3 Z M2,3 L6,-7 L5,3 Z M8,-1 L12,-4 L11,3 Z" fill="#E08E5B"/>' +
            '<rect x="-13.5" y="1.5" width="27" height="3.2" rx="1.2" fill="#D4A24C" ' + INKF + '/>' +
          '</g>' +
        '</g></g>' +
      '</g>'
    );
  }

  function buildWeaselPanic(p) {
    return svg(104, 98,
      weaselDefs(p) +
      '<g class="rig-idle-body">' +
        /* Bọt nước tung tóe hai bên */
        '<g class="rig-splash">' +
          '<path d="M12,54 C7,48 11,43 16,48 M92,52 C97,46 93,41 88,46" fill="none" stroke="#E8FCFF" stroke-width="2" stroke-linecap="round"/>' +
          '<circle cx="10" cy="40" r="2.2" fill="#E8FCFF"/><circle cx="94" cy="39" r="2" fill="#E8FCFF"/>' +
        '</g>' +
        /* Hai cánh tay áo xám vung vẩy cao lên trời cầu cứu */
        '<g class="rig-flail-l" style="transform-origin:36% 52%">' +
          '<path d="M37,49 L16,32 C13,29 17,24 21,27 L41,45 Z" fill="url(#' + p + '-robe)" ' + INK + '/>' +
          '<circle cx="17" cy="28" r="4" fill="#C4B051" ' + INK2 + '/>' +
        '</g>' +
        '<g class="rig-flail-r" style="transform-origin:66% 52%">' +
          '<path d="M65,49 L86,32 C89,29 85,24 81,27 L61,45 Z" fill="url(#' + p + '-robe)" ' + INK + '/>' +
          '<circle cx="85" cy="28" r="4" fill="#C4B051" ' + INK2 + '/>' +
        '</g>' +
        /* Áo dài xám & gi-lê xanh chàm xám */
        '<path d="M35,47 C33,57 32,70 33,82 C45,86 60,86 69,81 C70,70 69,57 66,46 Z" fill="url(#' + p + '-robe)" ' + INK + '/>' +
        '<path d="M37,45 L46,46 L51,56 L57,44 L67,47 L64,70 L54,68 L55,54 L43,68 L36,65 Z" fill="url(#' + p + '-vest)" ' + INK + '/>' +
        bigPrayerBeads(50, 46) +
        /* Đầu Chồn Vàng hoảng loạn: mắt trợn tròn, khăn tai thỏ dựng lên, miệng há hốc qua chòm râu */
        '<g transform="translate(51,30)"><g class="rig-panic-head">' +
          '<path d="M-19,2 C-22,10 -15,18 0,19 C15,18 22,10 19,2 C14,8 -14,8 -19,2 Z" fill="#362E23" ' + INK2 + '/>' +
          '<path d="M-16,-4 C-17,-14 15,-14 16,-4 C18,3 14,12 0,13 C-14,12 -18,3 -16,-4 Z" fill="url(#' + p + '-fur)" ' + INK + '/>' +
          /* Khăn xám tai thỏ dựng đứng vì giật mình */
          '<path d="M-16,-7 C-14,-16 14,-16 16,-7 C8,-10 -8,-10 -16,-7 Z" fill="#A6A497" ' + INK2 + '/>' +
          '<path d="M-11,-12 C-17,-21 -22,-20 -21,-14 C-16,-13 -12,-10 -9,-10 Z" fill="#A6A497" ' + INK2 + '/>' +
          '<path d="M-8,-12 C-10,-22 -3,-23 0,-15 L-5,-10 Z" fill="#929184" ' + INK2 + '/>' +
          /* Mồ hôi xanh + lông mày dựng lo lắng */
          '<path d="M18,-10 C22,-9 22,-4 18,-4 C16,-4 16,-8 18,-10 Z" fill="#DDF9FF" stroke="#2D7E8F" stroke-width="1"/>' +
          '<path d="M-11,-6 L-4,-8 M11,-6 L4,-8" stroke="#261F1B" stroke-width="1.6" stroke-linecap="round"/>' +
          /* Đôi mắt vàng trợn tròn cực đại + con ngươi nhỏ xíu */
          '<ellipse cx="-6.8" cy="-1.5" rx="4.2" ry="3.9" fill="#F6F7B0" ' + INKF + '/>' +
          '<circle cx="-6.8" cy="-1.4" r="1.2" fill="#1F1B16"/>' +
          '<ellipse cx="6.8" cy="-1.5" rx="4.2" ry="3.9" fill="#F6F7B0" ' + INKF + '/>' +
          '<circle cx="6.8" cy="-1.4" r="1.2" fill="#1F1B16"/>' +
          '<polygon points="-2.2,2.2 2.2,2.2 0,4.5" fill="#261F1B"/>' +
          /* Miệng há to kêu cứu nổi rõ giữa bộ râu đen */
          '<ellipse cx="0" cy="9.5" rx="6.5" ry="5.2" fill="#8F2D1E" ' + INK2 + '/>' +
          '<path d="M-4,12 Q0,9.5 4,12 C2,14 -2,14 -4,12 Z" fill="#E68173"/>' +
        '</g></g>' +
      '</g>'
    );
  }

  function buildGorillaPanic(p) {
    return svg(132, 132,
      gorillaDefs(p) +
      '<g class="rig-idle-body">' +
        /* Sóng bọt tung mạnh quanh 2 tay khổng lồ */
        '<g class="rig-splash">' +
          '<path d="M12,72 C5,64 10,56 17,63 M120,72 C127,64 122,56 115,63" fill="none" stroke="#E8FCFF" stroke-width="2.4" stroke-linecap="round"/>' +
          '<circle cx="8" cy="52" r="2.8" fill="#E8FCFF"/><circle cx="124" cy="52" r="2.6" fill="#E8FCFF"/>' +
        '</g>' +
        /* Váy da báo phần dưới ngập dưới mặt nước */
        '<path d="M36,86 H96 L98,110 H34 Z" fill="url(#' + p + '-skirt)" ' + INK + '/>' +
        /* Hai cánh tay khổng lồ vung cao đập nước ầm ầm hai bên */
        '<g class="rig-flail-l" style="transform-origin:30% 62%">' +
          '<path d="M34,62 C22,54 14,42 12,28 C11,22 20,20 23,27 C26,37 31,45 41,51 Z" fill="url(#' + p + '-fur)" ' + INK + '/>' +
          '<circle cx="17" cy="25" r="6.5" fill="#362F29" ' + INK + '/>' +
          '<path d="M12,18 L9,14 M17,17 L17,12 M22,19 L25,15" stroke="#E8FCFF" stroke-width="1.8" stroke-linecap="round"/>' +
        '</g>' +
        '<g class="rig-flail-r" style="transform-origin:70% 62%">' +
          '<path d="M98,62 C110,54 118,42 120,28 C121,22 112,20 109,27 C106,37 101,45 91,51 Z" fill="url(#' + p + '-fur)" ' + INK + '/>' +
          '<circle cx="115" cy="25" r="6.5" fill="#362F29" ' + INK + '/>' +
          '<path d="M110,19 L107,15 M115,17 L115,12 M120,18 L123,14" stroke="#E8FCFF" stroke-width="1.8" stroke-linecap="round"/>' +
        '</g>' +
        /* Thân quả lê vạm vỡ lông nâu đen + khăn ô-liu */
        '<path d="M26,76 C24,54 41,45 66,45 C91,45 108,54 106,76 C106,89 100,96 94,98 L38,98 C32,96 26,89 26,76 Z" fill="url(#' + p + '-fur)" ' + INK + '/>' +
        '<path d="M38,50 C48,58 84,58 94,50 C91,61 81,65 66,65 C51,65 41,61 38,50 Z" fill="url(#' + p + '-scarf)" ' + INK2 + '/>' +
        '<path d="M62,62 L57,78 L63,77 L66,65 L69,77 L75,78 L70,62 Z" fill="url(#' + p + '-scarf)" ' + INK2 + '/>' +
        '<ellipse cx="66" cy="62.5" rx="4.5" ry="3.2" fill="#8C8D64" ' + INKF + '/>' +
        /* Đầu Khỉ Đột Tinh hoảng hốt: lông trĩ rung mạnh, mắt trắng trợn to, miệng há lớn kêu cứu */
        '<g transform="translate(66,38)"><g class="rig-panic-head">' +
          '<g transform="translate(0,-19)"><g class="rig-sway" style="--ox:50%;--oy:95%;animation-duration:1.3s">' +
            '<path d="M-1,0 C-10,-21 -30,-22 -44,-3 C-32,-14 -14,-14 -3,1 Z" fill="#D8C374" ' + INK2 + '/>' +
            '<path d="M1,0 C11,-20 33,-21 48,-4 C34,-14 15,-13 3,1 Z" fill="#D8C374" ' + INK2 + '/>' +
          '</g></g>' +
          '<path d="M-7,-17 L-5,-23 L0,-21 L5,-23 L7,-17 Z" fill="#C84328" ' + INKF + '/>' +
          '<path d="M-8,-15 Q0,-19 8,-15 L7,-12 Q0,-15 -7,-12 Z" fill="#E0B046" ' + INKF + '/>' +
          '<ellipse cx="-16.5" cy="1" rx="3.2" ry="4.5" fill="#362F29" ' + INK2 + '/>' +
          '<ellipse cx="16.5" cy="1" rx="3.2" ry="4.5" fill="#362F29" ' + INK2 + '/>' +
          '<path d="M-16,-2 C-17,-14 -8,-18 0,-18 C8,-18 17,-14 16,-2 C18,6 15,15 0,17 C-15,15 -18,6 -16,-2 Z" fill="url(#' + p + '-fur)" ' + INK + '/>' +
          /* Mặt nạ cam viền trắng kem */
          '<path d="M0,-8 C-4,-13 -12,-10 -12,-3 C-12,2 -14,5 -11,8 L0,15 L11,8 C14,5 12,2 12,-3 C12,-10 4,-13 0,-8 Z" fill="url(#' + p + '-mask)" stroke="#E4DFD3" stroke-width="2.1" stroke-linejoin="round"/>' +
          '<path d="M0,-8 C-4,-13 -12,-10 -12,-3 C-12,2 -14,5 -11,8 L0,15 L11,8 C14,5 12,2 12,-3 C12,-10 4,-13 0,-8 Z" fill="none" stroke="#261F1B" stroke-width="0.9" stroke-linejoin="round"/>' +
          /* Giọt mồ hôi xanh hai bên trán */
          '<path d="M-21,-7 C-25,-6 -25,-1 -21,-1 C-19,-1 -19,-5 -21,-7 Z" fill="#DDF9FF" stroke="#2D7E8F" stroke-width="1"/>' +
          '<path d="M21,-7 C25,-6 25,-1 21,-1 C19,-1 19,-5 21,-7 Z" fill="#DDF9FF" stroke="#2D7E8F" stroke-width="1"/>' +
          /* Mắt trắng trợn cực đại + ngươi chấm nhỏ + mày hốt hoảng */
          '<path d="M-9,-7.5 L-2,-5.5 M9,-7.5 L2,-5.5" stroke="#261F1B" stroke-width="1.6" stroke-linecap="round"/>' +
          '<circle cx="-5" cy="-1.5" r="4.2" fill="#FFFFFF" ' + INKF + '/>' +
          '<circle cx="-5" cy="-1.5" r="1.15" fill="#1A1614"/>' +
          '<circle cx="5" cy="-1.5" r="4.2" fill="#FFFFFF" ' + INKF + '/>' +
          '<circle cx="5" cy="-1.5" r="1.15" fill="#1A1614"/>' +
          /* Miệng há to gào thét hoảng loạn */
          '<ellipse cx="0" cy="8" rx="6.8" ry="5.4" fill="#7D1E16" ' + INK2 + '/>' +
          '<path d="M-4,10.8 Q0,8.2 4,10.8 C2,13 -2,13 -4,10.8 Z" fill="#E68173"/>' +
        '</g></g>' +
      '</g>'
    );
  }

  /* Đăng ký đủ bộ 4 thầy trò Núi Lãng Lãng + Bạch Mã + 4 Chư vị Tiên Phật + 4 Yêu Quái Trấn Ải + Lão Rùa & 4 thầy trò rơi sông với ID <defs> duy nhất */
  PX.def('ngokhong-dung',  { wPx: 116, hPx: 132, svg: buildGorillaStand('ll2-gor-s') });
  PX.def('ngokhong-chibi', { wPx: 116, hPx: 132, svg: buildGorillaStand('ll2-gor-c') });
  PX.def('ngokhong-di',    { wPx: 128, hPx: 132, svg: buildGorillaWalk('ll2-gor-w') });

  PX.def('tang-dung',      { wPx: 78,  hPx: 84,  svg: buildFrogMonkStand('ll2-frog-s') });
  PX.def('tang-chibi',     { wPx: 78,  hPx: 84,  svg: buildFrogMonkStand('ll2-frog-c') });
  PX.def('tang-di',        { wPx: 130, hPx: 126, svg: buildFrogOnPonyWalk('ll2-frog-w') });

  PX.def('batgioi-dung',   { wPx: 94,  hPx: 94,  svg: buildBoarStand('ll2-pig-s') });
  PX.def('batgioi-di',     { wPx: 108, hPx: 94,  svg: buildBoarWalk('ll2-pig-w') });

  PX.def('satang-dung',    { wPx: 102, hPx: 98,  svg: buildWeaselStand('ll2-wea-s') });
  PX.def('satang-di',      { wPx: 122, hPx: 106, svg: buildWeaselWalk('ll2-wea-w') });

  PX.def('bach-ma',        { wPx: 96,  hPx: 78,  svg: buildWhitePonyStand('ll2-pony-s') });

  PX.def('chuyengia-ban',  { wPx: 170, hPx: 124, svg: buildChuyenGia() });
  PX.def('chuyengia-dau',  { wPx: 1,   hPx: 1,   svg: '' });

  var tt = buildThaiThuong(), nt = buildNguyenThuy();
  PX.def('bo-de',          { wPx: 68,  hPx: 84,  svg: buildBoDe() });
  PX.def('quan-am',        { wPx: 74,  hPx: 90,  svg: buildQuanAm() });
  PX.def('thai-thuong',    { wPx: 68,  hPx: 84,  svg: tt });
  PX.def('nguyen-thuy',    { wPx: 68,  hPx: 84,  svg: nt });
  PX.def('thai-bach',      { wPx: 68,  hPx: 84,  svg: tt });
  PX.def('thien-than',     { wPx: 68,  hPx: 84,  svg: nt });

  PX.def('yeu-nhen',       { wPx: 96,  hPx: 92,  svg: buildYeuNhen('ll2-yok-nhen') });
  PX.def('yeu-bachcot',    { wPx: 92,  hPx: 94,  svg: buildYeuBachCot('ll2-yok-cot') });
  PX.def('yeu-nguu',       { wPx: 104, hPx: 98,  svg: buildYeuNguu('ll2-yok-nguu') });
  PX.def('yeu-thanhnguu',  { wPx: 104, hPx: 98,  svg: buildYeuThanhNguu('ll2-yok-ty') });
  PX.def('lao-rua-cuoi',   { wPx: 98,  hPx: 92,  svg: buildLaoRuaCuoi('ll2-tur-l') });
  PX.def('batgioi-roi',    { wPx: 98,  hPx: 94,  svg: buildBoarPanic('ll2-pig-p') });
  PX.def('tang-roi',       { wPx: 94,  hPx: 86,  svg: buildFrogPanic('ll2-frog-p') });
  PX.def('satang-roi',     { wPx: 104, hPx: 98,  svg: buildWeaselPanic('ll2-wea-p') });
  PX.def('ngokhong-roi',   { wPx: 132, hPx: 132, svg: buildGorillaPanic('ll2-gor-p') });
})();
