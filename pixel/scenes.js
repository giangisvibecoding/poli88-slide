/* Cảnh nền sơn thủy thủy mặc quốc phong (上美影 · 青绿水墨山水) đồng bộ concept "Tiểu Yêu Quái Núi Lãng Lãng". */

/* Slide 5 · Quote Kinh thư tuy nhiều — sơn thủy giấy Tuyên & thanh lục thủy mặc Núi Lãng Lãng */
PX.def('canh-tay-tien', {
  wPx: 960, hPx: 540,
  svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" width="100%" height="100%" preserveAspectRatio="none">' +
       '<defs>' +
       '<linearGradient id="ll-tt-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FBF3DC"/><stop offset="52%" stop-color="#F5E4BA"/><stop offset="100%" stop-color="#EBD094"/></linearGradient>' +
       '<linearGradient id="ll-tt-m0" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#96BDA8" stop-opacity=".78"/><stop offset="72%" stop-color="#BFD6C4" stop-opacity=".35"/><stop offset="100%" stop-color="#F5E8C8" stop-opacity="0"/></linearGradient>' +
       '<linearGradient id="ll-tt-m1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#4A8268"/><stop offset="62%" stop-color="#5E957A" stop-opacity=".86"/><stop offset="100%" stop-color="#E8DFC0" stop-opacity=".15"/></linearGradient>' +
       '<linearGradient id="ll-tt-m2" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#22573E"/><stop offset="70%" stop-color="#19422F"/><stop offset="100%" stop-color="#123022"/></linearGradient>' +
       '<linearGradient id="ll-tt-mist" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FBF3DD" stop-opacity="0"/><stop offset="48%" stop-color="#FAF0D4" stop-opacity=".76"/><stop offset="100%" stop-color="#F5E5BD" stop-opacity="0"/></linearGradient>' +
       '<linearGradient id="ll-tt-gr" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#5B8C4F"/><stop offset="100%" stop-color="#376134"/></linearGradient>' +
       '<linearGradient id="ll-tt-rd" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#D8B372"/><stop offset="55%" stop-color="#BC914B"/><stop offset="100%" stop-color="#8C6429"/></linearGradient>' +
       '</defs>' +
       '<rect width="960" height="540" fill="url(#ll-tt-sky)"/>' +
       /* Mặt trời giấy Tuyên mờ ảo sau sương núi */
       '<circle cx="718" cy="148" r="88" fill="#FFFDF4" opacity=".48"/>' +
       '<circle cx="718" cy="148" r="48" fill="#FFF8DC" opacity=".82"/>' +
       /* Dải mây thủy mặc trôi chậm */
       '<g class="anim drift" style="--t:8.5s;--dx:14px" opacity=".78">' +
         '<path d="M556,104 C582,92 612,96 634,88 C658,80 682,88 708,96 C684,106 644,104 610,108 C584,111 564,109 556,104 Z" fill="#FFFBF0"/>' +
       '</g>' +
       '<g class="anim drift" style="--t:10.5s;--dx:-12px" opacity=".72">' +
         '<path d="M748,136 C778,122 814,128 842,118 C870,110 894,122 924,130 C896,142 848,138 806,142 C776,144 756,141 748,136 Z" fill="#FFFBF0"/>' +
       '</g>' +
       /* Lớp núi xa mờ sương giấy Tuyên (tiêu biểu bút pháp sơn thủy Tống) */
       '<path d="M120,445 C205,345 270,305 345,345 C425,255 510,208 605,272 C680,175 765,148 845,222 C895,186 932,190 960,218 V470 H120 Z" fill="url(#ll-tt-m0)"/>' +
       /* Dải sương lưu bạch ngang thung lũng (trải mượt hết khung ngang, không tạo vết cắt dọc) */
       '<path d="M0,336 Q240,296 480,332 Q710,282 960,318 V420 H0 Z" fill="url(#ll-tt-mist)"/>' +
       /* Lớp núi trung cảnh thanh lục thủy mặc */
       '<path d="M240,468 C335,365 420,312 518,356 C615,248 702,216 798,284 C858,242 912,248 960,278 V475 H240 Z" fill="url(#ll-tt-m1)"/>' +
       /* Cổ sát mái cong ẩn trong mây núi (phong cách chùa cổ Sơn Tây trong phim) */
       '<g transform="translate(756,204)" opacity=".92">' +
         '<path d="M24,102 H72 L78,116 H18 Z" fill="#3B3128" opacity=".45"/>' +
         '<rect x="26" y="84" width="44" height="20" fill="#F2E4C4" stroke="#2D231B" stroke-width="1.6"/>' +
         '<path d="M10,87 Q48,74 86,87 L76,74 Q48,68 20,74 Z" fill="#9E3427" stroke="#2D231B" stroke-width="1.6" stroke-linejoin="round"/>' +
         '<rect x="31" y="59" width="34" height="16" fill="#F2E4C4" stroke="#2D231B" stroke-width="1.5"/>' +
         '<path d="M16,62 Q48,49 80,62 L71,50 Q48,44 25,50 Z" fill="#A83A2C" stroke="#2D231B" stroke-width="1.5" stroke-linejoin="round"/>' +
         '<rect x="36" y="38" width="24" height="13" fill="#F2E4C4" stroke="#2D231B" stroke-width="1.4"/>' +
         '<path d="M22,40 Q48,25 74,40 L64,28 Q48,20 32,28 Z" fill="#B54030" stroke="#2D231B" stroke-width="1.5" stroke-linejoin="round"/>' +
         '<line x1="48" y1="10" x2="48" y2="25" stroke="#C9962E" stroke-width="2.4" stroke-linecap="round"/>' +
         '<circle cx="48" cy="11" r="2.6" fill="#E6B846"/>' +
         '<path d="M44,92 C44,88 52,88 52,92 V104 H44 Z" fill="#4A2F1D"/>' +
       '</g>' +
       /* Dải mây mù chân chùa & sườn núi gần */
       '<path d="M0,394 Q250,368 490,384 Q740,344 960,368 V454 H0 Z" fill="url(#ll-tt-mist)"/>' +
       '<path d="M420,475 C515,392 612,356 716,386 C805,332 888,334 960,364 V480 H420 Z" fill="url(#ll-tt-m2)"/>' +
       /* Đôi cây TÙNG THỦY MẶC thân uốn lượn & tán lá tùng lớp ngang (KHÔNG tam giác MS-Paint!) */
       '<g>' +
         /* Tùng nhỏ sườn giữa */
         '<path d="M726,456 C724,436 732,420 727,402 C724,394 716,390 706,388 M728,412 C736,406 744,404 752,404" fill="none" stroke="#362418" stroke-width="4.2" stroke-linecap="round"/>' +
         '<path d="M694,392 C704,380 726,380 738,390 C724,394 706,395 694,392 Z" fill="#1D4D36"/>' +
         '<path d="M708,382 C718,371 738,371 749,381 C736,385 718,385 708,382 Z" fill="#2A694A"/>' +
         '<path d="M734,406 C743,396 760,396 769,405 C758,409 744,409 734,406 Z" fill="#1F553B"/>' +
         /* Cổ tùng lớn bên phải */
         '<path d="M894,460 C898,432 886,406 894,376 C898,362 882,354 862,352 M892,394 C906,386 920,384 934,386 M890,414 C874,408 860,408 848,412" fill="none" stroke="#2D1D12" stroke-width="5.6" stroke-linecap="round"/>' +
         '<path d="M838,354 C854,336 892,336 914,352 C892,358 858,359 838,354 Z" fill="#163F2B"/>' +
         '<path d="M858,342 C876,326 912,326 930,342 C908,348 876,348 858,342 Z" fill="#245D41"/>' +
         '<path d="M832,414 C846,400 874,400 886,412 C870,417 846,418 832,414 Z" fill="#18452F"/>' +
         '<path d="M898,388 C914,374 944,374 956,387 C938,392 914,392 898,388 Z" fill="#1E5238"/>' +
       '</g>' +
       /* Biển gỗ mộc "TÂY THIÊN" & khóm lau sậy thủy mặc đung đưa */
       '<g transform="translate(592,416)">' +
         '<path d="M27,16 Q29,38 26,58" fill="none" stroke="#261A10" stroke-width="6.5" stroke-linecap="round"/>' +
         '<path d="M27,16 Q29,38 26,58" fill="none" stroke="#7A4F2A" stroke-width="3.8" stroke-linecap="round"/>' +
         '<g transform="rotate(-5 30 22)">' +
           '<path d="M0,10 L55,9 L66,20 L55,30 L1,29 Z" fill="#D4A35D" stroke="#261A10" stroke-width="1.9" stroke-linejoin="round"/>' +
           '<text x="28" y="23.2" font-family="Arial,sans-serif" font-weight="800" font-size="8.4" fill="#2E1B0C" text-anchor="middle">TÂY THIÊN</text>' +
         '</g>' +
       '</g>' +
       '<g class="rig-sway" style="--ox:50%;--oy:100%;animation-duration:2.4s" stroke="#3B6933" stroke-width="2" fill="none" stroke-linecap="round">' +
         '<path d="M492,468 Q486,442 478,432"/><path d="M500,468 Q503,440 512,430"/><path d="M496,468 Q494,448 492,438"/>' +
         '<path d="M684,466 Q678,440 668,428"/><path d="M694,466 Q698,438 708,428"/>' +
       '</g>' +
       '<g fill="#E8CA7A" opacity=".9">' +
         '<ellipse cx="477" cy="431" rx="5" ry="2.2" transform="rotate(-38 477 431)"/>' +
         '<ellipse cx="513" cy="429" rx="5" ry="2.2" transform="rotate(34 513 429)"/>' +
         '<ellipse cx="667" cy="427" rx="5.5" ry="2.4" transform="rotate(-38 667 427)"/>' +
         '<ellipse cx="709" cy="427" rx="5.5" ry="2.4" transform="rotate(35 709 427)"/>' +
       '</g>' +
       /* Bờ cỏ núi & đường đất sơn thủy mộc mạc */
       '<path d="M0,456 Q160,444 320,454 Q520,464 720,450 Q850,442 960,452 V485 H0 Z" fill="url(#ll-tt-gr)"/>' +
       '<path d="M0,472 Q220,464 460,472 Q720,480 960,468 V540 H0 Z" fill="url(#ll-tt-rd)"/>' +
       '<path d="M60,506 Q190,500 320,508 M520,514 Q680,506 840,516" fill="none" stroke="#9A7234" stroke-width="2" opacity=".45" stroke-linecap="round"/>' +
       '<ellipse cx="145" cy="516" rx="34" ry="4.5" fill="#9E7434" opacity=".42"/>' +
       '<ellipse cx="485" cy="522" rx="44" ry="5" fill="#9E7434" opacity=".38"/>' +
       '<ellipse cx="810" cy="512" rx="36" ry="4.5" fill="#9E7434" opacity=".42"/>' +
       '<rect y="528" width="960" height="12" fill="#6B4A1C" opacity=".48"/>' +
       '</svg>'
});

/* Slide 4 · Kinh thư tản mác — dãy Núi Lãng Lãng thủy mặc phủ sương F88 */
PX.def('canh-kinh-thu', {
  wPx: 960, hPx: 540,
  svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" width="100%" height="100%" preserveAspectRatio="none">' +
       '<defs>' +
       '<radialGradient id="ll-ck-bg" cx="72%" cy="22%" r="75%"><stop offset="0%" stop-color="#225E40"/><stop offset="55%" stop-color="#17442E"/><stop offset="100%" stop-color="#0E2B1C"/></radialGradient>' +
       '<linearGradient id="ll-ck-mist" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#CFE3D5" stop-opacity="0"/><stop offset="50%" stop-color="#CFE3D5" stop-opacity=".14"/><stop offset="100%" stop-color="#CFE3D5" stop-opacity="0"/></linearGradient>' +
       '<linearGradient id="ll-ck-gr" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#5B9449"/><stop offset="58%" stop-color="#3B6E31"/><stop offset="100%" stop-color="#254A20"/></linearGradient>' +
       '<linearGradient id="ll-ck-ea" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#734E2B"/><stop offset="50%" stop-color="#52341A"/><stop offset="100%" stop-color="#331E0E"/></linearGradient>' +
       '</defs>' +
       '<rect width="960" height="540" fill="url(#ll-ck-bg)"/>' +
       '<path d="M0,418 C110,352 210,342 320,388 C430,322 540,312 670,368 C780,328 875,332 960,370 V540 H0 Z" fill="#103322" opacity=".76"/>' +
       '<path d="M0,378 Q240,348 480,376 Q720,346 960,374 V448 H0 Z" fill="url(#ll-ck-mist)"/>' +
       '<path d="M0,444 C150,392 280,388 410,424 C550,378 690,376 820,414 C885,396 925,400 960,418 V540 H0 Z" fill="#17452F" opacity=".68"/>' +
       '<path d="M0,462 Q120,452 240,460 Q360,468 480,458 Q620,450 760,460 Q860,466 960,456 V500 H0 Z" fill="url(#ll-ck-gr)"/>' +
       '<g stroke="#6AA652" stroke-width="1.9" fill="none" stroke-linecap="round">' +
         '<path d="M306,462 Q300,440 292,432"/><path d="M315,462 Q319,438 327,430"/>' +
         '<path d="M454,460 Q449,438 441,429"/><path d="M463,460 Q467,440 475,432"/>' +
       '</g>' +
       '<g fill="#E2C374" opacity=".82">' +
         '<ellipse cx="291" cy="431" rx="4.5" ry="2" transform="rotate(-35 291 431)"/>' +
         '<ellipse cx="328" cy="429" rx="4.5" ry="2" transform="rotate(35 328 429)"/>' +
         '<ellipse cx="440" cy="428" rx="4.5" ry="2" transform="rotate(-35 440 428)"/>' +
       '</g>' +
       '<path d="M0,486 Q160,480 320,487 Q500,494 680,484 Q830,479 960,486 V540 H0 Z" fill="url(#ll-ck-ea)"/>' +
       '</svg>'
});

/* Slide 8 · Quote Vạn dặm đường xa — 3 lớp sơn thủy thanh lục thủy mặc cuộn parallax 60fps */
PX.def('canh-len-duong', {
  wPx: 960, hPx: 540, basePx: 3.75,
  scrollSvg: function (r0, r1, w, h) {
    if (r0 <= 110) {
      return '<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '" viewBox="0 0 960 49" preserveAspectRatio="none">' +
        '<defs><linearGradient id="ll-ld-m1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#538B70"/><stop offset="70%" stop-color="#76A88E" stop-opacity=".75"/><stop offset="100%" stop-color="#EDE4CC" stop-opacity=".15"/></linearGradient></defs>' +
        '<path d="M0,34 C85,10 155,6 245,24 C330,38 395,8 485,12 C575,16 645,35 735,14 C815,0 895,16 960,34 V49 H0 Z" fill="url(#ll-ld-m1)"/>' +
        '<path d="M0,40 C115,24 195,20 305,34 C415,45 525,20 645,27 C765,34 865,20 960,40 V49 H0 Z" fill="#2A6147" opacity=".82"/>' +
        '</svg>';
    }
    if (r0 <= 122) {
      return '<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '" viewBox="0 0 960 30" preserveAspectRatio="none">' +
        '<defs><linearGradient id="ll-ld-g1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#55874B"/><stop offset="100%" stop-color="#315C30"/></linearGradient></defs>' +
        '<rect width="960" height="30" fill="#2A6147"/>' +
        '<path d="M0,10 C120,2 240,16 360,8 C480,1 600,15 720,8 C840,2 900,14 960,10 V30 H0 Z" fill="url(#ll-ld-g1)"/>' +
        '<path d="M0,19 C160,13 320,23 480,17 C640,11 800,23 960,19 V30 H0 Z" fill="#264D28" opacity=".62"/>' +
        '<g stroke="#79AB66" stroke-width="1.5" fill="none" stroke-linecap="round" opacity=".75">' +
          '<path d="M180,12 L176,4 M184,12 L188,5 M540,10 L536,3 M544,10 L549,4 M812,11 L808,3"/>' +
        '</g>' +
        '</svg>';
    }
    return '<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '" viewBox="0 0 960 64" preserveAspectRatio="none">' +
      '<defs><linearGradient id="ll-ld-rd" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#D4AE6E"/><stop offset="48%" stop-color="#BA8E4A"/><stop offset="100%" stop-color="#8A622A"/></linearGradient></defs>' +
      '<rect width="960" height="10" fill="#315C30"/>' +
      '<path d="M0,8 C120,5 240,12 360,8 C480,4 600,12 720,8 C840,4 900,11 960,8 V64 H0 Z" fill="url(#ll-ld-rd)"/>' +
      '<path d="M40,28 Q160,24 280,30 M460,38 Q600,32 740,38" fill="none" stroke="#9B7235" stroke-width="1.8" opacity=".48" stroke-linecap="round"/>' +
      '<ellipse cx="140" cy="36" rx="18" ry="3.2" fill="#9E7334" opacity=".48"/>' +
      '<ellipse cx="420" cy="46" rx="26" ry="3.8" fill="#9E7334" opacity=".44"/>' +
      '<ellipse cx="720" cy="32" rx="22" ry="3.2" fill="#9E7334" opacity=".48"/>' +
      '<ellipse cx="880" cy="48" rx="16" ry="2.8" fill="#7D5621" opacity=".42"/>' +
      '<rect y="54" width="960" height="10" fill="#5E3E16" opacity=".55"/>' +
      '</svg>';
  }
});
