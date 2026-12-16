/* Đạo cụ vector SVG mịn đồng bộ concept "Tiểu Yêu Quái Núi Lãng Lãng":
   lá cờ cam 「盖世英雄」, mây trắng gouache, núi mờ xa, cuộn kinh thư, đống hồ sơ, Excel, phễu, trình duyệt, mũi tên. */

/* Lá cờ cam 「盖世英雄」 (co-anh-hung · 96×196) bám sát ảnh poster gốc */
PX.def('co-anh-hung', {
  wPx: 96, hPx: 196,
  svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 196" width="100%" height="100%" overflow="visible">' +
       '<defs>' +
       '<linearGradient id="ll2-pr-flag-cloth" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#E46939"/><stop offset="55%" stop-color="#DC5E32"/><stop offset="100%" stop-color="#C65C34"/></linearGradient>' +
       '<linearGradient id="ll2-pr-flag-trim" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#D2C095"/><stop offset="100%" stop-color="#C4B082"/></linearGradient>' +
       '</defs>' +
       /* Cột gỗ mộc dựng đứng #7A5C3E */
       '<path d="M24,6 L22,193" fill="none" stroke="#261F1B" stroke-width="6.2" stroke-linecap="round"/>' +
       '<path d="M24,6 L22,193" fill="none" stroke="#7A5C3E" stroke-width="3.4" stroke-linecap="round"/>' +
       '<circle cx="24" cy="6" r="2.8" fill="#8C6C49" stroke="#261F1B" stroke-width="1.3"/>' +
       /* Cụm thanh ngang & thân cờ cam răng cưa bay nhẹ theo gió (nâng cao hơn để thân cột cắm sâu vào cỏ & không chạm đầu Chồn Vàng) */
       '<g class="rig-sway" style="--ox:25%;--oy:6%;animation-duration:2.7s">' +
         /* Dây thừng treo 2 đầu thanh ngang vào đỉnh cột */
         '<path d="M9,20 L24,7 L59,13" fill="none" stroke="#261F1B" stroke-width="1.3" stroke-linecap="round"/>' +
         /* Thanh ngang gỗ treo mép trên cờ */
         '<path d="M6,20 L62,13" fill="none" stroke="#261F1B" stroke-width="4.4" stroke-linecap="round"/>' +
         '<path d="M6,20 L62,13" fill="none" stroke="#8A6947" stroke-width="2.2" stroke-linecap="round"/>' +
         /* Viền răng cưa màu cát khaki #C4B082 phía sau lá cờ */
         '<path d="M12,20 L56,15 C60,36 73,67 86,100 C90,113 92,126 90,138 L82,128 L76,138 L69,129 L62,138 L56,128 L50,137 L47,123 L41,114 L45,102 L37,92 L42,81 L32,71 L36,60 L26,51 L29,40 L19,33 L21,25 Z" fill="url(#ll2-pr-flag-trim)" stroke="#261F1B" stroke-width="1.7" stroke-linejoin="round"/>' +
         /* Thân vải cờ cam đất #DC5E32 → #C65C34 */
         '<path d="M15,21 L54,16 C58,36 70,67 82,99 C85,110 87,120 85,128 L52,125 C50,104 43,82 34,63 C24,46 17,33 15,21 Z" fill="url(#ll2-pr-flag-cloth)" stroke="#261F1B" stroke-width="1.5" stroke-linejoin="round"/>' +
         '<path d="M16,21 L54,16" stroke="#F0E4CA" stroke-width="2.4" stroke-linecap="round"/>' +
         /* 4 chữ thư pháp mực đen 「盖 世 英 雄」 viết dọc theo độ uốn lá cờ */
         '<g fill="#1A1613" font-family="\'KaiTi\',\'STKaiti\',\'DFKai-SB\',\'Noto Serif SC\',\'SimSun\',serif" font-weight="900" text-anchor="middle">' +
           '<text x="38" y="43" font-size="19.5" transform="rotate(-11 38 43)">盖</text>' +
           '<text x="47" y="67" font-size="19.5" transform="rotate(-9 47 67)">世</text>' +
           '<text x="58" y="92" font-size="19.5" transform="rotate(-7 58 92)">英</text>' +
           '<text x="67" y="116" font-size="19.5" transform="rotate(-5 67 116)">雄</text>' +
         '</g>' +
       '</g>' +
       '</svg>'
});

/* Mây trắng gouache cuộn phồng (slide 8) */
PX.def('may-1', {
  wPx: 148, hPx: 46,
  svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 148 46" width="100%" height="100%">' +
       '<defs><linearGradient id="ll2-pr-mc1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#F3F8F3"/><stop offset="68%" stop-color="#E9F3EB"/><stop offset="100%" stop-color="#D2E3DB"/></linearGradient></defs>' +
       '<path d="M10,38 C16,26 28,19 42,20 C49,9 66,4 82,11 C94,4 114,9 120,22 C131,20 141,27 142,36 C126,42 96,42 70,42 C44,42 22,41 10,38 Z" fill="url(#ll2-pr-mc1)"/>' +
       '<path d="M16,38 C46,33 98,32 138,35 C120,42 86,43 52,42 C34,42 22,40 16,38 Z" fill="#ACC8C2" opacity=".68"/>' +
       '</svg>'
});

PX.def('may-2', {
  wPx: 72, hPx: 22,
  svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 72 22" width="100%" height="100%">' +
       '<path d="M5,18 C11,11 20,7 30,8 C36,2 49,3 55,11 C63,10 68,14 68,18 C56,21 36,21 18,20 C11,20 7,19 5,18 Z" fill="#F3F8F3"/>' +
       '<path d="M10,18 C28,16 50,15 66,18 C54,21 32,21 10,18 Z" fill="#D2E3DB" opacity=".82"/>' +
       '</svg>'
});

PX.def('may-3', {
  wPx: 88, hPx: 28,
  svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 88 28" width="100%" height="100%">' +
       '<path d="M6,23 C14,14 25,9 38,11 C46,3 62,4 69,14 C78,13 84,18 84,23 C70,26 44,26 22,26 C13,25 8,24 6,23 Z" fill="#F3F8F3"/>' +
       '<path d="M12,23 C34,20 60,19 82,22 C68,26 38,27 12,23 Z" fill="#D2E3DB" opacity=".85"/>' +
       '</svg>'
});

/* Cuộn kinh thư lớn (slide 4) — giữ đúng vùng văn bản .scroll-text bên trong */
PX.def('cuon-giay-lon', {
  wPx: 590, hPx: 300,
  svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 590 300" width="100%" height="100%">' +
       '<defs>' +
       '<linearGradient id="ll2-pr-parch" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fbf0d1"/><stop offset="55%" stop-color="#f3dca6"/><stop offset="100%" stop-color="#e5c57e"/></linearGradient>' +
       '<linearGradient id="ll2-pr-roll" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#8b5a22"/><stop offset="35%" stop-color="#e2b458"/><stop offset="65%" stop-color="#fae19c"/><stop offset="100%" stop-color="#7c4e1c"/></linearGradient>' +
       '<filter id="ll2-pr-shd" x="-6%" y="-6%" width="112%" height="118%"><feDropShadow dx="0" dy="8" stdDeviation="7" flood-color="#143322" flood-opacity=".32"/></filter>' +
       '</defs>' +
       '<g filter="url(#ll2-pr-shd)">' +
       '<rect x="44" y="24" width="516" height="252" rx="14" fill="url(#ll2-pr-parch)" stroke="#b68736" stroke-width="2.5"/>' +
       '<rect x="58" y="36" width="488" height="228" rx="8" fill="none" stroke="#c99c47" stroke-width="1.2" stroke-dasharray="6 4" opacity=".65"/>' +
       '<path d="M58 58 H74 V42 M546 58 H530 V42 M58 242 H74 V258 M546 242 H530 V258" fill="none" stroke="#a87424" stroke-width="2.2" stroke-linecap="round"/>' +
       '<rect x="16" y="10" width="38" height="280" rx="14" fill="url(#ll2-pr-roll)" stroke="#5c3810" stroke-width="2"/>' +
       '<rect x="20" y="6" width="30" height="14" rx="5" fill="#e6b325" stroke="#6b4314" stroke-width="1.5"/>' +
       '<rect x="20" y="280" width="30" height="14" rx="5" fill="#e6b325" stroke="#6b4314" stroke-width="1.5"/>' +
       '<rect x="546" y="10" width="30" height="280" rx="12" fill="url(#ll2-pr-roll)" stroke="#5c3810" stroke-width="2"/>' +
       '<rect x="549" y="6" width="24" height="13" rx="4" fill="#e6b325" stroke="#6b4314" stroke-width="1.5"/>' +
       '<rect x="549" y="281" width="24" height="13" rx="4" fill="#e6b325" stroke="#6b4314" stroke-width="1.5"/>' +
       '<rect x="504" y="226" width="28" height="28" rx="4" fill="#C65C34" opacity=".95"/>' +
       '<path d="M510 233 H526 M510 247 H526 M518 233 V247 M510 240 H526" stroke="#f8eac7" stroke-width="2" stroke-linecap="round"/>' +
       '</g></svg>'
});

/* Đống hồ sơ hỗn độn (cuộn giấy + Excel + PDF) cho slide 4 */
PX.def('dong-ho-so', {
  wPx: 428, hPx: 283,
  svg: (function () {
    var scrollItem = function (x, y, rot, s) {
      return '<g transform="translate(' + x + ',' + y + ') rotate(' + rot + ') scale(' + (s || 1) + ')">' +
        '<rect x="-26" y="-11" width="52" height="22" rx="8" fill="#f3dca4" stroke="#8a5a18" stroke-width="1.8"/>' +
        '<ellipse cx="-22" cy="0" rx="4.5" ry="10" fill="#d9aa52" stroke="#8a5a18" stroke-width="1.5"/>' +
        '<rect x="-4" y="-11" width="7" height="22" fill="#C65C34" opacity=".9"/>' +
        '</g>';
    };
    var excelItem = function (x, y, rot) {
      return '<g transform="translate(' + x + ',' + y + ') rotate(' + rot + ')">' +
        '<rect x="-22" y="-20" width="44" height="40" rx="7" fill="#1F7246" stroke="#0f3d24" stroke-width="1.8"/>' +
        '<rect x="2" y="-14" width="15" height="28" rx="3" fill="#e8f5ee"/>' +
        '<path d="M5 -6 H14 M5 0 H14 M5 6 H14" stroke="#2E7D57" stroke-width="1.6"/>' +
        '<text x="-10" y="7" font-family="Arial,sans-serif" font-weight="800" font-size="18" fill="#ffffff" text-anchor="middle">X</text>' +
        '</g>';
    };
    var pdfItem = function (x, y, rot) {
      return '<g transform="translate(' + x + ',' + y + ') rotate(' + rot + ')">' +
        '<rect x="-20" y="-22" width="40" height="44" rx="6" fill="#fff8f6" stroke="#A23A34" stroke-width="2"/>' +
        '<rect x="-20" y="-22" width="40" height="14" rx="5" fill="#C63D35"/>' +
        '<text x="0" y="-11" font-family="Arial,sans-serif" font-weight="800" font-size="9" fill="#ffffff" text-anchor="middle">PDF</text>' +
        '<path d="M-12 0 H12 M-12 7 H10 M-12 14 H6" stroke="#d48984" stroke-width="2.2" stroke-linecap="round"/>' +
        '</g>';
    };
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 428 283" width="100%" height="100%">' +
      '<defs><filter id="ll2-pr-ds4" x="-5%" y="-5%" width="110%" height="115%"><feDropShadow dx="0" dy="5" stdDeviation="5" flood-color="#143322" flood-opacity=".3"/></filter></defs>' +
      '<g filter="url(#ll2-pr-ds4)">' +
      scrollItem(215, 74, -8, 1.05) + scrollItem(180, 108, 12, 1.0) + scrollItem(255, 112, -14, 1.0) +
      scrollItem(145, 152, -10, 1.05) + scrollItem(218, 148, 6, 1.1) + scrollItem(288, 156, 14, 1.05) +
      scrollItem(102, 198, -6, 1.1) + scrollItem(175, 196, 10, 1.1) + scrollItem(250, 196, -8, 1.1) + scrollItem(325, 202, 12, 1.05) +
      scrollItem(76, 242, 4, 1.12) + scrollItem(148, 244, -6, 1.12) + scrollItem(222, 246, 5, 1.15) + scrollItem(296, 244, -5, 1.12) + scrollItem(358, 242, 8, 1.05) +
      excelItem(198, 96, -12) + pdfItem(246, 104, 11) +
      pdfItem(158, 142, -16) + excelItem(268, 144, 14) +
      excelItem(124, 186, -8) + pdfItem(206, 178, 7) + excelItem(298, 188, -11) +
      pdfItem(98, 232, -10) + excelItem(176, 234, 9) + pdfItem(256, 232, -7) + excelItem(334, 230, 13) +
      '</g></svg>';
  })()
});

/* Trình duyệt 88POLI (slide 12) */
PX.def('trinh-duyet', {
  wPx: 123, hPx: 115,
  svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 123 115" width="100%" height="100%">' +
       '<defs><filter id="ll2-pr-bs12" x="-8%" y="-8%" width="116%" height="118%"><feDropShadow dx="0" dy="5" stdDeviation="4" flood-color="#143322" flood-opacity=".3"/></filter></defs>' +
       '<g filter="url(#ll2-pr-bs12)">' +
       '<rect x="4" y="4" width="115" height="107" rx="11" fill="#FBFDFB" stroke="#1F5C3F" stroke-width="2.4"/>' +
       '<path d="M4 15 C4 9 9 4 15 4 H108 C114 4 119 9 119 15 V26 H4 Z" fill="#1F5C3F"/>' +
       '<circle cx="16" cy="15" r="3.2" fill="#DC5E32"/><circle cx="26" cy="15" r="3.2" fill="#E6B325"/><circle cx="36" cy="15" r="3.2" fill="#4CAF7D"/>' +
       '<rect x="48" y="10" width="60" height="10" rx="5" fill="#133d29"/>' +
       '<text x="78" y="18" font-family="Arial,sans-serif" font-weight="800" font-size="7.5" fill="#FFF3B0" text-anchor="middle">88POLI</text>' +
       '<rect x="12" y="34" width="46" height="24" rx="5" fill="#D8F3DC" stroke="#2E7D57" stroke-width="1"/>' +
       '<rect x="65" y="34" width="46" height="24" rx="5" fill="#FFF3B0" stroke="#E6B325" stroke-width="1"/>' +
       '<rect x="12" y="66" width="99" height="12" rx="4" fill="#EEF2F0"/>' +
       '<rect x="12" y="83" width="99" height="12" rx="4" fill="#EEF2F0"/>' +
       '<path d="M18 72 H70 M18 89 H86" stroke="#2E7D57" stroke-width="2.4" stroke-linecap="round"/>' +
       '<circle cx="101" cy="72" r="3.5" fill="#2E7D57"/><circle cx="101" cy="89" r="3.5" fill="#C65C34"/>' +
       '</g></svg>'
});

/* Núi xa mờ sương Lãng Lãng (slide 12) */
PX.def('nui', {
  wPx: 73, hPx: 25, basePx: 2.5,
  svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 73 25" width="100%" height="100%">' +
       '<path d="M2 24 Q18 6 29 14 Q43 1 56 12 Q64 8 71 24 Z" fill="#88A5A1" opacity=".82"/>' +
       '<path d="M10 24 Q24 12 36 17 Q50 9 65 24 Z" fill="#739391" opacity=".68"/>' +
       '</svg>'
});

/* Icon Excel mượt (slide 12) */
PX.def('excel', {
  wPx: 48, hPx: 43,
  svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 43" width="100%" height="100%">' +
       '<rect x="3" y="3" width="42" height="37" rx="7" fill="#1F7246" stroke="#0d3b22" stroke-width="2"/>' +
       '<rect x="24" y="8" width="16" height="27" rx="3" fill="#eef8f2"/>' +
       '<path d="M27 14 H37 M27 21 H37 M27 28 H37" stroke="#2E7D57" stroke-width="2" stroke-linecap="round"/>' +
       '<text x="14" y="28" font-family="Arial,sans-serif" font-weight="800" font-size="18" fill="#ffffff" text-anchor="middle">X</text>' +
       '</svg>'
});

/* Cuộn giấy nhỏ mượt (slide 2, 12, 46) */
PX.def('cuon-giay', {
  wPx: 50, hPx: 45,
  svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50 45" width="100%" height="100%">' +
       '<defs><linearGradient id="ll2-pr-cg1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fcf0cf"/><stop offset="100%" stop-color="#e4be6c"/></linearGradient></defs>' +
       '<g transform="rotate(-14 25 22)">' +
       '<rect x="7" y="11" width="36" height="22" rx="7" fill="url(#ll2-pr-cg1)" stroke="#8c5c19" stroke-width="2"/>' +
       '<ellipse cx="11" cy="22" rx="4.5" ry="10.5" fill="#d49c3d" stroke="#7d5014" stroke-width="1.6"/>' +
       '<rect x="23" y="11" width="5" height="22" fill="#e6b325" stroke="#8c5c19" stroke-width="1"/>' +
       '</g></svg>'
});

/* Cuộn giấy buộc dải đỏ cam mượt (slide 2, 12, 32) */
PX.def('cuon-giay-do', {
  wPx: 43, hPx: 40,
  svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 43 40" width="100%" height="100%">' +
       '<defs><linearGradient id="ll2-pr-cg2" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fcf0cf"/><stop offset="100%" stop-color="#e4be6c"/></linearGradient></defs>' +
       '<g transform="rotate(14 21 20)">' +
       '<rect x="5" y="10" width="33" height="20" rx="6.5" fill="url(#ll2-pr-cg2)" stroke="#8c5c19" stroke-width="2"/>' +
       '<ellipse cx="9" cy="20" rx="4" ry="9.5" fill="#d49c3d" stroke="#7d5014" stroke-width="1.5"/>' +
       '<rect x="19" y="10" width="6" height="20" fill="#C65C34"/>' +
       '<circle cx="22" cy="20" r="2.2" fill="#FFF3B0"/>' +
       '</g></svg>'
});

/* Phễu tia sáng ấm nổi rõ trên nền trời ban ngày (slide 12) */
PX.def('pheu', {
  wPx: 603, hPx: 325,
  svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 603 325" width="100%" height="100%">' +
       '<defs><linearGradient id="ll2-pr-phg" x1="0" y1="0" x2="1" y2="0">' +
       '<stop offset="0%" stop-color="#FFF5D6" stop-opacity=".46"/>' +
       '<stop offset="45%" stop-color="#F6D587" stop-opacity=".56"/>' +
       '<stop offset="100%" stop-color="#E6A156" stop-opacity=".48"/>' +
       '</linearGradient></defs>' +
       '<path d="M12 168 L586 8 Q600 162 586 318 L12 204 Z" fill="url(#ll2-pr-phg)" stroke="#C65C34" stroke-opacity=".55" stroke-width="2"/>' +
       '</svg>'
});

/* Mũi tên cam đất tương phản cao trên nền sáng (slide 12) */
PX.def('mui-ten-phai', {
  wPx: 35, hPx: 35,
  svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 35 35" width="100%" height="100%">' +
       '<path d="M4 17.5 H27" stroke="#C65C34" stroke-width="4.5" stroke-linecap="round"/>' +
       '<path d="M19 8 L30 17.5 L19 27" fill="none" stroke="#C65C34" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>' +
       '</svg>'
});

function daylightArrowDown(h) {
  var px = 2.5, wPx = 18, hPx = Math.round(h * px);
  var shaft = Math.max(8, hPx - 8);
  return {
    wPx: wPx, hPx: hPx, basePx: px,
    svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + wPx + ' ' + hPx + '" width="100%" height="100%">' +
         '<path d="M9 3 V' + shaft + '" stroke="#C65C34" stroke-width="3.6" stroke-linecap="round"/>' +
         '<path d="M3 ' + (hPx - 12) + ' L9 ' + (hPx - 3) + ' L15 ' + (hPx - 12) + '" fill="none" stroke="#C65C34" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>' +
         '</svg>'
  };
}

PX.def('mui-ten-xuong-19', daylightArrowDown(19));
PX.def('mui-ten-xuong-20', daylightArrowDown(20));
PX.def('mui-ten-xuong-24', daylightArrowDown(24));
