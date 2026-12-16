/* Đạo cụ vector SVG mịn (không còn pixel): mây, cuộn kinh thư, đống hồ sơ, Excel, phễu, trình duyệt, núi, mũi tên. */

/* Mây thủy mặc giấy Tuyên bồng bềnh (slide 8) */
PX.def('may-1', {
  wPx: 135, hPx: 38,
  svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 135 38" width="100%" height="100%">' +
       '<defs><linearGradient id="ll-mc1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FFFDF6"/><stop offset="100%" stop-color="#E6E5D6"/></linearGradient></defs>' +
       '<path d="M12 31 C26 24 38 14 56 13 C68 4 86 6 96 15 C109 13 122 19 128 27 C112 33 88 32 66 33 C42 34 22 34 12 31 Z" fill="url(#ll-mc1)" opacity=".92"/>' +
       '<path d="M20 32 C46 28 84 28 122 27 C106 33 76 34 46 34 C34 34 24 33 20 32 Z" fill="#C2D2C7" opacity=".55"/>' +
       '</svg>'
});

PX.def('may-2', {
  wPx: 60, hPx: 16,
  svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 16" width="100%" height="100%">' +
       '<path d="M6 13 C14 9 20 4 30 5 C38 2 48 5 55 11 C46 14 32 14 18 14 C12 14 8 14 6 13 Z" fill="#FFFDF5" opacity=".82"/>' +
       '<path d="M12 13 C26 12 40 12 52 11 C44 14 28 15 12 13 Z" fill="#C2D2C7" opacity=".45"/>' +
       '</svg>'
});

PX.def('may-3', {
  wPx: 72, hPx: 23,
  svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 72 23" width="100%" height="100%">' +
       '<path d="M7 19 C16 14 24 7 36 8 C46 3 58 7 66 16 C56 20 38 20 22 20 C14 20 9 20 7 19 Z" fill="#FAF6E8" opacity=".86"/>' +
       '<path d="M14 19 C30 17 48 17 63 16 C54 20 34 21 14 19 Z" fill="#C2D2C7" opacity=".48"/>' +
       '</svg>'
});

/* Cuộn kinh thư lớn (slide 4) — giữ đúng vùng văn bản .scroll-text bên trong */
PX.def('cuon-giay-lon', {
  wPx: 590, hPx: 300,
  svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 590 300" width="100%" height="100%">' +
       '<defs>' +
       '<linearGradient id="parch" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fbf0d1"/><stop offset="55%" stop-color="#f3dca6"/><stop offset="100%" stop-color="#e5c57e"/></linearGradient>' +
       '<linearGradient id="roll" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#8b5a22"/><stop offset="35%" stop-color="#e2b458"/><stop offset="65%" stop-color="#fae19c"/><stop offset="100%" stop-color="#7c4e1c"/></linearGradient>' +
       '<filter id="shd" x="-6%" y="-6%" width="112%" height="116%"><feDropShadow dx="0" dy="7" stdDeviation="6" flood-color="#071a11" flood-opacity=".38"/></filter>' +
       '</defs>' +
       '<g filter="url(#shd)">' +
       '<rect x="44" y="24" width="516" height="252" rx="14" fill="url(#parch)" stroke="#b68736" stroke-width="2.5"/>' +
       '<rect x="58" y="36" width="488" height="228" rx="8" fill="none" stroke="#c99c47" stroke-width="1.2" stroke-dasharray="6 4" opacity=".65"/>' +
       '<path d="M58 58 H74 V42 M546 58 H530 V42 M58 242 H74 V258 M546 242 H530 V258" fill="none" stroke="#a87424" stroke-width="2.2" stroke-linecap="round"/>' +
       '<rect x="16" y="10" width="38" height="280" rx="14" fill="url(#roll)" stroke="#5c3810" stroke-width="2"/>' +
       '<rect x="20" y="6" width="30" height="14" rx="5" fill="#e6b325" stroke="#6b4314" stroke-width="1.5"/>' +
       '<rect x="20" y="280" width="30" height="14" rx="5" fill="#e6b325" stroke="#6b4314" stroke-width="1.5"/>' +
       '<rect x="546" y="10" width="30" height="280" rx="12" fill="url(#roll)" stroke="#5c3810" stroke-width="2"/>' +
       '<rect x="549" y="6" width="24" height="13" rx="4" fill="#e6b325" stroke="#6b4314" stroke-width="1.5"/>' +
       '<rect x="549" y="281" width="24" height="13" rx="4" fill="#e6b325" stroke="#6b4314" stroke-width="1.5"/>' +
       '<rect x="504" y="226" width="28" height="28" rx="4" fill="#A23A34" opacity=".9"/>' +
       '<path d="M510 233 H526 M510 247 H526 M518 233 V247 M510 240 H526" stroke="#f8eac7" stroke-width="2" stroke-linecap="round"/>' +
       '</g></svg>'
});

/* Đống hồ sơ hỗn độn (cuộn giấy + Excel + PDF) cho slide 4 */
PX.def('dong-ho-so', {
  wPx: 428, hPx: 283,
  svg: (function () {
    var scrollItem = function (x, y, rot, s) {
      return '<g transform="translate(' + x + ',' + y + ') rotate(' + rot + ') scale(' + (s || 1) + ')">' +
        '<rect x="-26" y="-11" width="52" height="22" rx="8" fill="#f3dca4" stroke="#9e6d24" stroke-width="1.8"/>' +
        '<ellipse cx="-22" cy="0" rx="4.5" ry="10" fill="#d9aa52" stroke="#8a5a18" stroke-width="1.5"/>' +
        '<rect x="-4" y="-11" width="7" height="22" fill="#A23A34" opacity=".85"/>' +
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
      '<defs><filter id="ds4" x="-5%" y="-5%" width="110%" height="115%"><feDropShadow dx="0" dy="4" stdDeviation="4" flood-color="#071a11" flood-opacity=".32"/></filter></defs>' +
      '<g filter="url(#ds4)">' +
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
       '<defs><filter id="bs12" x="-8%" y="-8%" width="116%" height="118%"><feDropShadow dx="0" dy="5" stdDeviation="4" flood-color="#05170e" flood-opacity=".35"/></filter></defs>' +
       '<g filter="url(#bs12)">' +
       '<rect x="4" y="4" width="115" height="107" rx="11" fill="#FBFDFB" stroke="#E6B325" stroke-width="2.5"/>' +
       '<path d="M4 15 C4 9 9 4 15 4 H108 C114 4 119 9 119 15 V26 H4 Z" fill="#1F5C3F"/>' +
       '<circle cx="16" cy="15" r="3.2" fill="#E0662A"/><circle cx="26" cy="15" r="3.2" fill="#E6B325"/><circle cx="36" cy="15" r="3.2" fill="#4CAF7D"/>' +
       '<rect x="48" y="10" width="60" height="10" rx="5" fill="#133d29"/>' +
       '<text x="78" y="18" font-family="Arial,sans-serif" font-weight="800" font-size="7.5" fill="#FFF3B0" text-anchor="middle">88POLI</text>' +
       '<rect x="12" y="34" width="46" height="24" rx="5" fill="#D8F3DC" stroke="#2E7D57" stroke-width="1"/>' +
       '<rect x="65" y="34" width="46" height="24" rx="5" fill="#FFF3B0" stroke="#E6B325" stroke-width="1"/>' +
       '<rect x="12" y="66" width="99" height="12" rx="4" fill="#EEF2F0"/>' +
       '<rect x="12" y="83" width="99" height="12" rx="4" fill="#EEF2F0"/>' +
       '<path d="M18 72 H70 M18 89 H86" stroke="#2E7D57" stroke-width="2.4" stroke-linecap="round"/>' +
       '<circle cx="101" cy="72" r="3.5" fill="#2E7D57"/><circle cx="101" cy="89" r="3.5" fill="#E6B325"/>' +
       '</g></svg>'
});

/* Núi mượt (slide 12) */
PX.def('nui', {
  wPx: 73, hPx: 25, basePx: 2.5,
  svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 73 25" width="100%" height="100%">' +
       '<path d="M2 24 Q18 6 29 14 Q43 1 56 12 Q64 8 71 24 Z" fill="#16573b" opacity=".75"/>' +
       '<path d="M10 24 Q24 12 36 17 Q50 9 65 24 Z" fill="#1e6e4b" opacity=".6"/>' +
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
       '<defs><linearGradient id="cg1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fcf0cf"/><stop offset="100%" stop-color="#e4be6c"/></linearGradient></defs>' +
       '<g transform="rotate(-14 25 22)">' +
       '<rect x="7" y="11" width="36" height="22" rx="7" fill="url(#cg1)" stroke="#8c5c19" stroke-width="2"/>' +
       '<ellipse cx="11" cy="22" rx="4.5" ry="10.5" fill="#d49c3d" stroke="#7d5014" stroke-width="1.6"/>' +
       '<rect x="23" y="11" width="5" height="22" fill="#e6b325" stroke="#8c5c19" stroke-width="1"/>' +
       '</g></svg>'
});

/* Cuộn giấy buộc dải đỏ mượt (slide 2, 12, 32) */
PX.def('cuon-giay-do', {
  wPx: 43, hPx: 40,
  svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 43 40" width="100%" height="100%">' +
       '<defs><linearGradient id="cg2" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fcf0cf"/><stop offset="100%" stop-color="#e4be6c"/></linearGradient></defs>' +
       '<g transform="rotate(14 21 20)">' +
       '<rect x="5" y="10" width="33" height="20" rx="6.5" fill="url(#cg2)" stroke="#8c5c19" stroke-width="2"/>' +
       '<ellipse cx="9" cy="20" rx="4" ry="9.5" fill="#d49c3d" stroke="#7d5014" stroke-width="1.5"/>' +
       '<rect x="19" y="10" width="6" height="20" fill="#B83228"/>' +
       '<circle cx="22" cy="20" r="2.2" fill="#FFF3B0"/>' +
       '</g></svg>'
});

/* Phễu tia sáng mượt (slide 12) */
PX.def('pheu', {
  wPx: 603, hPx: 325,
  svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 603 325" width="100%" height="100%">' +
       '<defs><linearGradient id="phg" x1="0" y1="0" x2="1" y2="0">' +
       '<stop offset="0%" stop-color="#fae6b5" stop-opacity=".22"/>' +
       '<stop offset="40%" stop-color="#fae6b5" stop-opacity=".42"/>' +
       '<stop offset="100%" stop-color="#fae6b5" stop-opacity=".72"/>' +
       '</linearGradient></defs>' +
       '<path d="M12 168 L586 8 Q600 162 586 318 L12 204 Z" fill="url(#phg)" stroke="#e6b325" stroke-opacity=".38" stroke-width="1.5"/>' +
       '</svg>'
});

/* Mũi tên phải mượt (slide 12) */
PX.def('mui-ten-phai', {
  wPx: 35, hPx: 35,
  svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 35 35" width="100%" height="100%">' +
       '<path d="M4 17.5 H27" stroke="#E6B325" stroke-width="4.5" stroke-linecap="round"/>' +
       '<path d="M19 8 L30 17.5 L19 27" fill="none" stroke="#E6B325" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>' +
       '</svg>'
});

PX.def('mui-ten-xuong-19', PX.arrowDown(19));
PX.def('mui-ten-xuong-20', PX.arrowDown(20));
PX.def('mui-ten-xuong-24', PX.arrowDown(24));
