/* Đạo cụ vector SVG mịn đồng bộ concept "Tiểu Yêu Quái Núi Lãng Lãng":
   lá cờ cam 「盖世英雄」, mây trắng gouache, núi mờ xa, cuộn kinh thư, đống hồ sơ, Excel, phễu, trình duyệt, mũi tên. */

/* Lá cờ cam 「盖世英雄」 (co-anh-hung · 96×196) bám sát ảnh poster gốc, bay uốn lượn phấp phới */
PX.def('co-anh-hung', {
  wPx: 96, hPx: 196,
  svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 196" width="100%" height="100%" overflow="visible">' +
       '<title>盖世英雄</title>' +
       '<defs>' +
       '<linearGradient id="ll2-pr-flag-cloth" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#E46939"/><stop offset="52%" stop-color="#DC5E32"/><stop offset="100%" stop-color="#C65C34"/></linearGradient>' +
       '<linearGradient id="ll2-pr-flag-trim" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#D5C398"/><stop offset="65%" stop-color="#C4B082"/><stop offset="100%" stop-color="#B39E70"/></linearGradient>' +
       '<linearGradient id="ll2-pr-flag-pole" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#94724E"/><stop offset="50%" stop-color="#7A5C3E"/><stop offset="100%" stop-color="#5E452C"/></linearGradient>' +
       '</defs>' +
       /* Cột gỗ mộc dựng đứng cân trục sau tam giác dây treo #7A5C3E */
       '<path d="M26.5,5 L29.9,5 L28.5,193 L25.1,193 Z" fill="url(#ll2-pr-flag-pole)" stroke="#261F1B" stroke-width="1.35" stroke-linejoin="round"/>' +
       '<path d="M27.3,8 L26.0,190" fill="none" stroke="#9A7753" stroke-width="0.9" stroke-linecap="round" opacity=".75"/>' +
       '<circle cx="28.2" cy="4.5" r="2.7" fill="#8C6C49" stroke="#261F1B" stroke-width="1.3"/>' +
       /* Nút dây cố định quanh thân cột dưới chóp */
       '<path d="M25.8,8.1 H30.6 M25.9,9.4 H30.5" fill="none" stroke="#261F1B" stroke-width="1.4" stroke-linecap="round"/>' +
       /* Cụm dây treo + thanh ngang + lá cờ rung nhẹ theo gió quanh nút buộc (28.2, 8.4) */
       '<g class="rig-banner-spar">' +
         /* Dây thừng treo tam giác cân */
         '<path d="M7.2,25.2 L28.2,8.4 L53.2,19.9" fill="none" stroke="#261F1B" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"/>' +
         /* Thanh ngang gỗ treo mép trên cờ & hai vòng dây buộc hai đầu */
         '<path d="M3.2,25.8 L57.2,19.4" fill="none" stroke="#261F1B" stroke-width="4.5" stroke-linecap="round"/>' +
         '<path d="M3.2,25.8 L57.2,19.4" fill="none" stroke="#8A6947" stroke-width="2.3" stroke-linecap="round"/>' +
         '<path d="M6.8,23.5 L7.6,27.0 M52.8,18.2 L53.6,21.7" fill="none" stroke="#261F1B" stroke-width="1.5" stroke-linecap="round"/>' +
         /* Thân vải cờ uốn lượn sóng gió liên tục (fallback Safari dùng .rig-banner-wave) */
         '<g class="rig-banner-wave">' +
           /* Viền răng cưa màu cát khaki #C4B082 đủ 3 cạnh */
           '<path class="flag-w-trim" d="M11.2,26.8 L51.8,22.0 C56.4,29.5 62.2,36.0 67.3,42.0 L61.4,43.8 C66.7,48.1 71.7,52.0 76.0,56.1 L71.7,58.2 C77.0,64.0 81.4,70.3 84.7,76.7 L79.4,79.0 C81.7,84.3 83.7,89.7 85.9,94.9 L82.8,97.0 C86.0,102.2 89.7,106.9 93.8,111.3 L91.2,112.9 C95.6,117.9 98.7,122.7 100.2,127.6 L93.3,122.2 L92.3,130.9 L85.0,123.1 L83.2,132.0 L75.2,123.6 L73.3,131.8 L65.6,123.9 L62.9,130.2 C59.2,124.6 54.7,119.1 50.2,113.6 L53.7,111.0 C48.7,105.2 44.7,99.3 42.1,93.4 L48.5,90.2 C44.6,84.6 40.6,79.2 36.5,73.8 L43.2,71.0 C37.0,66.1 30.4,61.5 23.7,57.0 L31.0,54.5 C24.5,49.9 17.9,45.4 11.9,40.9 C11.3,35.8 11.0,31.2 11.2,26.8 Z" fill="url(#ll2-pr-flag-trim)" stroke="#261F1B" stroke-width="1.65" stroke-linejoin="round"/>' +
           /* Thân vải cờ cam đất #DC5E32 → #C65C34 */
           '<path class="flag-w-cloth" d="M12.0,27.6 L51.4,22.8 C53.3,29.2 56.1,35.4 59.5,41.1 C62.7,46.9 66.1,52.5 69.3,57.9 C72.3,63.4 75.2,68.6 77.9,73.5 C79.3,76.8 80.1,80.9 80.5,85.7 C81.1,90.5 81.9,95.9 83.3,101.7 C85.9,107.1 89.1,112.4 92.4,117.7 Q84.5,118.3 76.6,119.0 Q68.8,119.7 60.9,120.4 C57.2,114.7 53.7,108.9 50.9,103.0 C49.3,96.8 48.2,90.9 46.9,85.4 C45.8,79.9 44.0,74.9 41.3,70.5 C37.7,65.6 34.1,60.9 30.6,56.3 C26.8,51.8 23.2,47.3 19.9,42.6 C16.6,37.9 14.0,32.9 12.0,27.6 Z" fill="url(#ll2-pr-flag-cloth)" stroke="#261F1B" stroke-width="1.55" stroke-linejoin="round"/>' +
           /* Bóng lượn & vệt sáng gouache cuộn theo sóng vải */
           '<path class="flag-w-shd" d="M24.7,41.9 C31.3,49.6 37.7,57.7 42.5,67.0 C46.3,76.6 48.8,87.3 50.7,99.6 C55.4,108.6 59.3,115.0 61.9,119.4 L60.9,119.9 C55.5,111.4 51.3,102.5 48.5,93.9 C47.4,85.1 45.2,77.1 41.3,70.5 C34.4,60.5 28.4,50.6 24.7,41.9 Z" fill="#A8401E" opacity=".24"/>' +
           '<path class="flag-w-hi" d="M35.0,28.0 C40.0,36.9 46.2,45.6 52.3,54.2 C57.5,63.1 62.2,72.0 66.2,80.5 C68.4,85.9 70.2,91.8 72.0,98.2 C75.2,104.4 79.2,110.5 83.4,116.5" fill="none" stroke="#F4885C" stroke-width="3.2" stroke-linecap="round" opacity=".24"/>' +
           '<path class="flag-w-crease" d="M49.6,79.3 C51.6,87.9 53.2,97.5 56.6,108.6 M78.9,82.8 C80.0,91.4 82.3,103.0 87.5,113.9 M64.4,117.2 Q74.9,116.3 85.1,115.4" fill="none" stroke="#5C2210" stroke-width="0.95" stroke-linecap="round" opacity=".55"/>' +
           /* Ống vải trắng ngà luồn thanh ngang #F2EDE0 giữ kín mép trên */
           '<path d="M10.6,24.8 L51.4,20.0 L52.0,23.2 L11.6,27.9 Z" fill="#F2EDE0" stroke="#261F1B" stroke-width="1.45" stroke-linejoin="round"/>' +
           '<path d="M12.0,26.8 L51.3,22.2" fill="none" stroke="#D6CCB4" stroke-width="1.15" stroke-linecap="round"/>' +
           '<path d="M14.2,24.8 L14.8,27.1 M48.4,20.8 L49.0,23.1" fill="none" stroke="#261F1B" stroke-width="0.95" stroke-linecap="round" opacity=".65"/>' +
           /* 4 chữ thư pháp bút lông mực đen 「盖 世 英 雄」 uốn sóng đồng bộ theo thân vải */
           '<path class="flag-w-cal" d="M38.3,32.7Q36.2,32.1 35.6,32.5Q35.1,33.0 35.1,33.6Q35.1,34.2 34.5,35.2Q33.9,36.1 32.8,36.8Q31.7,37.4 30.4,37.8Q29.2,38.1 29.7,38.6Q30.2,39.0 30.8,39.3Q31.4,39.5 32.9,39.2Q34.4,38.9 34.3,39.1Q34.2,39.3 32.9,39.7Q31.6,40.1 32.2,40.7Q32.8,41.3 34.5,41.1Q36.2,40.8 36.1,41.1Q36.0,41.3 34.0,41.8Q32.0,42.3 32.9,43.0Q33.8,43.7 38.7,42.6Q43.7,41.4 44.2,41.1Q44.8,40.8 44.6,40.2Q44.4,39.6 44.0,39.5Q43.5,39.5 41.5,39.7Q39.4,40.0 39.5,39.8Q39.5,39.6 40.8,39.2Q42.1,38.8 41.9,38.6Q41.8,38.4 40.6,37.8Q39.5,37.3 40.2,37.0Q40.9,36.7 40.8,36.4Q40.7,36.1 39.9,35.6Q39.2,35.1 38.5,35.2Q37.8,35.3 39.1,34.3Q40.4,33.4 38.3,32.7ZM29.2,34.8Q27.0,34.7 27.1,35.4Q27.1,36.2 27.8,36.8Q28.4,37.4 29.2,37.0Q30.0,36.7 30.7,35.8Q31.4,35.0 29.2,34.8ZM44.7,41.7Q44.1,41.8 38.6,43.4Q33.0,44.9 34.4,46.5Q35.7,48.1 35.5,48.6Q35.3,49.1 37.2,50.1Q39.0,51.0 39.6,50.4Q40.2,49.8 41.7,49.2Q43.3,48.6 46.3,48.0Q49.3,47.3 51.1,47.3Q52.9,47.2 54.3,46.9Q55.7,46.6 54.4,45.5Q53.2,44.5 50.8,45.0Q48.4,45.6 48.5,44.0Q48.6,42.5 47.0,42.1Q45.3,41.6 44.7,41.7ZM44.2,44.0Q44.7,43.8 45.1,44.0Q45.5,44.2 45.5,44.7Q45.6,45.2 45.4,45.7Q45.2,46.1 44.8,46.2Q44.4,46.3 44.1,45.3Q43.8,44.3 44.2,44.0ZM40.6,44.9Q40.7,44.8 40.9,44.8Q41.1,44.8 41.8,45.8Q42.4,46.8 42.1,46.7Q41.8,46.6 41.1,45.9Q40.5,45.1 40.6,44.9ZM37.7,46.0Q37.9,45.8 38.8,46.6Q39.6,47.4 39.0,47.4Q38.4,47.4 38.0,46.9Q37.6,46.3 37.7,46.0ZM52.2,50.1Q50.6,50.0 50.4,50.3Q50.2,50.5 51.2,51.9Q52.2,53.3 52.2,53.7Q52.2,54.0 51.0,54.2Q49.8,54.5 49.0,53.1Q48.2,51.7 46.6,51.8Q45.0,51.9 44.9,52.2Q44.7,52.5 45.6,53.9Q46.6,55.3 46.2,55.5Q45.8,55.7 44.8,54.9Q43.8,54.1 42.8,54.1Q41.9,54.1 40.7,52.9Q39.6,51.7 42.3,56.1Q44.8,60.5 46.5,62.0Q48.1,63.5 49.2,63.8Q50.4,64.2 54.3,63.9Q58.3,63.6 60.6,62.7Q62.9,61.8 62.9,61.4Q62.9,61.0 62.3,60.2Q61.8,59.4 60.0,60.2Q58.1,61.0 55.7,61.4Q53.4,61.8 51.8,61.7Q50.2,61.7 49.4,61.1Q48.5,60.5 47.6,59.3Q46.8,58.1 47.5,57.7Q48.1,57.4 48.8,58.3Q49.4,59.3 50.5,60.1Q51.5,60.9 52.9,60.5Q54.4,60.1 56.5,60.1Q58.6,60.1 58.7,59.3Q58.8,58.5 57.9,57.1Q56.9,55.7 57.1,55.4Q57.3,55.1 58.5,54.9Q59.7,54.7 60.0,54.4Q60.2,54.1 59.6,53.2Q59.0,52.4 57.6,52.8Q56.2,53.2 55.8,53.0Q55.4,52.9 54.6,51.6Q53.8,50.2 52.2,50.1ZM52.3,56.4Q53.3,56.0 53.8,56.2Q54.2,56.5 54.4,57.3Q54.6,58.1 53.5,58.3Q52.4,58.4 51.8,57.6Q51.2,56.9 52.3,56.4ZM63.4,67.3Q62.1,67.2 61.7,67.4Q61.3,67.6 61.5,68.7Q61.8,69.7 61.7,70.3Q61.6,71.0 61.3,71.3Q61.0,71.6 60.8,71.5Q60.6,71.4 60.7,70.9Q60.8,70.3 59.4,70.7Q58.0,71.0 56.8,70.0Q55.6,69.0 54.5,69.4Q53.5,69.8 53.6,70.4Q53.7,70.9 54.3,71.5Q54.9,72.2 53.9,73.0Q52.8,73.8 52.9,74.2Q53.0,74.7 54.0,75.3Q55.1,75.9 56.1,75.4Q57.2,75.0 57.7,75.5Q58.3,76.0 57.1,76.5Q56.0,77.0 55.8,77.3Q55.5,77.7 56.4,79.0Q57.2,80.2 57.3,80.7Q57.3,81.1 55.6,82.1Q53.9,83.2 53.7,83.6Q53.5,84.1 54.6,84.7Q55.7,85.4 57.3,84.1Q58.9,82.9 59.8,82.6Q60.6,82.3 60.3,83.4Q60.1,84.5 58.6,86.5Q57.2,88.4 57.4,88.8Q57.6,89.2 59.6,87.8Q61.6,86.5 62.7,85.0Q63.8,83.6 66.0,84.4Q68.1,85.1 68.8,85.8Q69.4,86.4 71.0,86.5Q72.5,86.5 72.6,85.8Q72.7,85.1 71.9,83.8Q71.0,82.6 67.7,82.1Q64.5,81.6 65.2,81.2Q66.0,80.8 68.8,80.2Q71.6,79.7 72.0,79.2Q72.3,78.7 71.7,78.0Q71.0,77.2 70.0,77.5Q69.0,77.8 69.5,76.5Q70.0,75.3 69.9,75.0Q69.7,74.6 68.2,74.2Q66.8,73.7 65.5,74.0Q64.3,74.3 64.9,73.2Q65.6,72.0 67.0,71.5Q68.4,71.0 67.8,70.2Q67.2,69.3 66.2,69.6Q65.2,69.8 65.2,68.9Q65.2,68.1 65.0,67.8Q64.8,67.5 63.4,67.3ZM59.6,73.0Q60.0,72.5 60.9,72.8Q61.9,73.0 62.0,73.3Q62.1,73.5 61.5,73.7Q60.9,73.9 60.6,74.4Q60.3,74.9 59.8,74.2Q59.2,73.5 59.6,73.0ZM64.5,77.3Q64.9,76.9 65.5,77.0Q66.0,77.1 66.0,77.4Q66.0,77.8 65.3,78.4Q64.5,78.9 64.2,78.3Q64.0,77.8 64.5,77.3ZM59.7,78.4Q60.1,77.9 60.5,78.0Q60.9,78.2 60.8,79.0Q60.7,79.9 60.4,79.9Q60.0,80.0 59.6,79.5Q59.3,79.0 59.7,78.4ZM67.6,93.8Q66.5,93.2 65.2,93.9Q64.0,94.6 62.6,94.1Q61.3,93.6 60.8,93.8Q60.4,94.0 60.7,95.7Q61.1,97.4 60.9,97.8Q60.7,98.2 59.5,98.4Q58.3,98.7 58.0,99.0Q57.6,99.4 58.0,100.1Q58.4,100.7 59.4,101.3Q60.4,101.9 60.3,102.9Q60.2,103.9 59.7,105.1Q59.3,106.3 59.5,106.7Q59.6,107.1 59.9,107.2Q60.2,107.3 60.7,107.0Q61.2,106.7 61.9,105.5Q62.7,104.3 62.8,104.8Q62.9,105.4 62.5,106.2Q62.1,107.1 62.6,107.5Q63.0,107.9 64.2,108.4Q65.4,108.8 67.3,108.2Q69.1,107.6 69.9,107.8Q70.6,108.0 70.9,107.9Q71.3,107.7 71.9,108.2Q72.5,108.7 73.6,110.4Q74.7,112.0 76.3,112.9Q77.9,113.8 78.4,113.9Q78.9,114.0 79.1,113.7Q79.4,113.3 78.5,112.2Q77.6,111.1 79.1,111.4Q80.7,111.8 81.2,111.7Q81.8,111.5 82.8,111.7Q83.8,112.0 83.8,111.6Q83.8,111.2 83.0,110.5Q82.3,109.8 81.6,109.4Q80.9,109.0 79.9,108.9Q79.0,108.7 78.8,108.3Q78.6,107.9 79.0,107.5Q79.5,107.2 79.3,106.7Q79.2,106.1 78.2,105.4Q77.4,104.6 76.9,104.6Q76.5,104.5 77.0,104.1Q77.5,103.7 77.5,103.3Q77.6,102.9 76.8,102.0Q76.0,101.1 75.3,101.0Q74.5,100.9 74.8,100.5Q75.0,100.1 75.7,100.1Q76.3,100.1 76.4,99.9Q76.6,99.7 76.2,99.0Q75.8,98.4 75.3,97.8Q74.8,97.1 72.2,97.7Q69.6,98.3 69.1,97.2Q68.7,96.2 68.7,95.4Q68.7,94.5 67.6,93.8ZM71.0,93.8Q70.4,93.7 69.6,94.1Q68.8,94.5 70.8,95.9Q72.7,97.3 72.9,96.6Q73.1,95.8 72.9,95.4Q72.7,94.9 72.1,94.4Q71.6,93.9 71.0,93.8ZM63.5,96.7Q63.5,96.1 63.9,96.6Q64.4,97.0 63.9,97.1Q63.5,97.2 63.5,96.7ZM64.1,100.1Q65.2,99.5 65.8,99.6Q66.5,99.8 66.9,100.7Q67.4,101.6 65.7,101.0Q64.1,100.4 63.6,101.5Q63.1,102.5 63.1,101.6Q63.1,100.7 64.1,100.1ZM70.6,101.5Q70.3,101.2 71.2,101.4Q72.1,101.7 71.5,101.7Q70.8,101.8 70.6,101.5ZM67.2,103.1Q67.6,101.9 68.5,103.6Q69.6,105.3 68.2,104.7Q66.8,104.2 67.2,103.1ZM72.9,104.7Q73.1,104.5 73.3,104.7Q73.5,104.9 73.1,104.9Q72.6,104.9 72.9,104.7ZM75.0,107.9Q75.0,107.5 75.4,107.8Q75.9,108.0 75.9,108.3Q76.0,108.7 75.5,108.5Q74.9,108.2 75.0,107.9Z" fill="#1A1613" fill-rule="evenodd"/>' +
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

/* Cuộn chiếu thư bồi gấm ngọc bích Đông Thổ (slide 4) — trục gỗ sơn mài, đầu đồng–ngọc, tua lụa đỏ đung đưa, bóng giấy cuộn 3D */
PX.def('cuon-giay-lon', {
  wPx: 590, hPx: 300,
  svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 590 300" width="100%" height="100%" overflow="visible">' +
       '<defs>' +
       '<linearGradient id="ll2-pr-parch" x1="0" y1="0" x2="1" y2="1">' +
         '<stop offset="0%" stop-color="#FDF5DF"/><stop offset="48%" stop-color="#F6E3B6"/><stop offset="100%" stop-color="#E8C988"/>' +
       '</linearGradient>' +
       '<linearGradient id="ll2-pr-roll" x1="0" y1="0" x2="1" y2="0">' +
         '<stop offset="0%" stop-color="#3A1E0C"/><stop offset="24%" stop-color="#7C471E"/>' +
         '<stop offset="52%" stop-color="#C48342"/><stop offset="72%" stop-color="#E2A962"/><stop offset="100%" stop-color="#4A2710"/>' +
       '</linearGradient>' +
       '<linearGradient id="ll2-pr-sc-cap" x1="0" y1="0" x2="1" y2="0">' +
         '<stop offset="0%" stop-color="#9A6818"/><stop offset="36%" stop-color="#E9B849"/>' +
         '<stop offset="62%" stop-color="#FFF2B4"/><stop offset="100%" stop-color="#8A5A14"/>' +
       '</linearGradient>' +
       '<linearGradient id="ll2-pr-sc-jade" x1="0" y1="0" x2="1" y2="0">' +
         '<stop offset="0%" stop-color="#174530"/><stop offset="45%" stop-color="#2F835B"/>' +
         '<stop offset="70%" stop-color="#68B88E"/><stop offset="100%" stop-color="#153B29"/>' +
       '</linearGradient>' +
       '<linearGradient id="ll2-pr-sc-brocade" x1="0" y1="0" x2="0" y2="1">' +
         '<stop offset="0%" stop-color="#184732"/><stop offset="50%" stop-color="#215B40"/><stop offset="100%" stop-color="#153C29"/>' +
       '</linearGradient>' +
       '<linearGradient id="ll2-pr-sc-curlL" x1="0" y1="0" x2="1" y2="0">' +
         '<stop offset="0%" stop-color="#5B3912" stop-opacity=".34"/>' +
         '<stop offset="38%" stop-color="#7A4F1C" stop-opacity=".12"/>' +
         '<stop offset="100%" stop-color="#7A4F1C" stop-opacity="0"/>' +
       '</linearGradient>' +
       '<linearGradient id="ll2-pr-sc-curlR" x1="1" y1="0" x2="0" y2="0">' +
         '<stop offset="0%" stop-color="#5B3912" stop-opacity=".34"/>' +
         '<stop offset="38%" stop-color="#7A4F1C" stop-opacity=".12"/>' +
         '<stop offset="100%" stop-color="#7A4F1C" stop-opacity="0"/>' +
       '</linearGradient>' +
       '<pattern id="ll2-pr-sc-fret" width="18" height="12" patternUnits="userSpaceOnUse">' +
         '<path d="M2,2 H16 V10 H2 Z M5,5 H13 V7 H5 Z" fill="none" stroke="#E5B64C" stroke-width="1" opacity=".68"/>' +
       '</pattern>' +
       '<filter id="ll2-pr-shd" x="-8%" y="-8%" width="116%" height="122%"><feDropShadow dx="0" dy="9" stdDeviation="8" flood-color="#122E20" flood-opacity=".34"/></filter>' +
       '</defs>' +
       '<g filter="url(#ll2-pr-shd)">' +
         /* Thân gấm ngọc bích bồi viền trên dưới đồng bộ Slide Hồi */
         '<rect x="44" y="20" width="504" height="260" rx="5" fill="url(#ll2-pr-sc-brocade)" stroke="#3B210E" stroke-width="1.8"/>' +
         '<rect x="46" y="21" width="500" height="12" fill="url(#ll2-pr-sc-fret)"/>' +
         '<rect x="46" y="267" width="500" height="12" fill="url(#ll2-pr-sc-fret)"/>' +
         /* Đường chỉ lụa son & vàng kim ngăn cách viền gấm và lòng giấy tuyên */
         '<rect x="46" y="33" width="500" height="3.2" fill="#A63124"/>' +
         '<rect x="46" y="263.8" width="500" height="3.2" fill="#A63124"/>' +
         '<rect x="46" y="36.2" width="500" height="1.3" fill="#E6B325"/>' +
         '<rect x="46" y="262.5" width="500" height="1.3" fill="#E6B325"/>' +

         /* Lòng giấy tuyên cổ ấm áp + đường kẻ mờ & thủy mặc núi xa ẩn hiện */
         '<rect x="46" y="37.5" width="500" height="225" fill="url(#ll2-pr-parch)"/>' +
         '<g stroke="#A87D3A" stroke-opacity=".11" stroke-width="1">' +
           '<line x1="108" y1="38" x2="108" y2="262"/><line x1="170" y1="38" x2="170" y2="262"/>' +
           '<line x1="232" y1="38" x2="232" y2="262"/><line x1="294" y1="38" x2="294" y2="262"/>' +
           '<line x1="356" y1="38" x2="356" y2="262"/><line x1="418" y1="38" x2="418" y2="262"/>' +
           '<line x1="480" y1="38" x2="480" y2="262"/>' +
         '</g>' +
         /* Bóng mờ núi mây thủy mặc góc dưới phải trong lòng giấy */
         '<path d="M352,262 Q408,214 462,232 Q502,202 546,236 V262 Z" fill="#C9A258" opacity=".14"/>' +
         '<path d="M424,262 Q472,226 516,244 Q534,234 546,246 V262 Z" fill="#9E7334" opacity=".12"/>' +

         /* Khung chỉ kép cổ điển + hoa văn hồi văn 4 góc (cách đều mép, không bao giờ đụng nội dung) */
         '<rect x="57" y="45" width="478" height="210" rx="4" fill="none" stroke="#BA8A38" stroke-width="1.4" opacity=".78"/>' +
         '<rect x="61" y="49" width="470" height="202" rx="2.5" fill="none" stroke="#B53326" stroke-width=".85" stroke-dasharray="6 4" opacity=".46"/>' +
         '<g fill="none" stroke="#9B6622" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
           '<path d="M57,63 V45 H75 M63,57 V51 H69"/>' +
           '<path d="M535,63 V45 H517 M529,57 V51 H523"/>' +
           '<path d="M57,237 V255 H75 M63,243 V249 H69"/>' +
           '<path d="M535,237 V255 H517 M529,243 V249 H523"/>' +
         '</g>' +

         /* Bóng giấy cuộn 3D đổ êm từ 2 trục gỗ vào lòng giấy */
         '<rect x="46" y="37.5" width="28" height="225" fill="url(#ll2-pr-sc-curlL)"/>' +
         '<rect x="518" y="37.5" width="28" height="225" fill="url(#ll2-pr-sc-curlR)"/>' +

         /* Trục gỗ sơn mài trái + đầu bịt đồng vàng & núm ngọc bích */
         '<rect x="16" y="13" width="32" height="274" rx="10" fill="url(#ll2-pr-roll)" stroke="#2E1608" stroke-width="1.8"/>' +
         '<rect x="13" y="10" width="38" height="15" rx="4" fill="url(#ll2-pr-sc-cap)" stroke="#4E310B" stroke-width="1.4"/>' +
         '<rect x="13" y="275" width="38" height="15" rx="4" fill="url(#ll2-pr-sc-cap)" stroke="#4E310B" stroke-width="1.4"/>' +
         '<rect x="20" y="2" width="24" height="10" rx="4.5" fill="url(#ll2-pr-sc-jade)" stroke="#112E1F" stroke-width="1.3"/>' +
         '<rect x="20" y="288" width="24" height="10" rx="4.5" fill="url(#ll2-pr-sc-jade)" stroke="#112E1F" stroke-width="1.3"/>' +

         /* Tua lụa son thẫm đung đưa nhẹ dưới đầu trục trái */
         '<g transform="translate(32,298)"><g class="lantern-sway" style="--dur:3.4s">' +
           '<line x1="0" y1="0" x2="0" y2="8" stroke="#9B2318" stroke-width="2" stroke-linecap="round"/>' +
           '<circle cx="0" cy="10" r="3.6" fill="#E6B325" stroke="#5C3A0B" stroke-width="1.1"/>' +
           '<path d="M-3.2,13 L-5.5,31 L-1.5,29 L0,33 L1.5,29 L5.5,31 L3.2,13 Z" fill="#B53326" stroke="#5C150E" stroke-width="1.1" stroke-linejoin="round"/>' +
           '<path d="M-1.5,14 L-2.4,28 M1.5,14 L2.4,28" stroke="#E5634A" stroke-width=".9" opacity=".75"/>' +
         '</g></g>' +

         /* Trục gỗ sơn mài phải + đầu bịt đồng vàng & núm ngọc bích */
         '<rect x="544" y="13" width="30" height="274" rx="10" fill="url(#ll2-pr-roll)" stroke="#2E1608" stroke-width="1.8"/>' +
         '<rect x="541" y="10" width="36" height="15" rx="4" fill="url(#ll2-pr-sc-cap)" stroke="#4E310B" stroke-width="1.4"/>' +
         '<rect x="541" y="275" width="36" height="15" rx="4" fill="url(#ll2-pr-sc-cap)" stroke="#4E310B" stroke-width="1.4"/>' +
         '<rect x="548" y="2" width="22" height="10" rx="4.5" fill="url(#ll2-pr-sc-jade)" stroke="#112E1F" stroke-width="1.3"/>' +
         '<rect x="548" y="288" width="22" height="10" rx="4.5" fill="url(#ll2-pr-sc-jade)" stroke="#112E1F" stroke-width="1.3"/>' +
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
