/* Cảnh nền hoạt hình 2D vector mượt (đồng bộ hoàn toàn với nhân vật Mochi-Chibi, không dùng ảnh AI tĩnh). */

/* Slide 5 · Quote Kinh thư tuy nhiều — cảnh sơn thủy hoạt hình 2D ấm áp */
PX.def('canh-tay-tien', {
  wPx: 960, hPx: 540,
  svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" width="100%" height="100%" preserveAspectRatio="none">' +
       '<defs>' +
       '<linearGradient id="ttsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FFF9E6"/><stop offset="55%" stop-color="#FDECC1"/><stop offset="100%" stop-color="#F7DA97"/></linearGradient>' +
       '<linearGradient id="ttm1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#90C7A8"/><stop offset="100%" stop-color="#5D9E7D"/></linearGradient>' +
       '<linearGradient id="ttm2" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#4A8E6B"/><stop offset="100%" stop-color="#276043"/></linearGradient>' +
       '<linearGradient id="ttgr" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#76BF5A"/><stop offset="100%" stop-color="#498A3A"/></linearGradient>' +
       '<linearGradient id="ttrd" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#E7C27D"/><stop offset="55%" stop-color="#CFA256"/><stop offset="100%" stop-color="#A67A35"/></linearGradient>' +
       '</defs>' +
       '<rect width="960" height="540" fill="url(#ttsky)"/>' +
       /* Soft warm sun behind mountains */
       '<circle cx="715" cy="155" r="78" fill="#FFFDF2" opacity=".68"/>' +
       '<circle cx="715" cy="155" r="52" fill="#FFF7D4" opacity=".88"/>' +
       /* Fluffy animated storybook clouds */
       '<g class="anim drift" style="--t:7s;--dx:14px">' +
         '<path d="M580,104 H676 C684,104 689,98 688,92 C687,86 680,84 674,86 C670,79 658,76 648,80 C641,75 628,76 622,84 C612,81 598,84 594,92 C584,91 576,96 577,101 C577,103 578,104 580,104 Z" fill="#FFFDF5" opacity=".9"/>' +
       '</g>' +
       '<g class="anim drift" style="--t:9s;--dx:-12px">' +
         '<path d="M770,132 H886 C895,132 900,126 899,119 C898,113 890,111 884,113 C879,104 865,101 854,106 C846,100 831,102 825,111 C814,108 798,112 794,120 C782,119 768,123 768,129 Z" fill="#FFFDF5" opacity=".85"/>' +
       '</g>' +
       /* Distant misty jade mountains */
       '<path d="M210,455 C285,355 345,320 420,362 C495,280 565,245 645,310 C710,205 790,170 865,245 C905,215 935,210 960,235 V470 H210 Z" fill="url(#ttm1)" opacity=".72"/>' +
       /* Soft mist ribbon */
       '<path d="M180,410 Q380,368 580,398 Q770,350 960,382 V460 H180 Z" fill="#FFF7DE" opacity=".48"/>' +
       /* Closer rich emerald mountain ridge */
       '<path d="M350,468 C435,380 510,348 595,386 C685,295 765,270 855,326 C905,295 935,305 960,322 V476 H350 Z" fill="url(#ttm2)"/>' +
       /* Cute stylized golden-roofed Tang Pagoda on right hillside */
       '<g transform="translate(772,228)">' +
         '<rect x="18" y="88" width="52" height="22" rx="3" fill="#FFF2D6" stroke="#3A2618" stroke-width="2"/>' +
         '<path d="M6,90 Q44,82 82,90 L74,78 H14 Z" fill="#C93B2F" stroke="#3A2618" stroke-width="2"/>' +
         '<path d="M12,79 H76" stroke="#F8CA3E" stroke-width="2.5"/>' +
         '<rect x="23" y="60" width="42" height="19" rx="2" fill="#FFF2D6" stroke="#3A2618" stroke-width="2"/>' +
         '<path d="M12,62 Q44,54 76,62 L69,50 H19 Z" fill="#C93B2F" stroke="#3A2618" stroke-width="2"/>' +
         '<path d="M17,51 H71" stroke="#F8CA3E" stroke-width="2.2"/>' +
         '<rect x="28" y="36" width="32" height="15" rx="2" fill="#FFF2D6" stroke="#3A2618" stroke-width="2"/>' +
         '<path d="M18,38 Q44,24 70,38 L62,25 Q44,16 26,25 Z" fill="#D94234" stroke="#3A2618" stroke-width="2"/>' +
         '<line x1="44" y1="6" x2="44" y2="22" stroke="#E6B325" stroke-width="3.2" stroke-linecap="round"/>' +
         '<circle cx="44" cy="7" r="3.5" fill="#F8CA3E" stroke="#3A2618" stroke-width="1.5"/>' +
         '<rect x="39" y="95" width="10" height="15" rx="4" fill="#593822"/>' +
       '</g>' +
       /* Cute storybook layered pine & hillside trees on right */
       '<g>' +
         '<rect x="734" y="424" width="6" height="24" rx="2" fill="#5D3A22"/>' +
         '<path d="M710,428 L737,392 L764,428 Z" fill="#1F5C3F"/>' +
         '<path d="M716,410 L737,380 L758,410 Z" fill="#2B7451"/>' +
         '<rect x="896" y="416" width="8" height="32" rx="2" fill="#5D3A22"/>' +
         '<path d="M862,422 L900,374 L938,422 Z" fill="#194D34"/>' +
         '<path d="M870,400 L900,360 L930,400 Z" fill="#266B4A"/>' +
         '<path d="M878,382 L900,350 L922,382 Z" fill="#36875E"/>' +
       '</g>' +
       /* Biển gỗ chỉ đường mộc mạc "TÂY THIÊN →" & cỏ lau đung đưa đậm chất Núi Lãng Lãng */
       '<g transform="translate(594,418)">' +
         '<rect x="26" y="14" width="7" height="44" rx="2.5" fill="#7D4F28" stroke="#241712" stroke-width="2"/>' +
         '<g transform="rotate(-5 30 22)">' +
           '<path d="M0,10 H54 L65,20 L54,30 H0 Z" fill="#D9A760" stroke="#241712" stroke-width="2" stroke-linejoin="round"/>' +
           '<text x="27" y="23.5" font-family="Arial,sans-serif" font-weight="800" font-size="8.5" fill="#3B2312" text-anchor="middle">TÂY THIÊN</text>' +
         '</g>' +
       '</g>' +
       '<g class="rig-sway" style="--ox:50%;--oy:100%;animation-duration:2.2s" stroke="#4D873A" stroke-width="2.4" fill="none" stroke-linecap="round">' +
         '<path d="M475,468 Q470,446 462,438"/><path d="M482,468 Q484,442 492,434"/>' +
         '<path d="M685,465 Q680,442 672,432"/><path d="M694,465 Q698,440 706,432"/>' +
       '</g>' +
       '<g fill="#F0D07A">' +
         '<ellipse cx="461" cy="437" rx="4.5" ry="2.2" transform="rotate(-35 461 437)"/>' +
         '<ellipse cx="493" cy="433" rx="4.5" ry="2.2" transform="rotate(35 493 433)"/>' +
         '<ellipse cx="671" cy="431" rx="5" ry="2.4" transform="rotate(-35 671 431)"/>' +
         '<ellipse cx="707" cy="431" rx="5" ry="2.4" transform="rotate(35 707 431)"/>' +
       '</g>' +
       /* Rolling grass verge + warm flat golden pilgrimage trail */
       '<path d="M0,456 Q160,444 320,454 Q520,464 720,450 Q850,442 960,452 V485 H0 Z" fill="url(#ttgr)"/>' +
       '<path d="M0,472 Q220,464 460,472 Q720,480 960,468 V540 H0 Z" fill="url(#ttrd)"/>' +
       '<ellipse cx="145" cy="516" rx="34" ry="5" fill="#B58640" opacity=".45"/>' +
       '<ellipse cx="485" cy="522" rx="44" ry="5.5" fill="#B58640" opacity=".4"/>' +
       '<ellipse cx="810" cy="512" rx="36" ry="5" fill="#B58640" opacity=".45"/>' +
       '<rect y="528" width="960" height="12" fill="#7D5822" opacity=".45"/>' +
       '</svg>'
});

/* Slide 4 · Kinh thư tản mác — nền rừng xanh F88 & bãi cỏ hoạt hình mượt */
PX.def('canh-kinh-thu', {
  wPx: 960, hPx: 540,
  svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" width="100%" height="100%" preserveAspectRatio="none">' +
       '<defs>' +
       '<radialGradient id="ckbg" cx="72%" cy="22%" r="75%"><stop offset="0%" stop-color="#225e40"/><stop offset="55%" stop-color="#17442e"/><stop offset="100%" stop-color="#0f2d1e"/></radialGradient>' +
       '<linearGradient id="ckgr" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#69b54c"/><stop offset="55%" stop-color="#458a34"/><stop offset="100%" stop-color="#2d6124"/></linearGradient>' +
       '<linearGradient id="ckea" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#754c28"/><stop offset="50%" stop-color="#543318"/><stop offset="100%" stop-color="#361e0c"/></linearGradient>' +
       '</defs>' +
       '<rect width="960" height="540" fill="url(#ckbg)"/>' +
       '<path d="M0 432 Q150 385 310 418 Q480 370 670 408 Q820 380 960 412 V540 H0 Z" fill="#123826" opacity=".7"/>' +
       '<path d="M0 448 Q190 406 390 434 Q590 392 790 426 Q880 410 960 428 V540 H0 Z" fill="#1A4D34" opacity=".6"/>' +
       '<path d="M0 462 Q120 452 240 460 Q360 468 480 458 Q620 450 760 460 Q860 466 960 456 V500 H0 Z" fill="url(#ckgr)"/>' +
       '<g stroke="#69b54c" stroke-width="2" fill="none" stroke-linecap="round">' +
         '<path d="M312,462 Q308,444 302,438"/><path d="M320,462 Q324,442 330,436"/>' +
         '<path d="M462,460 Q458,442 452,435"/>' +
       '</g>' +
       '<path d="M0 486 Q160 480 320 487 Q500 494 680 484 Q830 479 960 486 V540 H0 Z" fill="url(#ckea)"/>' +
       '</svg>'
});

/* Slide 8 · Quote Vạn dặm đường xa — 3 lớp địa hình vector cuộn parallax mượt 60fps */
PX.def('canh-len-duong', {
  wPx: 960, hPx: 540, basePx: 3.75,
  scrollSvg: function (r0, r1, w, h) {
    if (r0 <= 110) {
      return '<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '" viewBox="0 0 960 49" preserveAspectRatio="none">' +
        '<defs><linearGradient id="m1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#5da889"/><stop offset="100%" stop-color="#35755a"/></linearGradient></defs>' +
        '<path d="M0 32 C80 12 150 8 240 24 C320 36 390 10 480 14 C570 18 640 34 730 16 C810 2 890 18 960 32 V49 H0 Z" fill="url(#m1)" opacity=".88"/>' +
        '<path d="M0 38 C110 24 190 22 300 34 C410 44 520 22 640 28 C760 34 860 22 960 38 V49 H0 Z" fill="#2c694e" opacity=".82"/>' +
        '</svg>';
    }
    if (r0 <= 122) {
      return '<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '" viewBox="0 0 960 30" preserveAspectRatio="none">' +
        '<defs><linearGradient id="g1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#5eb054"/><stop offset="100%" stop-color="#387d3b"/></linearGradient></defs>' +
        '<rect width="960" height="30" fill="#2c694e"/>' +
        '<path d="M0 10 C120 2 240 16 360 8 C480 1 600 15 720 8 C840 2 900 14 960 10 V30 H0 Z" fill="url(#g1)"/>' +
        '<path d="M0 18 C160 12 320 22 480 16 C640 10 800 22 960 18 V30 H0 Z" fill="#2f6e33" opacity=".6"/>' +
        '</svg>';
    }
    return '<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '" viewBox="0 0 960 64" preserveAspectRatio="none">' +
      '<defs><linearGradient id="rd" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#d8b068"/><stop offset="45%" stop-color="#c49449"/><stop offset="100%" stop-color="#966a2c"/></linearGradient></defs>' +
      '<rect width="960" height="10" fill="#3a7d39"/>' +
      '<path d="M0 8 C120 5 240 12 360 8 C480 4 600 12 720 8 C840 4 900 11 960 8 V64 H0 Z" fill="url(#rd)"/>' +
      '<ellipse cx="140" cy="34" rx="18" ry="3.5" fill="#b3823b" opacity=".55"/>' +
      '<ellipse cx="420" cy="46" rx="26" ry="4" fill="#b3823b" opacity=".5"/>' +
      '<ellipse cx="720" cy="32" rx="22" ry="3.5" fill="#b3823b" opacity=".55"/>' +
      '<ellipse cx="880" cy="48" rx="16" ry="3" fill="#8f6224" opacity=".45"/>' +
      '<rect y="54" width="960" height="10" fill="#6b461a" opacity=".55"/>' +
      '</svg>';
  }
});
