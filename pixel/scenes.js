/* Cảnh nền mượt (HD digital painting + smooth vector parallax, không còn pixel). */

/* Slide 5 · Quote Kinh thư tuy nhiều — tranh sơn thủy Đông phương HD mượt */
PX.def('canh-tay-tien', {
  src: 'assets/img/bg-tay-tien.jpg',
  wPx: 960, hPx: 540,
  fit: 'cover', pos: 'center center'
});

/* Slide 4 · Kinh thư tản mác — nền rừng xanh F88 & bãi cỏ mượt */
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
       '<path d="M0 462 Q120 452 240 460 Q360 468 480 458 Q620 450 760 460 Q860 466 960 456 V500 H0 Z" fill="url(#ckgr)"/>' +
       '<path d="M0 486 Q160 480 320 487 Q500 494 680 484 Q830 479 960 486 V540 H0 Z" fill="url(#ckea)"/>' +
       '<ellipse cx="145" cy="482" rx="46" ry="7" fill="#1c3b16" opacity=".32"/>' +
       '<ellipse cx="220" cy="484" rx="44" ry="7" fill="#1c3b16" opacity=".32"/>' +
       '</svg>'
});

/* Slide 8 · Quote Vạn dặm đường xa — 3 lớp địa hình vector cuộn parallax mượt 60fps */
PX.def('canh-len-duong', {
  wPx: 960, hPx: 540, basePx: 3.75,
  scrollSvg: function (r0, r1, w, h) {
    if (r0 <= 110) {
      /* Lớp xa: dãy núi xanh sương mờ lặp vô tận mượt */
      return '<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '" viewBox="0 0 960 49" preserveAspectRatio="none">' +
        '<defs><linearGradient id="m1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#5da889"/><stop offset="100%" stop-color="#35755a"/></linearGradient></defs>' +
        '<path d="M0 32 C80 12 150 8 240 24 C320 36 390 10 480 14 C570 18 640 34 730 16 C810 2 890 18 960 32 V49 H0 Z" fill="url(#m1)" opacity=".88"/>' +
        '<path d="M0 38 C110 24 190 22 300 34 C410 44 520 22 640 28 C760 34 860 22 960 38 V49 H0 Z" fill="#2c694e" opacity=".82"/>' +
        '</svg>';
    }
    if (r0 <= 122) {
      /* Lớp giữa: đồi cỏ xanh mượt (nền chân núi khép kín không hở khe trời) */
      return '<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '" viewBox="0 0 960 30" preserveAspectRatio="none">' +
        '<defs><linearGradient id="g1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#5eb054"/><stop offset="100%" stop-color="#387d3b"/></linearGradient></defs>' +
        '<rect width="960" height="30" fill="#2c694e"/>' +
        '<path d="M0 10 C120 2 240 16 360 8 C480 1 600 15 720 8 C840 2 900 14 960 10 V30 H0 Z" fill="url(#g1)"/>' +
        '<path d="M0 18 C160 12 320 22 480 16 C640 10 800 22 960 18 V30 H0 Z" fill="#2f6e33" opacity=".6"/>' +
        '</svg>';
    }
    /* Lớp gần: viền cỏ + đường đất vàng hành hương */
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
