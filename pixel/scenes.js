/* Cảnh nền gouache ban ngày đồng bộ bức ảnh poster "Tiểu Yêu Quái Núi Lãng Lãng":
   bầu trời xanh ngọc (#7FBFBE → #96CBC5 → #BCE0D9), khối mây trắng cuộn lớn (#F3F8F3 / #D2E3DB / #ACC8C2),
   rặng núi xa mờ sương (#88A5A1 / #739391), đồi cỏ xanh nắng ấm (#BACD7C → #95B34F → #567935) điểm nét cỏ cọ mực (#365420). */

/* Helper tạo chim bạch hạc Tây Du lượn vỗ cánh mượt (chỉ dùng nội bộ trong scenes.js) */
function ll2Crane(xOff, yOff, scale, dur, del, flap, wdel) {
  return '<g transform="translate(0,' + yOff + ')">' +
    '<g class="crane-glide" style="--dur:' + dur + 's;--del:' + del + 's">' +
      '<g transform="translate(' + xOff + ',0) scale(' + scale + ')">' +
        '<path d="M-15,1 Q-5,-2 6,0 Q13,1 18,3 Q11,4 3,3 Q-6,3 -15,1 Z" fill="#FFFDF6" stroke="#2D423E" stroke-width=".9" stroke-linejoin="round"/>' +
        '<path d="M-15,1 L-21,0" stroke="#C65C34" stroke-width="1.2" stroke-linecap="round"/>' +
        '<circle cx="-12.5" cy=".2" r="1.2" fill="#C65C34"/>' +
        '<g class="crane-wing" style="--flap:' + flap + 's;--wdel:' + wdel + 's">' +
          '<path d="M-3,0 Q3,-11 13,-13 Q9,-5 4,0 Z" fill="#F3F8F3" stroke="#2D423E" stroke-width=".85" stroke-linejoin="round"/>' +
          '<path d="M9,-10 L13,-13 L11,-7 Z" fill="#2D423E"/>' +
        '</g>' +
      '</g>' +
    '</g>' +
  '</g>';
}

/* Helper tạo lá bay theo luồng gió */
function ll2Leaf(y, cls, dur, del, fl, fldel, sc, fill, stroke, vein) {
  return '<g transform="translate(0,' + y + ')">' +
    '<g class="leaf-stream' + (cls ? ' ' + cls : '') + '" style="--dur:' + dur + 's;--del:' + del + 's">' +
      '<g class="leaf-flutter" style="--fl:' + fl + 's;--del:' + fldel + 's">' +
        '<g transform="scale(' + sc + ')">' +
          '<path d="M-8.5,1.0 C-4.8,-5.2 2.4,-5.4 8.5,-0.5 C4.2,5.0 -3.2,4.8 -8.5,1.0 Z" fill="' + fill + '" stroke="' + stroke + '" stroke-width=".85"/>' +
          '<path d="M-10.6,2.1 Q-2.2,-0.4 6.8,-0.4" fill="none" stroke="' + vein + '" stroke-width=".68" stroke-linecap="round"/>' +
        '</g>' +
      '</g>' +
    '</g>' +
  '</g>';
}

/* Helper tạo hạt nắng vàng lơ lửng */
function ll2Mote(cx, cy, r, dur, del, dx, dy) {
  return '<circle class="mote-float" cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#FFF6C4" ' +
    'style="--dur:' + dur + 's;--del:' + del + 's;--dx:' + dx + 'px;--dy:' + dy + 'px;--dx2:' + (dx * 1.7) + 'px;--dy2:' + (dy * 1.75) + 'px"/>';
}

/* Helper tạo cây tùng núi Lãng Lãng cách điệu (dùng trong cảnh tĩnh & tile parallax) */
function ll2Pine(x, y, sc, sway) {
  var body =
    '<path d="M0,48 Q-3,30 1,18 Q4,10 0,3" fill="none" stroke="#261F1B" stroke-width="5.6" stroke-linecap="round"/>' +
    '<path d="M0,48 Q-3,30 1,18 Q4,10 0,3" fill="none" stroke="#7A5B3E" stroke-width="3.2" stroke-linecap="round"/>' +
    '<path d="M0,26 Q-12,22 -18,24 M1,18 Q13,14 20,16" fill="none" stroke="#261F1B" stroke-width="2.4" stroke-linecap="round"/>' +
    '<ellipse cx="-16" cy="21" rx="14" ry="6.2" fill="#3F692A" stroke="#233C15" stroke-width="1.3"/>' +
    '<ellipse cx="-17" cy="19.5" rx="9" ry="3.2" fill="#63913A" opacity=".82"/>' +
    '<ellipse cx="17" cy="14" rx="14" ry="6.2" fill="#3F692A" stroke="#233C15" stroke-width="1.3"/>' +
    '<ellipse cx="16" cy="12.5" rx="9" ry="3.2" fill="#6D9B41" opacity=".82"/>' +
    '<ellipse cx="1" cy="4" rx="18" ry="7.8" fill="#46722E" stroke="#233C15" stroke-width="1.4"/>' +
    '<ellipse cx="-1" cy="1.8" rx="12" ry="4" fill="#7CA84B" opacity=".85"/>';
  return '<g transform="translate(' + x + ',' + y + ') scale(' + sc + ')">' +
    (sway ? '<g class="tree-sway">' + body + '</g>' : body) +
  '</g>';
}

/* Slide 3 · Quote Kinh thư tuy nhiều — thảo nguyên nắng sớm, tia nắng mềm, hạc trắng, thác núi & cổ sát Tây Thiên */
PX.def('canh-tay-tien', {
  wPx: 960, hPx: 540,
  svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" width="100%" height="100%" preserveAspectRatio="none">' +
       '<defs>' +
       '<linearGradient id="ll2-sc-tt-sky" x1="0" y1="0" x2="0" y2="1">' +
         '<stop offset="0%" stop-color="#74B8BA"/><stop offset="28%" stop-color="#7FBFBE"/>' +
         '<stop offset="68%" stop-color="#A6D4CC"/><stop offset="100%" stop-color="#D9ECE2"/>' +
       '</linearGradient>' +
       '<radialGradient id="ll2-sc-tt-sun" cx="50%" cy="50%" r="50%">' +
         '<stop offset="0%" stop-color="#FFFDF2" stop-opacity=".96"/>' +
         '<stop offset="28%" stop-color="#FFE99B" stop-opacity=".68"/>' +
         '<stop offset="64%" stop-color="#FFE694" stop-opacity=".22"/>' +
         '<stop offset="100%" stop-color="#FFE694" stop-opacity="0"/>' +
       '</radialGradient>' +
       '<linearGradient id="ll2-sc-tt-ray" x1="1" y1="0" x2="0" y2="1">' +
         '<stop offset="0%" stop-color="#FFF8D2" stop-opacity=".34"/>' +
         '<stop offset="56%" stop-color="#FFF5C2" stop-opacity=".12"/>' +
         '<stop offset="100%" stop-color="#FFF5C2" stop-opacity="0"/>' +
       '</linearGradient>' +
       '<filter id="ll2-sc-tt-blur" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="7"/></filter>' +
       '<linearGradient id="ll2-sc-tt-cl" x1="0" y1="0" x2="0" y2="1">' +
         '<stop offset="0%" stop-color="#FFFDF6"/><stop offset="22%" stop-color="#F3F8F3"/>' +
         '<stop offset="68%" stop-color="#E6F1EA"/><stop offset="100%" stop-color="#D2E3DB"/>' +
       '</linearGradient>' +
       '<linearGradient id="ll2-sc-tt-m0" x1="0" y1="0" x2="0" y2="1">' +
         '<stop offset="0%" stop-color="#A5C2BD"/><stop offset="78%" stop-color="#8FAEA9" stop-opacity=".84"/>' +
         '<stop offset="100%" stop-color="#C8E1D9" stop-opacity=".2"/>' +
       '</linearGradient>' +
       '<linearGradient id="ll2-sc-tt-m1" x1="0" y1="0" x2="0" y2="1">' +
         '<stop offset="0%" stop-color="#88A5A1"/><stop offset="66%" stop-color="#6A8B89" stop-opacity=".94"/>' +
         '<stop offset="100%" stop-color="#5E7E7C" stop-opacity=".9"/>' +
       '</linearGradient>' +
       '<linearGradient id="ll2-sc-tt-mhi" x1="0" y1="0" x2="1" y2="1">' +
         '<stop offset="0%" stop-color="#D5EAE4" stop-opacity=".42"/>' +
         '<stop offset="70%" stop-color="#B5D3CC" stop-opacity=".12"/>' +
         '<stop offset="100%" stop-color="#B5D3CC" stop-opacity="0"/>' +
       '</linearGradient>' +
       '<linearGradient id="ll2-sc-tt-mist" x1="0" y1="0" x2="0" y2="1">' +
         '<stop offset="0%" stop-color="#F6FBF7" stop-opacity=".76"/>' +
         '<stop offset="60%" stop-color="#E3F0EA" stop-opacity=".36"/>' +
         '<stop offset="100%" stop-color="#E3F0EA" stop-opacity="0"/>' +
       '</linearGradient>' +
       '<radialGradient id="ll2-sc-tt-aura" cx="50%" cy="50%" r="50%">' +
         '<stop offset="0%" stop-color="#FFF2B2" stop-opacity=".74"/>' +
         '<stop offset="52%" stop-color="#F6CF65" stop-opacity=".24"/>' +
         '<stop offset="100%" stop-color="#F6CF65" stop-opacity="0"/>' +
       '</radialGradient>' +
       '<linearGradient id="ll2-sc-tt-hill0" x1="0" y1="0" x2="0" y2="1">' +
         '<stop offset="0%" stop-color="#CADB8C"/><stop offset="100%" stop-color="#98B652"/>' +
       '</linearGradient>' +
       '<linearGradient id="ll2-sc-tt-hill1" x1="0" y1="0" x2="0" y2="1">' +
         '<stop offset="0%" stop-color="#BACD7C"/><stop offset="48%" stop-color="#95B34F"/><stop offset="100%" stop-color="#608639"/>' +
       '</linearGradient>' +
       '<linearGradient id="ll2-sc-tt-hill2" x1="0" y1="0" x2="0" y2="1">' +
         '<stop offset="0%" stop-color="#95B34F"/><stop offset="55%" stop-color="#6A913C"/><stop offset="100%" stop-color="#567935"/>' +
       '</linearGradient>' +
       '<linearGradient id="ll2-sc-tt-path" x1="0" y1="0" x2="1" y2="0">' +
         '<stop offset="0%" stop-color="#DFC484" stop-opacity="0"/>' +
         '<stop offset="18%" stop-color="#DFC484" stop-opacity=".86"/>' +
         '<stop offset="72%" stop-color="#D1B270" stop-opacity=".76"/>' +
         '<stop offset="100%" stop-color="#C5A664" stop-opacity=".18"/>' +
       '</linearGradient>' +
       '</defs>' +

       /* 1. Bầu trời nắng sớm & vầng dương bình minh lộ sáng rực trên biển mây góc phải */
       '<rect width="960" height="540" fill="url(#ll2-sc-tt-sky)"/>' +
       '<g class="sun-halo" style="--dur:5.6s">' +
         '<circle cx="880" cy="68" r="118" fill="url(#ll2-sc-tt-sun)"/>' +
         '<circle cx="880" cy="68" r="23" fill="#FFFDF0" opacity=".94"/>' +
       '</g>' +

       /* 2. Khối mây trắng cuộn chéo gouache nhiều tầng sáng - tối (hạ mềm góc phải để lộ mặt trời sớm) */
       '<path d="M-20,395 C30,335 125,310 215,342 C255,270 335,235 415,245 C450,158 538,112 632,126 C704,76 815,82 975,112 V445 H-20 Z" fill="url(#ll2-sc-tt-cl)"/>' +
       '<path d="M220,338 C266,278 340,250 416,258 C454,174 540,128 634,140 C708,94 816,96 975,126 V154 C824,126 714,124 640,168 C548,154 468,198 428,280 C354,272 282,298 220,338 Z" fill="#FFFDF6" opacity=".64"/>' +
       '<path d="M70,436 C155,338 280,318 370,348 C430,272 525,240 618,262 C685,194 815,174 975,208 V445 H70 Z" fill="#D2E3DB" opacity=".76"/>' +
       '<path d="M380,436 C475,326 605,295 725,318 C805,268 895,258 975,286 V445 H380 Z" fill="#ACC8C2" opacity=".52"/>' +

       /* Tia nắng sớm mềm mịn xuyên qua mây xuống cổ sát Tây Thiên */
       '<g filter="url(#ll2-sc-tt-blur)" aria-hidden="true">' +
         '<polygon class="sun-ray" style="--dur:6.4s;--del:0s" points="884,54 934,82 652,438 548,426" fill="url(#ll2-sc-tt-ray)"/>' +
         '<polygon class="sun-ray" style="--dur:7.2s;--del:-2.1s" points="866,64 904,88 504,428 430,418" fill="url(#ll2-sc-tt-ray)"/>' +
         '<polygon class="sun-ray" style="--dur:6.8s;--del:-4.0s" points="898,74 964,108 864,430 762,432" fill="url(#ll2-sc-tt-ray)"/>' +
       '</g>' +

       /* 3. Cụm mây trôi nhẹ tầng trời cao bên trái + đàn bạch hạc bay về Tây Thiên */
       '<g class="anim drift" style="--t:11s;--dx:14px" opacity=".88">' +
         '<path d="M45,76 C75,54 118,52 148,66 C178,44 226,46 254,68 C280,62 308,72 320,86 C266,94 182,94 108,92 C72,91 52,85 45,76 Z" fill="#F3F8F3"/>' +
       '</g>' +
       '<g aria-hidden="true">' +
         ll2Crane(0, 166, .74, 24, -7.2, .92, 0) +
         ll2Crane(30, 180, .62, 24, -7.8, .98, -.32) +
         ll2Crane(58, 160, .54, 24, -8.4, .88, -.64) +
         ll2Crane(-18, 204, .48, 29, -15.5, 1.04, -.2) +
       '</g>' +

       /* 4. Rặng núi đá vôi nhiều tầng xa - gần + thác bạc chảy xuống thung lũng */
       '<path d="M446,436 C495,334 544,248 594,258 C638,268 674,328 724,296 C784,256 840,184 894,194 C930,200 948,228 965,248 V452 H446 Z" fill="url(#ll2-sc-tt-m0)"/>' +
       '<path d="M518,444 C590,342 652,298 726,326 C776,246 842,226 908,252 C934,264 952,254 965,268 V456 H518 Z" fill="url(#ll2-sc-tt-m1)"/>' +
       /* Mảng sáng gouache mềm mại men theo sống núi hướng mặt trời */
       '<path d="M594,258 C624,268 648,302 674,344 C644,352 618,334 602,300 C594,282 590,268 594,258 Z" fill="url(#ll2-sc-tt-mhi)"/>' +
       '<path d="M894,194 C924,202 946,232 965,256 L934,274 C912,248 898,218 894,194 Z" fill="url(#ll2-sc-tt-mhi)"/>' +
       /* Mỏm núi đá vững nâng đỡ chân cổ sát Tây Thiên (chân hòa mượt xuống sườn núi) */
       '<path d="M718,412 C730,350 754,288 796,278 C836,270 868,298 906,358 L924,412 Z" fill="url(#ll2-sc-tt-m1)"/>' +
       /* Thác bạc chảy liên tục + bọt sương dưới chân thác */
       '<g aria-hidden="true">' +
         '<path d="M862,292 Q868,334 858,386" fill="none" stroke="#E4F4F0" stroke-width="6.5" stroke-linecap="round" opacity=".54"/>' +
         '<path class="waterfall-flow" style="--dur:1.35s" d="M862,292 Q868,334 858,386" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" opacity=".92"/>' +
         '<path class="waterfall-flow" style="--dur:1.65s;--del:-.5s" d="M866,296 Q871,338 862,386" fill="none" stroke="#D9F0EC" stroke-width="1.4" stroke-linecap="round" opacity=".8"/>' +
         '<g class="wf-foam">' +
           '<ellipse cx="858" cy="390" rx="18" ry="6.5" fill="#F3FBF8" opacity=".84"/>' +
           '<ellipse cx="846" cy="392" rx="10" ry="4.5" fill="#FFFFFF" opacity=".7"/>' +
         '</g>' +
       '</g>' +

       /* 5. Cổ sát Tây Thiên linh thiêng: hào quang vàng, bậc đá hành hương, đèn lồng đung đưa & thông cổ thụ */
       '<g transform="translate(752,182)">' +
         '<circle class="sun-halo" style="--dur:4.8s" cx="48" cy="64" r="66" fill="url(#ll2-sc-tt-aura)"/>' +
         /* Bậc đá uốn lượn lên chùa nối liền lối mòn dưới thung lũng */
         '<path d="M44,114 C34,132 14,142 6,162 C0,178 -14,204 -24,228" fill="none" stroke="#E5D7B6" stroke-width="7.2" stroke-linecap="round" opacity=".78"/>' +
         '<path d="M44,114 C34,132 14,142 6,162 C0,178 -14,204 -24,228" fill="none" stroke="#7A6B52" stroke-width="1.2" stroke-dasharray="3 4" opacity=".58"/>' +
         /* Thông cổ thụ ôm hai bên cổng chùa */
         ll2Pine(-2, 74, .68, true) +
         ll2Pine(98, 78, .62, true) +
         /* Nền đá cổ sát */
         '<path d="M18,104 H78 L86,118 H10 Z" fill="#5D7470" stroke="#261F1B" stroke-width="1.3" stroke-linejoin="round"/>' +
         '<path d="M22,107 H74" stroke="#A6BAB4" stroke-width="1.4" opacity=".65"/>' +
         /* Tầng 1 */
         '<rect x="24" y="84" width="48" height="20" fill="#F2E7CF" stroke="#261F1B" stroke-width="1.5"/>' +
         '<path d="M43,104 V92 Q48,88 53,92 V104 Z" fill="#782E1B" stroke="#261F1B" stroke-width="1.1"/>' +
         '<rect x="31" y="90" width="6" height="8" rx="1" fill="#FFE694" stroke="#261F1B" stroke-width=".9"/>' +
         '<rect x="59" y="90" width="6" height="8" rx="1" fill="#FFE694" stroke="#261F1B" stroke-width=".9"/>' +
         '<path d="M6,87 Q48,72 90,87 L79,73 Q48,66 17,73 Z" fill="#C65C34" stroke="#261F1B" stroke-width="1.5" stroke-linejoin="round"/>' +
         /* Hai đèn lồng đỏ đung đưa dưới mái tầng 1 */
         '<g transform="translate(15,86)"><g class="lantern-sway" style="--dur:2.9s"><line x1="0" y1="0" x2="0" y2="4" stroke="#261F1B" stroke-width="1"/><ellipse cx="0" cy="7.5" rx="3.4" ry="4.4" fill="#DC4A2B" stroke="#261F1B" stroke-width="1"/><circle cx="0" cy="7.5" r="1.4" fill="#FFE896"/></g></g>' +
         '<g transform="translate(81,86)"><g class="lantern-sway" style="--dur:3.3s;--del:-1.2s"><line x1="0" y1="0" x2="0" y2="4" stroke="#261F1B" stroke-width="1"/><ellipse cx="0" cy="7.5" rx="3.4" ry="4.4" fill="#DC4A2B" stroke="#261F1B" stroke-width="1"/><circle cx="0" cy="7.5" r="1.4" fill="#FFE896"/></g></g>' +
         /* Tầng 2 */
         '<rect x="30" y="59" width="36" height="16" fill="#F2E7CF" stroke="#261F1B" stroke-width="1.4"/>' +
         '<rect x="44" y="63" width="8" height="8" rx="1" fill="#FFE694" stroke="#261F1B" stroke-width=".9"/>' +
         '<path d="M13,62 Q48,47 83,62 L73,49 Q48,42 23,49 Z" fill="#C65C34" stroke="#261F1B" stroke-width="1.4" stroke-linejoin="round"/>' +
         /* Tầng 3 & đỉnh tháp hoa sen vàng */
         '<rect x="35" y="37" width="26" height="14" fill="#F2E7CF" stroke="#261F1B" stroke-width="1.3"/>' +
         '<circle cx="48" cy="44" r="3.2" fill="#FFE694" stroke="#261F1B" stroke-width=".9"/>' +
         '<path d="M19,40 Q48,23 77,40 L66,27 Q48,18 30,27 Z" fill="#DC5E32" stroke="#261F1B" stroke-width="1.4" stroke-linejoin="round"/>' +
         '<line x1="48" y1="7" x2="48" y2="23" stroke="#D4A24C" stroke-width="2.4" stroke-linecap="round"/>' +
         '<circle cx="48" cy="9" r="3" fill="#F4C74E" stroke="#7A4C10" stroke-width=".8"/>' +
         '<circle cx="48" cy="15" r="2" fill="#FFE694"/>' +
       '</g>' +

       /* 6. Dải sương mù thung lũng trôi chậm giữa núi và thảo nguyên */
       '<g aria-hidden="true">' +
         '<g class="mist-drift" style="--dur:15s;--mx0:-24px;--mx1:24px;--mo0:.56;--mo1:.86">' +
           '<path d="M390,418 C465,382 565,378 654,398 C735,368 840,370 960,394 V440 H390 Z" fill="url(#ll2-sc-tt-mist)"/>' +
         '</g>' +
         '<g class="mist-drift" style="--dur:19s;--del:-7s;--mx0:20px;--mx1:-22px;--mo0:.38;--mo1:.68">' +
           '<path d="M480,432 C565,402 678,396 780,416 C855,394 920,396 980,412 V448 H480 Z" fill="#F3F8F3" opacity=".56"/>' +
         '</g>' +
       '</g>' +

       /* 7. Sườn đồi thảo nguyên nhiều tầng & lối mòn hành hương về Tây Thiên */
       '<path d="M0,410 Q180,384 378,406 Q620,430 960,392 V540 H0 Z" fill="url(#ll2-sc-tt-hill0)"/>' +
       '<path d="M0,420 Q215,396 442,418 Q695,440 960,404 V540 H0 Z" fill="url(#ll2-sc-tt-hill1)"/>' +
       /* Lối mòn đất vàng uốn lượn tự nhiên từ đoàn thỉnh kinh qua biển TÂY THIÊN nối chân bậc đá */
       '<path d="M424,496 C496,478 564,458 626,442 C676,429 708,421 730,410 L740,414 C716,428 684,440 640,456 C578,478 514,502 444,522 Z" fill="url(#ll2-sc-tt-path)"/>' +
       '<path d="M474,492 C536,476 594,456 654,438" fill="none" stroke="#F4E4B4" stroke-width="1.5" opacity=".56"/>' +
       '<path d="M0,458 Q275,438 565,458 Q780,472 960,448 V540 H0 Z" fill="url(#ll2-sc-tt-hill2)"/>' +

       /* Đèn đá cổ bên lối mòn + biển gỗ TÂY THIÊN + cây tùng già khung phải */
       '<g transform="translate(574,404)" opacity=".94">' +
         '<ellipse cx="14" cy="36" rx="11" ry="2.6" fill="#284216" opacity=".26"/>' +
         '<path d="M7,30 H21 L23,36 H5 Z" fill="#8C978E" stroke="#261F1B" stroke-width="1.2"/>' +
         '<rect x="11" y="18" width="6" height="12" fill="#A6B0A6" stroke="#261F1B" stroke-width="1.2"/>' +
         '<rect x="8.5" y="10" width="11" height="8" rx="1" fill="#FFE79A" stroke="#261F1B" stroke-width="1.2"/>' +
         '<path d="M3,11 Q14,3 25,11 L21,7 Q14,4 7,7 Z" fill="#7D897F" stroke="#261F1B" stroke-width="1.2" stroke-linejoin="round"/>' +
       '</g>' +
       '<g transform="translate(626,396)">' +
         '<ellipse cx="27" cy="56" rx="12" ry="3.2" fill="#284216" opacity=".28"/>' +
         '<path d="M27,16 Q29,38 26,56" fill="none" stroke="#261F1B" stroke-width="5.8" stroke-linecap="round"/>' +
         '<path d="M27,16 Q29,38 26,56" fill="none" stroke="#7A5C3E" stroke-width="3.2" stroke-linecap="round"/>' +
         '<g transform="rotate(-4 30 22)">' +
           '<path d="M0,10 L56,9 L67,20 L56,30 L1,29 Z" fill="#D4A863" stroke="#261F1B" stroke-width="1.7" stroke-linejoin="round"/>' +
           '<text x="29" y="23.2" font-family="Arial,sans-serif" font-weight="800" font-size="8.4" fill="#261F1B" text-anchor="middle">TÂY THIÊN</text>' +
         '</g>' +
       '</g>' +
       ll2Pine(932, 372, 1.68, true) +

       /* 8. Khóm cỏ cọ mực tiền cảnh đung đưa theo sóng gió + điểm hoa dại thảo nguyên */
       '<g fill="none" stroke-linecap="round">' +
         '<g class="grass-a">' +
           '<path d="M18,538 Q26,512 42,498" stroke="#365420" stroke-width="2" opacity=".88"/>' +
           '<path d="M22,538 Q34,522 48,516" stroke="#284216" stroke-width="1.6" opacity=".68"/>' +
           '<path d="M30,538 Q40,516 58,504" stroke="#365420" stroke-width="2" opacity=".88"/>' +
           '<path d="M46,538 Q58,520 74,510" stroke="#365420" stroke-width="2" opacity=".88"/>' +
           '<circle cx="43" cy="498" r="2.5" fill="#F7D560" stroke="none"/>' +
           '<circle cx="59" cy="505" r="2.2" fill="#FFF6DB" stroke="none"/>' +
         '</g>' +
         '<g class="grass-b">' +
           '<path d="M84,538 Q94,524 108,519" stroke="#284216" stroke-width="1.6" opacity=".68"/>' +
           '<path d="M98,538 Q108,518 124,509" stroke="#365420" stroke-width="2" opacity=".88"/>' +
           '<path d="M112,538 Q126,522 142,516" stroke="#365420" stroke-width="2" opacity=".88"/>' +
           '<circle cx="124" cy="509" r="2.3" fill="#E36C3E" stroke="none"/>' +
         '</g>' +
         '<g class="grass-c">' +
           '<path d="M558,536 Q551,512 538,500" stroke="#365420" stroke-width="2" opacity=".88"/>' +
           '<path d="M570,536 Q574,514 586,504" stroke="#365420" stroke-width="2" opacity=".88"/>' +
           '<circle cx="538" cy="500" r="2.4" fill="#F7D560" stroke="none"/>' +
         '</g>' +
         '<g class="grass-a">' +
           '<path d="M764,538 Q756,512 744,502" stroke="#365420" stroke-width="2" opacity=".88"/>' +
           '<path d="M778,538 Q782,514 795,504" stroke="#365420" stroke-width="2" opacity=".88"/>' +
           '<circle cx="795" cy="504" r="2.4" fill="#FFF6DB" stroke="none"/>' +
         '</g>' +
         '<g class="grass-b">' +
           '<path d="M882,538 Q874,512 862,500" stroke="#365420" stroke-width="2" opacity=".88"/>' +
           '<path d="M898,538 Q908,518 924,508" stroke="#284216" stroke-width="1.7" opacity=".76"/>' +
           '<circle cx="862" cy="500" r="2.5" fill="#E36C3E" stroke="none"/>' +
           '<circle cx="924" cy="508" r="2.3" fill="#F7D560" stroke="none"/>' +
         '</g>' +
       '</g>' +

       /* 9. Hạt nắng vàng lơ lửng & lá thảo nguyên bay theo gió (dưới vùng quote y > 235) */
       '<g aria-hidden="true">' +
         ll2Mote(512, 342, 2.2, 6.2, -.8, 14, -18) +
         ll2Mote(648, 294, 2.6, 7.4, -2.5, 18, -16) +
         ll2Mote(728, 368, 2.0, 5.8, -4.1, 12, -20) +
         ll2Mote(834, 336, 2.5, 6.9, -1.6, 16, -18) +
         ll2Mote(422, 396, 2.1, 7.2, -3.4, 15, -14) +
         ll2Mote(168, 434, 1.9, 6.6, -5.0, 14, -16) +
         ll2Leaf(264, '', 12.2, -1.4, 2.2, -.5, .92, '#6E9B3B', '#284216', '#CFE396') +
         ll2Leaf(316, 'path-b', 11.0, -4.8, 2.0, -1.1, .88, '#D4A853', '#4A3410', '#F8E2A6') +
         ll2Leaf(378, 'path-c', 13.0, -8.1, 2.4, -.3, .96, '#8BB54E', '#284216', '#E0F0AE') +
         ll2Leaf(440, '', 10.6, -6.2, 1.95, -.8, .90, '#6E9B3B', '#284216', '#CFE396') +
         ll2Leaf(486, 'path-b', 12.0, -2.9, 2.3, -1.4, 1.02, '#D4A853', '#4A3410', '#F8E2A6') +
       '</g>' +
       '</svg>'
});

/* Slide 4 · Kinh thư tản mác — thung lũng sương sớm, sông ngọc, Tàng Kinh Các trên núi xa & trang kinh thư bay tản mác */
PX.def('canh-kinh-thu', {
  wPx: 960, hPx: 540,
  svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" width="100%" height="100%" preserveAspectRatio="none">' +
       '<defs>' +
       '<linearGradient id="ll2-sc-ck-sky" x1="0" y1="0" x2="0" y2="1">' +
         '<stop offset="0%" stop-color="#74B8BA"/><stop offset="30%" stop-color="#7FBFBE"/>' +
         '<stop offset="68%" stop-color="#A6D4CC"/><stop offset="100%" stop-color="#D9ECE2"/>' +
       '</linearGradient>' +
       '<radialGradient id="ll2-sc-ck-sun" cx="50%" cy="50%" r="50%">' +
         '<stop offset="0%" stop-color="#FFFDF2" stop-opacity=".95"/>' +
         '<stop offset="30%" stop-color="#FFE99B" stop-opacity=".64"/>' +
         '<stop offset="68%" stop-color="#FFE694" stop-opacity=".18"/>' +
         '<stop offset="100%" stop-color="#FFE694" stop-opacity="0"/>' +
       '</radialGradient>' +
       '<linearGradient id="ll2-sc-ck-ray" x1="1" y1="0" x2="0" y2="1">' +
         '<stop offset="0%" stop-color="#FFF8D2" stop-opacity=".32"/>' +
         '<stop offset="60%" stop-color="#FFF5C2" stop-opacity=".10"/>' +
         '<stop offset="100%" stop-color="#FFF5C2" stop-opacity="0"/>' +
       '</linearGradient>' +
       '<filter id="ll2-sc-ck-blur" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="7"/></filter>' +
       '<linearGradient id="ll2-sc-ck-cl" x1="0" y1="0" x2="0" y2="1">' +
         '<stop offset="0%" stop-color="#FFFDF6"/><stop offset="22%" stop-color="#F3F8F3"/>' +
         '<stop offset="68%" stop-color="#E7F2EB"/><stop offset="100%" stop-color="#D2E3DB"/>' +
       '</linearGradient>' +
       '<linearGradient id="ll2-sc-ck-m1" x1="0" y1="0" x2="0" y2="1">' +
         '<stop offset="0%" stop-color="#88A5A1"/><stop offset="72%" stop-color="#6F8F8C" stop-opacity=".9"/>' +
         '<stop offset="100%" stop-color="#B9D6CE" stop-opacity=".22"/>' +
       '</linearGradient>' +
       '<linearGradient id="ll2-sc-ck-riv" x1="0" y1="0" x2="1" y2="0">' +
         '<stop offset="0%" stop-color="#9BD6D2" stop-opacity="0"/>' +
         '<stop offset="22%" stop-color="#B8E5E0" stop-opacity=".86"/>' +
         '<stop offset="56%" stop-color="#EAF9F6" stop-opacity=".94"/>' +
         '<stop offset="86%" stop-color="#98D2CC" stop-opacity=".78"/>' +
         '<stop offset="100%" stop-color="#98D2CC" stop-opacity="0"/>' +
       '</linearGradient>' +
       '<linearGradient id="ll2-sc-ck-path" x1="0" y1="0" x2="1" y2="0">' +
         '<stop offset="0%" stop-color="#D4B777" stop-opacity="0"/>' +
         '<stop offset="20%" stop-color="#D4B777" stop-opacity=".46"/>' +
         '<stop offset="80%" stop-color="#D4B777" stop-opacity=".46"/>' +
         '<stop offset="100%" stop-color="#D4B777" stop-opacity="0"/>' +
       '</linearGradient>' +
       '<linearGradient id="ll2-sc-ck-hill" x1="0" y1="0" x2="0" y2="1">' +
         '<stop offset="0%" stop-color="#BACD7C"/><stop offset="46%" stop-color="#95B34F"/><stop offset="100%" stop-color="#567935"/>' +
       '</linearGradient>' +
       '<linearGradient id="ll2-sc-ck-mist" x1="0" y1="0" x2="0" y2="1">' +
         '<stop offset="0%" stop-color="#F5FBF6" stop-opacity=".72"/>' +
         '<stop offset="100%" stop-color="#E3F0EA" stop-opacity="0"/>' +
       '</linearGradient>' +
       '</defs>' +

       /* 1. Bầu trời nắng sớm, mặt trời góc phải & tia sáng mềm mịn */
       '<rect width="960" height="540" fill="url(#ll2-sc-ck-sky)"/>' +
       '<g class="sun-halo" style="--dur:5.8s">' +
         '<circle cx="886" cy="72" r="108" fill="url(#ll2-sc-ck-sun)"/>' +
         '<circle cx="886" cy="72" r="21" fill="#FFFDF0" opacity=".92"/>' +
       '</g>' +

       /* 2. Mây trắng cuộn chéo làm nền sáng mềm cho cuộn kinh & đống hồ sơ */
       '<path d="M-20,382 C55,318 165,300 265,332 C340,248 455,212 565,244 C640,145 775,92 975,118 V445 H-20 Z" fill="url(#ll2-sc-ck-cl)"/>' +
       '<path d="M150,444 C270,336 420,310 555,334 C665,260 805,232 975,268 V450 H150 Z" fill="#D2E3DB" opacity=".76"/>' +
       '<g filter="url(#ll2-sc-ck-blur)" aria-hidden="true">' +
         '<polygon class="sun-ray" style="--dur:6.8s;--del:-1s" points="886,58 946,92 678,434 590,424" fill="url(#ll2-sc-ck-ray)"/>' +
         '<polygon class="sun-ray" style="--dur:7.5s;--del:-3.2s" points="866,68 908,96 516,426 440,418" fill="url(#ll2-sc-ck-ray)"/>' +
       '</g>' +

       /* Bạch hạc lượn cao góc trời phải (ngoài vùng cuộn kinh) */
       '<g aria-hidden="true">' +
         ll2Crane(0, 96, .58, 25, -4.5, .94, 0) +
         ll2Crane(28, 112, .48, 25, -5.2, 1.0, -.36) +
         ll2Crane(54, 98, .44, 25, -5.8, .9, -.7) +
       '</g>' +

       /* 3. Rặng núi mờ sương + đỉnh đá nâng đỡ lầu Tàng Kinh Các Đông Thổ vững chãi */
       '<path d="M446,448 C535,342 630,278 720,308 C754,242 786,204 824,204 C862,204 904,234 965,264 V462 H446 Z" fill="#A5C2BD" opacity=".82"/>' +
       '<path d="M490,444 C598,350 720,312 835,342 C895,312 935,316 965,338 V462 H490 Z" fill="url(#ll2-sc-ck-m1)"/>' +
       /* Lầu Tàng Kinh Các tọa vững trên đỉnh núi đá (x≈796, y≈164..208) kèm tùng nhỏ bên cạnh */
       '<g transform="translate(790,162) scale(.78)" opacity=".92">' +
         '<path d="M6,56 H58 L64,64 H0 Z" fill="#5D7470" stroke="#261F1B" stroke-width="1.2"/>' +
         ll2Pine(-2, 22, .46, false) +
         '<rect x="14" y="42" width="36" height="14" fill="#F2E7CF" stroke="#261F1B" stroke-width="1.3"/>' +
         '<rect x="28" y="46" width="8" height="10" fill="#782E1B" stroke="#261F1B" stroke-width="1"/>' +
         '<path d="M4,44 Q32,34 60,44 L52,34 Q32,29 12,34 Z" fill="#C65C34" stroke="#261F1B" stroke-width="1.3" stroke-linejoin="round"/>' +
         '<rect x="19" y="24" width="26" height="11" fill="#F2E7CF" stroke="#261F1B" stroke-width="1.2"/>' +
         '<rect x="29" y="27" width="6" height="6" fill="#FFE694" stroke="#261F1B" stroke-width=".8"/>' +
         '<path d="M10,26 Q32,16 54,26 L46,17 Q32,12 18,17 Z" fill="#DC5E32" stroke="#261F1B" stroke-width="1.2" stroke-linejoin="round"/>' +
         '<line x1="32" y1="5" x2="32" y2="15" stroke="#D4A24C" stroke-width="2"/>' +
         '<circle cx="32" cy="6" r="2.2" fill="#F4C74E"/>' +
       '</g>' +

       /* Dải sương thung lũng trôi nhẹ */
       '<g class="mist-drift" style="--dur:16s;--mx0:-20px;--mx1:20px;--mo0:.48;--mo1:.78" aria-hidden="true">' +
         '<path d="M250,420 C350,388 470,384 585,404 C695,382 825,384 960,406 V446 H250 Z" fill="url(#ll2-sc-ck-mist)"/>' +
       '</g>' +

       /* 4. Sườn đồi cỏ xanh nắng ấm + dòng sông ngọc uốn lượn rõ nét giữa thung lũng */
       '<path d="M0,418 Q210,394 452,414 Q715,434 960,404 V540 H0 Z" fill="#B2C970"/>' +
       '<path d="M0,432 Q240,406 490,424 Q745,442 960,416 V540 H0 Z" fill="url(#ll2-sc-ck-hill)"/>' +
       /* Dòng sông thung lũng lấp lánh uốn khúc qua khoảng trống giữa Ngộ Không và núi hồ sơ */
       '<path d="M292,438 C348,424 412,422 466,432 C502,438 530,434 554,424 L564,434 C534,448 496,454 452,446 C400,436 346,438 296,452 Z" fill="url(#ll2-sc-ck-riv)"/>' +
       '<path d="M342,436 Q396,430 452,439" fill="none" stroke="#FFFFFF" stroke-width="1.4" stroke-dasharray="7 8" opacity=".82"/>' +
       '<path d="M0,472 Q280,454 575,470 Q795,482 960,462 V540 H0 Z" fill="#567935" opacity=".76"/>' +
       /* Lối mòn đất mềm mại mờ dần hai đầu dẫn từ hai thầy trò sang núi hồ sơ */
       '<path d="M236,492 C332,474 448,472 562,478 C632,482 690,480 742,472 L742,494 C684,502 622,504 552,498 C444,488 334,492 236,512 Z" fill="url(#ll2-sc-ck-path)"/>' +

       /* 5. Khóm trúc xanh đung đưa mép trái + cây tùng già mép phải */
       '<g class="tree-sway" style="animation-duration:3.5s">' +
         '<path d="M14,528 Q18,452 24,358 M28,532 Q31,464 36,386" fill="none" stroke="#2D4F1E" stroke-width="3.2" stroke-linecap="round"/>' +
         '<path d="M14,528 Q18,452 24,358 M28,532 Q31,464 36,386" fill="none" stroke="#6E993E" stroke-width="1.3" stroke-dasharray="14 2" stroke-linecap="round"/>' +
         '<path d="M23,372 Q38,360 48,368 Q35,375 23,372 Z M21,402 Q6,392 0,398 Q10,406 21,402 Z M35,410 Q52,398 62,406 Q48,414 35,410 Z M18,442 Q34,432 45,440 Q32,448 18,442 Z" fill="#46722E" stroke="#233C15" stroke-width=".9"/>' +
       '</g>' +
       ll2Pine(924, 344, 1.72, true) +

       /* 6. Hoạt ảnh kể chuyện: những trang kinh thư & cuộn giấy rời thổi bay tản mác từ đống hồ sơ ra khắp thung lũng */
       '<g aria-hidden="true">' +
         '<g transform="translate(656,368)"><g class="paper-drift" style="--dur:11.6s;--del:-1.2s"><g class="leaf-flutter" style="--fl:2.4s;--del:-.4s">' +
           '<rect x="-11" y="-8" width="22" height="16" rx="1.6" fill="#FAF0D2" stroke="#7A5626" stroke-width="1.1"/>' +
           '<path d="M-7,-3 H7 M-7,1 H5 M-7,5 H3" stroke="#9C7A46" stroke-width="1.1" stroke-linecap="round"/>' +
           '<rect x="4" y="2" width="3.5" height="3.5" fill="#B53326"/>' +
         '</g></g></g>' +
         '<g transform="translate(718,404)"><g class="paper-drift path-b" style="--dur:12.8s;--del:-4.6s"><g class="leaf-flutter" style="--fl:2.1s;--del:-1.1s">' +
           '<rect x="-10" y="-7" width="20" height="14" rx="1.5" fill="#F6E5BC" stroke="#7A5626" stroke-width="1.1"/>' +
           '<path d="M-6,-2 H6 M-6,2 H4" stroke="#1F5C3F" stroke-width="1.2" stroke-linecap="round"/>' +
         '</g></g></g>' +
         '<g transform="translate(612,436)"><g class="paper-drift" style="--dur:10.4s;--del:-7.8s"><g class="leaf-flutter" style="--fl:2.6s;--del:-.7s">' +
           '<rect x="-10" y="-4" width="20" height="8" rx="3" fill="#F0CF84" stroke="#6E4A1B" stroke-width="1.1"/>' +
           '<rect x="-2" y="-4.5" width="4" height="9" fill="#B53326"/>' +
         '</g></g></g>' +
         '<g transform="translate(692,382)"><g class="paper-drift path-b" style="--dur:13.6s;--del:-9.4s"><g class="leaf-flutter" style="--fl:2.3s;--del:-1.5s">' +
           '<rect x="-9" y="-6.5" width="18" height="13" rx="1.4" fill="#FFF7E2" stroke="#7A5626" stroke-width="1"/>' +
           '<path d="M-5,-2 H5 M-5,1.5 H3" stroke="#9E2F20" stroke-width="1.1" stroke-linecap="round"/>' +
         '</g></g></g>' +
         '<g transform="translate(744,444)"><g class="paper-drift" style="--dur:11.2s;--del:-3.1s"><g class="leaf-flutter" style="--fl:2.0s;--del:-.2s">' +
           '<rect x="-10" y="-7" width="20" height="14" rx="1.5" fill="#FAF0D2" stroke="#7A5626" stroke-width="1.1"/>' +
           '<path d="M-6,-2 H6 M-6,2 H6" stroke="#7A5626" stroke-width="1" stroke-linecap="round"/>' +
           '<circle cx="5" cy="4" r="1.8" fill="#1F5C3F"/>' +
         '</g></g></g>' +
       '</g>' +

       /* 7. Nét cỏ cọ mực xanh đậm dọc sườn đồi đung đưa nhẹ + hoa dại */
       '<g fill="none" stroke-linecap="round">' +
         '<g class="grass-a">' +
           '<path d="M26,536 Q34,514 48,504" stroke="#365420" stroke-width="2" opacity=".88"/>' +
           '<path d="M40,536 Q52,518 68,510" stroke="#365420" stroke-width="1.9" opacity=".88"/>' +
           '<circle cx="48" cy="504" r="2.3" fill="#F7D560" stroke="none"/>' +
         '</g>' +
         '<g class="grass-b">' +
           '<path d="M310,476 Q304,454 296,445" stroke="#365420" stroke-width="1.9" opacity=".88"/>' +
           '<path d="M318,476 Q322,452 331,444" stroke="#365420" stroke-width="1.9" opacity=".88"/>' +
           '<circle cx="331" cy="444" r="2.1" fill="#FFF6DB" stroke="none"/>' +
         '</g>' +
         '<g class="grass-c">' +
           '<path d="M446,478 Q440,456 432,448" stroke="#365420" stroke-width="1.9" opacity=".88"/>' +
           '<path d="M456,478 Q461,458 469,449" stroke="#365420" stroke-width="1.9" opacity=".88"/>' +
           '<circle cx="469" cy="449" r="2.2" fill="#E36C3E" stroke="none"/>' +
         '</g>' +
         '<g class="grass-a">' +
           '<path d="M876,536 Q868,514 856,504" stroke="#365420" stroke-width="2" opacity=".88"/>' +
           '<path d="M892,536 Q898,516 912,506" stroke="#365420" stroke-width="1.9" opacity=".88"/>' +
           '<circle cx="856" cy="504" r="2.3" fill="#F7D560" stroke="none"/>' +
         '</g>' +
       '</g>' +

       /* 8. Hạt nắng & lá gió thảo nguyên nhẹ */
       '<g aria-hidden="true">' +
         ll2Mote(346, 392, 2.1, 6.4, -1.2, 14, -15) +
         ll2Mote(462, 376, 2.4, 7.0, -3.5, 16, -18) +
         ll2Mote(784, 134, 2.2, 6.6, -2.1, 14, -14) +
         ll2Mote(866, 232, 2.0, 5.9, -4.4, 12, -16) +
         ll2Leaf(392, 'path-b', 12.6, -2.5, 2.1, -.6, .88, '#7CA84B', '#284216', '#E0F0AE') +
         ll2Leaf(456, '', 11.4, -7.2, 2.3, -1.0, .92, '#D4A853', '#4A3410', '#F8E2A6') +
       '</g>' +
       '</svg>'
});

/* Slide 8 · Quote Vạn dặm đường xa — 3 dải sơn thủy parallax 960px liền mạch tuyệt đối (núi đá vôi + thác + cổ sát / đồi tùng + đèn đá / đường hành hương) */
PX.def('canh-len-duong', {
  wPx: 960, hPx: 540, basePx: 3.75,
  scrollSvg: function (r0, r1, w, h) {
    if (r0 <= 110) {
      /* Band 0 (xa): Toàn cảnh rặng núi đá vôi Lãng Lãng nhiều tầng, cổ sát & đình tựa chắc trên đỉnh núi, thác bạc & dải sương (liền mạch x=0 <-> x=960) */
      return '<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '" viewBox="0 0 960 188" preserveAspectRatio="none">' +
        '<defs>' +
          '<linearGradient id="ll2-sc-ld-m0" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#A6C4BF"/><stop offset="76%" stop-color="#8FAEA9"/><stop offset="100%" stop-color="#C9E2DA"/></linearGradient>' +
          '<linearGradient id="ll2-sc-ld-m1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#88A5A1"/><stop offset="66%" stop-color="#6B8C8A"/><stop offset="100%" stop-color="#5E7E7C"/></linearGradient>' +
          '<linearGradient id="ll2-sc-ld-m2" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#6B8E8A"/><stop offset="100%" stop-color="#557774"/></linearGradient>' +
          '<linearGradient id="ll2-sc-ld-mhi" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#D7ECE6" stop-opacity=".38"/><stop offset="70%" stop-color="#B8D4CE" stop-opacity=".1"/><stop offset="100%" stop-color="#B8D4CE" stop-opacity="0"/></linearGradient>' +
          '<linearGradient id="ll2-sc-ld-mist" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#F2F9F4" stop-opacity=".72"/><stop offset="72%" stop-color="#E1EFE8" stop-opacity=".42"/><stop offset="100%" stop-color="#C6DECE" stop-opacity=".2"/></linearGradient>' +
        '</defs>' +
        /* Lớp núi xa mờ sương (tiếp tuyến ngang mượt C1 tại biên x=0 <-> x=960, không lộ mối nối) */
        '<path d="M0,106 C56,106 116,28 172,34 C228,40 272,96 338,86 C398,76 446,18 510,22 C574,26 624,90 690,80 C754,70 806,34 862,50 C906,62 924,106 960,106 V188 H0 Z" fill="url(#ll2-sc-ld-m0)" opacity=".82"/>' +
        /* Lớp núi giữa Lãng Lãng đậm sắc (tiếp tuyến ngang mượt C1 tại biên x=0 <-> x=960) */
        '<path d="M0,118 C58,118 142,56 218,72 C292,88 350,128 426,106 C496,86 556,42 632,56 C708,70 760,120 832,96 C882,80 912,118 960,118 V188 H0 Z" fill="url(#ll2-sc-ld-m1)"/>' +
        /* Mảng sáng gouache mềm mại theo sống đỉnh núi */
        '<path d="M172,34 C202,42 224,72 246,106 C214,114 192,98 178,68 C172,54 168,42 172,34 Z" fill="url(#ll2-sc-ld-mhi)"/>' +
        '<path d="M510,22 C540,32 566,64 590,102 C558,112 534,94 518,62 C510,46 506,32 510,22 Z" fill="url(#ll2-sc-ld-mhi)"/>' +
        '<path d="M632,56 C660,66 684,96 704,126 C672,134 652,118 638,90 C632,76 628,64 632,56 Z" fill="url(#ll2-sc-ld-mhi)"/>' +
        /* Cổ sát Tây Du tọa vững trên đỉnh núi trái (x≈206) kèm bệ đá & tùng con */
        '<g transform="translate(188,36) scale(.72)" opacity=".94">' +
          '<path d="M6,56 H62 L72,68 H-4 Z" fill="#5D7874" stroke="#261F1B" stroke-width="1.2"/>' +
          '<rect x="18" y="42" width="32" height="14" fill="#F2E7CF" stroke="#261F1B" stroke-width="1.4"/>' +
          '<rect x="30" y="46" width="8" height="10" fill="#782E1B" stroke="#261F1B" stroke-width="1"/>' +
          '<path d="M6,44 Q34,34 62,44 L54,34 Q34,29 14,34 Z" fill="#C65C34" stroke="#261F1B" stroke-width="1.4" stroke-linejoin="round"/>' +
          '<rect x="23" y="24" width="22" height="12" fill="#F2E7CF" stroke="#261F1B" stroke-width="1.3"/>' +
          '<path d="M12,26 Q34,15 56,26 L48,17 Q34,12 20,17 Z" fill="#DC5E32" stroke="#261F1B" stroke-width="1.3" stroke-linejoin="round"/>' +
          '<line x1="34" y1="4" x2="34" y2="15" stroke="#D4A24C" stroke-width="2.2"/>' +
          '<circle cx="34" cy="5" r="2.4" fill="#F4C74E"/>' +
        '</g>' +
        /* Đình vách núi tọa chắc trên mỏm đỉnh phải (x≈622) */
        '<g transform="translate(608,33) scale(.64)" opacity=".92">' +
          '<path d="M2,44 H50 L56,54 H-4 Z" fill="#5D7874" stroke="#261F1B" stroke-width="1.2"/>' +
          '<line x1="16" y1="30" x2="16" y2="44" stroke="#4A3222" stroke-width="2.4"/>' +
          '<line x1="36" y1="30" x2="36" y2="44" stroke="#4A3222" stroke-width="2.4"/>' +
          '<path d="M4,31 Q26,18 48,31 L40,22 Q26,16 12,22 Z" fill="#C65C34" stroke="#261F1B" stroke-width="1.4" stroke-linejoin="round"/>' +
          '<circle cx="26" cy="16" r="2.2" fill="#E6B846"/>' +
        '</g>' +
        /* Hai dải thác bạc mảnh buông từ vách núi */
        '<path d="M254,84 Q259,116 250,152" fill="none" stroke="#E4F5F2" stroke-width="4.2" stroke-linecap="round" opacity=".62"/>' +
        '<path d="M254,84 Q259,116 250,152" fill="none" stroke="#FFFFFF" stroke-width="1.6" stroke-dasharray="6 4" stroke-linecap="round" opacity=".88"/>' +
        '<ellipse cx="250" cy="154" rx="13" ry="4.5" fill="#F3FBF8" opacity=".76"/>' +
        '<path d="M666,76 Q671,110 662,150" fill="none" stroke="#E4F5F2" stroke-width="3.8" stroke-linecap="round" opacity=".58"/>' +
        '<path d="M666,76 Q671,110 662,150" fill="none" stroke="#FFFFFF" stroke-width="1.5" stroke-dasharray="5 4" stroke-linecap="round" opacity=".85"/>' +
        '<ellipse cx="662" cy="152" rx="12" ry="4.2" fill="#F3FBF8" opacity=".72"/>' +
        /* Dải chân núi gần (tiếp tuyến ngang mượt C1 tại biên x=0 <-> x=960) + cầu đá vòm cổ ở hẻm núi */
        '<path d="M0,146 C64,146 168,128 332,148 C430,160 530,124 652,138 C768,152 874,146 960,146 V188 H0 Z" fill="url(#ll2-sc-ld-m2)" opacity=".88"/>' +
        '<path d="M726,149 Q752,132 778,149" fill="none" stroke="#D8CEB6" stroke-width="4.2" stroke-linecap="round"/>' +
        '<path d="M726,149 Q752,132 778,149" fill="none" stroke="#4B5D5A" stroke-width="1.2" stroke-linecap="round"/>' +
        /* Dải sương bình minh ôm chân núi ăn mượt xuống đồi cỏ bên dưới */
        '<path d="M0,150 C140,136 280,158 440,145 C600,132 760,160 960,150 V188 H0 Z" fill="url(#ll2-sc-ld-mist)"/>' +
        '</svg>';
    }
    if (r0 <= 122) {
      /* Band 1 (giữa): Đồi cỏ nắng ấm nhấp nhô có cây tùng Lãng Lãng, đèn đá cổ, cột mốc & bụi hoa dại (liền mạch x=0 <-> x=960) */
      return '<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '" viewBox="0 0 960 60" preserveAspectRatio="none">' +
        '<defs><linearGradient id="ll2-sc-ld-g1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#C4D684"/><stop offset="48%" stop-color="#95B34F"/><stop offset="100%" stop-color="#7EA144"/></linearGradient></defs>' +
        /* Sườn đồi chính liền mạch y=24 -> 24, phủ đặc xuống tận y=60 để chồng kín lớp đường bên dưới */
        '<path d="M0,24 C120,17 240,28 360,21 C480,15 600,28 720,21 C840,15 900,26 960,24 V60 H0 Z" fill="url(#ll2-sc-ld-g1)"/>' +
        '<path d="M0,40 C160,34 320,46 480,39 C640,32 800,46 960,40 V60 H0 Z" fill="#7EA144"/>' +
        /* 4 cây tùng cổ thụ ven đồi */
        ll2Pine(112, 7, .64, false) +
        ll2Pine(374, 6, .68, false) +
        ll2Pine(652, 8, .62, false) +
        ll2Pine(876, 6, .66, false) +
        /* Đèn đá cổ ven đường hành hương */
        '<g transform="translate(242,20) scale(.62)">' +
          '<path d="M6,26 H20 L22,31 H4 Z" fill="#8C978E" stroke="#261F1B" stroke-width="1.3"/>' +
          '<rect x="10" y="16" width="6" height="10" fill="#A6B0A6" stroke="#261F1B" stroke-width="1.3"/>' +
          '<rect x="8" y="9" width="10" height="7" fill="#FFE79A" stroke="#261F1B" stroke-width="1.3"/>' +
          '<path d="M2,10 Q13,2 24,10 L20,6 Q13,3 6,6 Z" fill="#7D897F" stroke="#261F1B" stroke-width="1.3"/>' +
        '</g>' +
        '<g transform="translate(762,18) scale(.60)">' +
          '<path d="M6,26 H20 L22,31 H4 Z" fill="#8C978E" stroke="#261F1B" stroke-width="1.3"/>' +
          '<rect x="10" y="16" width="6" height="10" fill="#A6B0A6" stroke="#261F1B" stroke-width="1.3"/>' +
          '<rect x="8" y="9" width="10" height="7" fill="#FFE79A" stroke="#261F1B" stroke-width="1.3"/>' +
          '<path d="M2,10 Q13,2 24,10 L20,6 Q13,3 6,6 Z" fill="#7D897F" stroke="#261F1B" stroke-width="1.3"/>' +
        '</g>' +
        /* Cột mốc gỗ Tây Du + tảng đá rêu */
        '<g transform="translate(514,19)">' +
          '<rect x="4" y="4" width="4.5" height="20" rx="1" fill="#7A5C3E" stroke="#261F1B" stroke-width="1.2"/>' +
          '<path d="M0,7 L15,5 L19,9 L15,13 L0,12 Z" fill="#D4A863" stroke="#261F1B" stroke-width="1.2"/>' +
        '</g>' +
        '<ellipse cx="182" cy="40" rx="11" ry="4.5" fill="#7D8D7B" stroke="#2D3E2E" stroke-width="1"/>' +
        '<ellipse cx="596" cy="42" rx="9" ry="3.8" fill="#7D8D7B" stroke="#2D3E2E" stroke-width="1"/>' +
        /* Nét cỏ mực & chấm hoa dại trên đồi */
        '<g stroke="#365420" stroke-width="1.4" fill="none" stroke-linecap="round" opacity=".76">' +
          '<path d="M56,40 L52,32 M60,40 L65,33 M298,42 L294,34 M302,42 L307,35 M448,38 L444,30 M452,38 L457,31 M706,42 L702,34 M710,42 L715,35 M922,40 L918,32"/>' +
        '</g>' +
        '<circle cx="152" cy="36" r="1.8" fill="#FFF4C2"/><circle cx="316" cy="44" r="1.8" fill="#F7D560"/>' +
        '<circle cx="484" cy="37" r="1.7" fill="#E36C3E"/><circle cx="732" cy="43" r="1.8" fill="#FFF4C2"/>' +
        '</svg>';
    }
    /* Band 2 (gần): Con đường hành hương đất vàng tự nhiên có vết bánh xe mòn, sỏi đá, cỏ mực & hoa ven đường (liền mạch x=0 <-> x=960) */
    return '<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '" viewBox="0 0 960 71" preserveAspectRatio="none">' +
      '<defs>' +
        '<linearGradient id="ll2-sc-ld-rd" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#7EA144"/><stop offset="38%" stop-color="#608639"/><stop offset="100%" stop-color="#567935"/></linearGradient>' +
        '<linearGradient id="ll2-sc-ld-dirt" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#DFC484"/><stop offset="56%" stop-color="#CBA965"/><stop offset="100%" stop-color="#B08D4B"/></linearGradient>' +
      '</defs>' +
      '<path d="M0,3 C120,0 240,6 360,2 C480,0 600,6 720,2 C840,0 900,4 960,3 V71 H0 Z" fill="url(#ll2-sc-ld-rd)"/>' +
      /* Lối mòn hành hương đất tự nhiên nhiều lớp ngay dưới chân 4 thầy trò */
      '<path d="M0,25 Q240,20 480,25 Q720,30 960,25 V52 Q720,57 480,52 Q240,47 0,52 Z" fill="#9E7F45" opacity=".46"/>' +
      '<path d="M0,28 Q240,23 480,28 Q720,33 960,28 V48 Q720,53 480,48 Q240,43 0,48 Z" fill="url(#ll2-sc-ld-dirt)" opacity=".9"/>' +
      /* Vết đất mòn nắng ấm uốn lượn tự nhiên (không dùng nét đứt kiểu đường nhựa) */
      '<path d="M0,34 Q240,29 480,34 Q720,39 960,34 V39 Q720,44 480,39 Q240,34 0,39 Z" fill="#EFE0B0" opacity=".46"/>' +
      '<path d="M0,44 Q240,39 480,44 Q720,49 960,44" fill="none" stroke="#8C6B32" stroke-width="1.3" opacity=".34"/>' +
      /* Sỏi đá nhỏ ven đường */
      '<g fill="#9C8354" opacity=".76">' +
        '<ellipse cx="86" cy="46" rx="4.5" ry="2"/><ellipse cx="224" cy="31" rx="3.5" ry="1.6"/>' +
        '<ellipse cx="366" cy="47" rx="5" ry="2.1"/><ellipse cx="512" cy="32" rx="3.8" ry="1.7"/>' +
        '<ellipse cx="678" cy="48" rx="4.2" ry="1.9"/><ellipse cx="842" cy="30" rx="4" ry="1.7"/>' +
      '</g>' +
      /* Bụi cỏ mực & hoa dại hai bên vệ đường */
      '<g stroke="#365420" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".88">' +
        '<path d="M48,26 L44,16 M53,26 L58,17 M268,24 L264,15 M274,24 L279,16 M504,26 L500,16 M510,26 L515,17 M756,25 L752,16 M762,25 L767,17"/>' +
        '<path d="M72,64 L66,49 M78,64 L84,50 M286,65 L280,51 M292,65 L299,52 M544,64 L538,49 M552,64 L558,51 M822,65 L816,50 M830,65 L836,52"/>' +
      '</g>' +
      '<g>' +
        '<circle cx="58" cy="17" r="2.1" fill="#F7D560"/><circle cx="279" cy="16" r="2.0" fill="#FFF6DB"/>' +
        '<circle cx="515" cy="17" r="2.1" fill="#E36C3E"/><circle cx="767" cy="17" r="2.0" fill="#F7D560"/>' +
        '<circle cx="176" cy="57" r="2.2" fill="#FFF6DB"/><circle cx="424" cy="58" r="2.3" fill="#F7D560"/>' +
        '<circle cx="668" cy="57" r="2.2" fill="#E36C3E"/><circle cx="912" cy="58" r="2.1" fill="#FFF6DB"/>' +
      '</g>' +
      '<rect y="63" width="960" height="8" fill="#365420" opacity=".42"/>' +
      '</svg>';
  }
});
