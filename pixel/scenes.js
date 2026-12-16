/* Cảnh nền gouache ban ngày đồng bộ bức ảnh poster "Tiểu Yêu Quái Núi Lãng Lãng":
   bầu trời xanh ngọc (#7FBFBE → #96CBC5 → #BCE0D9), khối mây trắng cuộn lớn (#F3F8F3 / #D2E3DB / #ACC8C2),
   rặng núi xa mờ sương (#88A5A1 / #739391), đồi cỏ xanh nắng ấm (#BACD7C → #95B34F → #567935) điểm nét cỏ cọ mực (#365420). */

/* Slide 5 · Quote Kinh thư tuy nhiều — thảo nguyên đồi cỏ, biển mây cuộn chéo & cổ sát Tây Thiên */
PX.def('canh-tay-tien', {
  wPx: 960, hPx: 540,
  svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" width="100%" height="100%" preserveAspectRatio="none">' +
       '<defs>' +
       '<linearGradient id="ll2-sc-tt-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#7FBFBE"/><stop offset="56%" stop-color="#96CBC5"/><stop offset="100%" stop-color="#BCE0D9"/></linearGradient>' +
       '<linearGradient id="ll2-sc-tt-cl" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#F3F8F3"/><stop offset="62%" stop-color="#E9F3EB"/><stop offset="100%" stop-color="#D2E3DB"/></linearGradient>' +
       '<linearGradient id="ll2-sc-tt-m1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#88A5A1"/><stop offset="72%" stop-color="#739391" stop-opacity=".86"/><stop offset="100%" stop-color="#B8D5CE" stop-opacity=".2"/></linearGradient>' +
       '<linearGradient id="ll2-sc-tt-hill1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#BACD7C"/><stop offset="48%" stop-color="#95B34F"/><stop offset="100%" stop-color="#608639"/></linearGradient>' +
       '<linearGradient id="ll2-sc-tt-hill2" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#95B34F"/><stop offset="55%" stop-color="#6A913C"/><stop offset="100%" stop-color="#567935"/></linearGradient>' +
       '</defs>' +
       '<rect width="960" height="540" fill="url(#ll2-sc-tt-sky)"/>' +
       /* Khối mây trắng cuộn chéo khổng lồ đúng chất tranh poster phim */
       '<path d="M-20,395 C30,335 125,310 215,342 C255,270 335,235 415,245 C445,150 535,96 635,112 C695,38 820,12 975,35 V445 H-20 Z" fill="url(#ll2-sc-tt-cl)"/>' +
       '<path d="M120,375 C195,328 295,318 370,348 C430,272 525,240 618,262 C685,188 815,168 975,205 V445 H120 Z" fill="#D2E3DB" opacity=".76"/>' +
       '<path d="M440,360 C520,310 620,295 725,318 C805,268 895,258 975,286 V445 H440 Z" fill="#ACC8C2" opacity=".52"/>' +
       /* Cụm mây trôi nhẹ tầng trời cao bên trái */
       '<g class="anim drift" style="--t:10s;--dx:12px" opacity=".88">' +
         '<path d="M45,76 C75,54 118,52 148,66 C178,44 226,46 254,68 C280,62 308,72 320,86 C266,94 182,94 108,92 C72,91 52,85 45,76 Z" fill="#F3F8F3"/>' +
       '</g>' +
       /* Dãy núi xa mờ sương xanh xám bên phải + cổ sát Tây Thiên */
       '<path d="M540,440 C618,342 688,308 758,334 C824,252 895,232 965,268 V455 H540 Z" fill="url(#ll2-sc-tt-m1)"/>' +
       '<g transform="translate(766,204)" opacity=".9">' +
         '<path d="M24,102 H72 L78,116 H18 Z" fill="#526C6A" opacity=".45"/>' +
         '<rect x="26" y="84" width="44" height="20" fill="#F2E7CF" stroke="#261F1B" stroke-width="1.5"/>' +
         '<path d="M10,87 Q48,74 86,87 L76,74 Q48,68 20,74 Z" fill="#C65C34" stroke="#261F1B" stroke-width="1.5" stroke-linejoin="round"/>' +
         '<rect x="31" y="59" width="34" height="16" fill="#F2E7CF" stroke="#261F1B" stroke-width="1.4"/>' +
         '<path d="M16,62 Q48,49 80,62 L71,50 Q48,44 25,50 Z" fill="#C65C34" stroke="#261F1B" stroke-width="1.4" stroke-linejoin="round"/>' +
         '<rect x="36" y="38" width="24" height="13" fill="#F2E7CF" stroke="#261F1B" stroke-width="1.3"/>' +
         '<path d="M22,40 Q48,25 74,40 L64,28 Q48,20 32,28 Z" fill="#DC5E32" stroke="#261F1B" stroke-width="1.4" stroke-linejoin="round"/>' +
         '<line x1="48" y1="10" x2="48" y2="25" stroke="#D4A24C" stroke-width="2.2" stroke-linecap="round"/>' +
         '<circle cx="48" cy="11" r="2.5" fill="#E6B846"/>' +
       '</g>' +
       /* Sườn đồi cỏ xanh nắng ấm nhiều lớp */
       '<path d="M0,418 Q210,392 435,414 Q690,438 960,402 V540 H0 Z" fill="url(#ll2-sc-tt-hill1)"/>' +
       '<path d="M0,456 Q275,436 565,456 Q780,470 960,446 V540 H0 Z" fill="url(#ll2-sc-tt-hill2)"/>' +
       /* Biển gỗ mộc "TÂY THIÊN" cắm bên sườn cỏ phải */
       '<g transform="translate(626,396)">' +
         '<path d="M27,16 Q29,38 26,56" fill="none" stroke="#261F1B" stroke-width="5.8" stroke-linecap="round"/>' +
         '<path d="M27,16 Q29,38 26,56" fill="none" stroke="#7A5C3E" stroke-width="3.2" stroke-linecap="round"/>' +
         '<g transform="rotate(-4 30 22)">' +
           '<path d="M0,10 L56,9 L67,20 L56,30 L1,29 Z" fill="#D4A863" stroke="#261F1B" stroke-width="1.7" stroke-linejoin="round"/>' +
           '<text x="29" y="23.2" font-family="Arial,sans-serif" font-weight="800" font-size="8.4" fill="#261F1B" text-anchor="middle">TÂY THIÊN</text>' +
         '</g>' +
       '</g>' +
       /* Khóm cỏ cọ mực đặc trưng tiền cảnh poster (#365420 / #284216) */
       '<g stroke="#365420" stroke-width="2" fill="none" stroke-linecap="round" opacity=".88">' +
         '<path d="M18,538 Q26,512 42,498"/><path d="M30,538 Q40,516 58,504"/><path d="M46,538 Q58,520 74,510"/>' +
         '<path d="M98,538 Q108,518 124,509"/><path d="M112,538 Q126,522 142,516"/>' +
         '<path d="M562,536 Q555,512 542,502"/><path d="M574,536 Q576,514 588,504"/>' +
         '<path d="M768,538 Q760,514 748,504"/><path d="M782,538 Q786,515 798,506"/><path d="M886,538 Q878,514 866,502"/>' +
       '</g>' +
       '<g stroke="#284216" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".68">' +
         '<path d="M22,538 Q34,522 48,516"/><path d="M84,538 Q94,524 108,519"/><path d="M902,538 Q912,520 926,510"/>' +
       '</g>' +
       '</svg>'
});

/* Slide 4 · Kinh thư tản mác — trời xanh ngọc, mây trắng cuộn lớn & sườn đồi cỏ nắng sớm */
PX.def('canh-kinh-thu', {
  wPx: 960, hPx: 540,
  svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" width="100%" height="100%" preserveAspectRatio="none">' +
       '<defs>' +
       '<linearGradient id="ll2-sc-ck-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#7FBFBE"/><stop offset="56%" stop-color="#96CBC5"/><stop offset="100%" stop-color="#BCE0D9"/></linearGradient>' +
       '<linearGradient id="ll2-sc-ck-cl" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#F3F8F3"/><stop offset="68%" stop-color="#E9F3EB"/><stop offset="100%" stop-color="#D2E3DB"/></linearGradient>' +
       '<linearGradient id="ll2-sc-ck-hill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#BACD7C"/><stop offset="46%" stop-color="#95B34F"/><stop offset="100%" stop-color="#567935"/></linearGradient>' +
       '</defs>' +
       '<rect width="960" height="540" fill="url(#ll2-sc-ck-sky)"/>' +
       /* Mây trắng cuộn chéo làm nền sáng mềm cho cuộn kinh & đống hồ sơ */
       '<path d="M-20,382 C55,318 165,300 265,332 C340,248 455,212 565,244 C640,145 775,92 975,118 V445 H-20 Z" fill="url(#ll2-sc-ck-cl)"/>' +
       '<path d="M210,386 C315,326 435,310 555,334 C665,260 805,232 975,268 V450 H210 Z" fill="#D2E3DB" opacity=".76"/>' +
       '<path d="M510,418 C610,348 725,312 835,342 C895,312 935,316 965,338 V462 H510 Z" fill="#88A5A1" opacity=".72"/>' +
       /* Sườn đồi cỏ xanh nắng ấm */
       '<path d="M0,432 Q240,406 490,424 Q745,442 960,416 V540 H0 Z" fill="url(#ll2-sc-ck-hill)"/>' +
       '<path d="M0,472 Q280,454 575,470 Q795,482 960,462 V540 H0 Z" fill="#567935" opacity=".76"/>' +
       /* Nét cỏ cọ mực xanh đậm dọc sườn đồi */
       '<g stroke="#365420" stroke-width="1.9" fill="none" stroke-linecap="round" opacity=".88">' +
         '<path d="M26,536 Q34,514 48,504"/><path d="M40,536 Q52,518 68,510"/>' +
         '<path d="M310,476 Q304,454 296,445"/><path d="M318,476 Q322,452 331,444"/>' +
         '<path d="M446,478 Q440,456 432,448"/><path d="M456,478 Q461,458 469,449"/>' +
         '<path d="M876,536 Q868,514 856,504"/><path d="M892,536 Q898,516 912,506"/>' +
       '</g>' +
       '</svg>'
});

/* Slide 8 · Quote Vạn dặm đường xa — 3 lớp thảo nguyên & núi mờ Lãng Lãng cuộn parallax liền mạch */
PX.def('canh-len-duong', {
  wPx: 960, hPx: 540, basePx: 3.75,
  scrollSvg: function (r0, r1, w, h) {
    if (r0 <= 110) {
      return '<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '" viewBox="0 0 960 49" preserveAspectRatio="none">' +
        '<defs><linearGradient id="ll2-sc-ld-m1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#88A5A1"/><stop offset="72%" stop-color="#739391" stop-opacity=".86"/><stop offset="100%" stop-color="#BCE0D9" stop-opacity=".3"/></linearGradient></defs>' +
        '<path d="M0,34 C85,12 165,8 250,24 C340,38 410,10 500,14 C590,18 665,36 755,16 C835,2 900,18 960,34 V49 H0 Z" fill="url(#ll2-sc-ld-m1)"/>' +
        '<path d="M0,40 C125,26 215,24 320,36 C430,46 540,22 660,28 C780,35 875,26 960,40 V49 H0 Z" fill="#739391" opacity=".78"/>' +
        '</svg>';
    }
    if (r0 <= 122) {
      return '<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '" viewBox="0 0 960 30" preserveAspectRatio="none">' +
        '<defs><linearGradient id="ll2-sc-ld-g1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#BACD7C"/><stop offset="55%" stop-color="#95B34F"/><stop offset="100%" stop-color="#6F943E"/></linearGradient></defs>' +
        '<rect width="960" height="30" fill="#88A5A1" opacity=".35"/>' +
        '<path d="M0,10 C120,2 240,16 360,9 C480,2 600,16 720,9 C840,2 900,14 960,10 V30 H0 Z" fill="url(#ll2-sc-ld-g1)"/>' +
        '<path d="M0,20 C160,14 320,24 480,18 C640,12 800,24 960,20 V30 H0 Z" fill="#6F943E" opacity=".62"/>' +
        '<g stroke="#365420" stroke-width="1.4" fill="none" stroke-linecap="round" opacity=".7">' +
          '<path d="M180,14 L176,6 M184,14 L189,7 M540,12 L536,5 M544,12 L549,6 M812,13 L808,5"/>' +
        '</g>' +
        '</svg>';
    }
    return '<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '" viewBox="0 0 960 64" preserveAspectRatio="none">' +
      '<defs><linearGradient id="ll2-sc-ld-rd" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#95B34F"/><stop offset="42%" stop-color="#608639"/><stop offset="100%" stop-color="#567935"/></linearGradient></defs>' +
      '<rect width="960" height="10" fill="#6F943E"/>' +
      '<path d="M0,8 C120,5 240,12 360,8 C480,4 600,12 720,8 C840,4 900,11 960,8 V64 H0 Z" fill="url(#ll2-sc-ld-rd)"/>' +
      /* Lối mòn đất thảo nguyên nhẹ nằm giữa thảm cỏ */
      '<path d="M0,34 Q240,29 480,34 Q720,39 960,34 V49 Q720,54 480,49 Q240,44 0,49 Z" fill="#C9AD6E" opacity=".48"/>' +
      '<g stroke="#365420" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".82">' +
        '<path d="M72,58 L66,44 M78,58 L84,45 M286,60 L280,47 M292,60 L299,48 M544,58 L538,44 M552,58 L558,46 M822,59 L816,45 M830,59 L836,47"/>' +
      '</g>' +
      '<rect y="56" width="960" height="8" fill="#365420" opacity=".38"/>' +
      '</svg>';
  }
});
