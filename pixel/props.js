/* Đạo cụ vector SVG mịn đồng bộ concept "Tiểu Yêu Quái Núi Lãng Lãng":
   lá cờ cam 「盖世英雄」, mây trắng gouache, núi mờ xa, cuộn kinh thư, đống hồ sơ, Excel, phễu, trình duyệt, mũi tên. */

/* Lá cờ cam 「盖世英雄」 (co-anh-hung · 96×196) bám sát ảnh poster gốc */
PX.def('co-anh-hung', {
  wPx: 96, hPx: 196,
  svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 196" width="100%" height="100%" overflow="visible">' +
       '<title>盖世英雄</title>' +
       '<defs>' +
       '<linearGradient id="ll2-pr-flag-cloth" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#E46939"/><stop offset="52%" stop-color="#DC5E32"/><stop offset="100%" stop-color="#C65C34"/></linearGradient>' +
       '<linearGradient id="ll2-pr-flag-trim" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#D5C398"/><stop offset="65%" stop-color="#C4B082"/><stop offset="100%" stop-color="#B39E70"/></linearGradient>' +
       '<linearGradient id="ll2-pr-flag-pole" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#94724E"/><stop offset="50%" stop-color="#7A5C3E"/><stop offset="100%" stop-color="#5E452C"/></linearGradient>' +
       '</defs>' +
       /* Cột gỗ mộc dựng cân trục sau tam giác dây treo #7A5C3E */
       '<path d="M26.5,5 L29.9,5 L28.5,193 L25.1,193 Z" fill="url(#ll2-pr-flag-pole)" stroke="#261F1B" stroke-width="1.35" stroke-linejoin="round"/>' +
       '<path d="M27.3,8 L26.0,190" fill="none" stroke="#9A7753" stroke-width="0.9" stroke-linecap="round" opacity=".75"/>' +
       '<circle cx="28.2" cy="4.5" r="2.7" fill="#8C6C49" stroke="#261F1B" stroke-width="1.3"/>' +
       /* Dây thừng treo tam giác cân & nút buộc cố định dưới chóp cột */
       '<path d="M7.2,25.2 L28.2,8.4 L53.2,19.9" fill="none" stroke="#261F1B" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"/>' +
       '<path d="M25.8,8.1 H30.6 M25.9,9.4 H30.5" fill="none" stroke="#261F1B" stroke-width="1.4" stroke-linecap="round"/>' +
       /* Thanh ngang gỗ treo mép trên cờ & hai vòng dây buộc hai đầu */
       '<path d="M3.2,25.8 L57.2,19.4" fill="none" stroke="#261F1B" stroke-width="4.5" stroke-linecap="round"/>' +
       '<path d="M3.2,25.8 L57.2,19.4" fill="none" stroke="#8A6947" stroke-width="2.3" stroke-linecap="round"/>' +
       '<path d="M6.8,23.5 L7.6,27.0 M52.8,18.2 L53.6,21.7" fill="none" stroke="#261F1B" stroke-width="1.5" stroke-linecap="round"/>' +
       /* Riêng phần thân vải cờ phấp phới nhẹ quanh thanh ngang để dây treo không tuột khỏi cột */
       '<g class="rig-banner-wave">' +
         /* Viền răng cưa màu cát khaki #C4B082 đủ 3 cạnh (phải 5 mũi, đáy 5 mũi, trái 5 mũi nối lên ống vải) */
         '<path d="M11.2,26.8 L51.8,22.0 C56.2,29.5 61.5,36.2 66.2,42.4 L60.2,44.2 C65.4,48.6 70.4,52.6 75.0,56.6 L70.8,58.6 C76.8,64.2 82.4,70.2 87.2,76.2 L82.2,78.4 C85.8,83.4 88.8,88.4 91.2,93.2 L88.0,95.2 C90.2,100.2 92.0,105.0 93.4,110.0 L90.2,111.8 C91.2,118.2 91.8,124.5 92.2,130.6 L87.0,123.6 L84.2,133.8 L79.0,124.2 L75.0,134.6 L69.8,124.4 L65.4,133.8 L61.0,124.4 L55.8,131.6 C54.8,125.0 53.6,118.6 52.2,112.4 L56.6,109.6 C53.4,103.6 50.0,97.8 46.8,92.2 L52.8,89.2 C47.6,84.0 42.2,79.0 36.8,74.0 L43.2,71.2 C36.2,66.6 29.0,62.0 22.2,57.5 L29.5,55.0 C23.2,50.2 17.0,45.6 11.4,41.0 C11.1,35.8 11.0,31.2 11.2,26.8 Z" fill="url(#ll2-pr-flag-trim)" stroke="#261F1B" stroke-width="1.65" stroke-linejoin="round"/>' +
         /* Thân vải cờ cam đất #DC5E32 → #C65C34 */
         '<path d="M12.0,27.6 L51.4,22.8 C56.6,42.2 68.2,59.5 79.4,73.2 C86.2,82.8 88.8,98.2 88.4,117.8 Q73.5,118.8 58.6,120.2 C57.4,100.4 51.8,83.2 41.2,70.8 C28.2,56.6 17.6,43.6 12.0,27.6 Z" fill="url(#ll2-pr-flag-cloth)" stroke="#261F1B" stroke-width="1.55" stroke-linejoin="round"/>' +
         /* Bóng lượn & nếp gấp vải gouache tinh tế trong thân cờ cam */
         '<path d="M24,42 C36,58 49,75 56,98 C59,107 60,114 60,119 L58.8,119.6 C57.4,100.4 51.8,83.2 41.2,70.8 C33,61 27,51 24,42 Z" fill="#A8401E" opacity=".22"/>' +
         '<path d="M35,28 C44,46 57,64 69,80 C76,90 80,102 81,116" fill="none" stroke="#F4885C" stroke-width="3.2" stroke-linecap="round" opacity=".24"/>' +
         '<path d="M51.5,79 C55.5,87 58.5,96 60.2,107 M82.6,82 C85.2,90 86.4,101 86.2,113 M63.5,116.5 Q73.5,115.6 83.2,114.8" fill="none" stroke="#5C2210" stroke-width="0.95" stroke-linecap="round" opacity=".55"/>' +
         /* Ống vải trắng ngà luồn thanh ngang #F2EDE0 có bóng gấu & nếp nhún hai đầu */
         '<path d="M10.6,24.8 L51.4,20.0 L52.0,23.2 L11.6,27.9 Z" fill="#F2EDE0" stroke="#261F1B" stroke-width="1.45" stroke-linejoin="round"/>' +
         '<path d="M12.0,26.8 L51.3,22.2" fill="none" stroke="#D6CCB4" stroke-width="1.15" stroke-linecap="round"/>' +
         '<path d="M14.2,24.8 L14.8,27.1 M48.4,20.8 L49.0,23.1" fill="none" stroke="#261F1B" stroke-width="0.95" stroke-linecap="round" opacity=".65"/>' +
         /* 4 chữ thư pháp bút lông mực đen 「盖 世 英 雄」 dựng vector chuẩn theo ảnh poster gốc */
         '<path d="M36.6,32.2Q36.0,32.1 35.4,32.6Q34.8,33.0 34.8,33.6Q34.8,34.3 34.1,35.2Q33.5,36.2 32.3,36.9Q31.2,37.5 30.0,37.9Q28.7,38.2 29.2,38.7Q29.6,39.2 30.2,39.4Q30.8,39.6 31.8,39.2Q32.8,38.9 33.3,39.0Q33.8,39.0 33.7,39.2Q33.6,39.4 32.3,39.8Q31.0,40.2 31.0,40.4Q31.1,40.6 31.5,41.0Q32.0,41.5 32.4,41.5Q32.8,41.6 33.8,41.2Q34.8,40.9 35.1,40.9Q35.4,41.0 35.3,41.2Q35.2,41.5 33.2,42.0Q31.2,42.5 31.3,42.8Q31.3,43.0 32.1,43.5Q32.8,44.0 36.9,42.9Q41.0,41.8 41.9,41.7Q42.8,41.7 43.4,41.3Q44.0,41.0 43.8,40.4Q43.6,39.8 43.2,39.7Q42.8,39.7 40.7,39.9Q38.7,40.2 38.7,40.0Q38.8,39.8 40.1,39.4Q41.4,39.0 41.3,38.8Q41.2,38.5 40.1,38.0Q38.9,37.4 39.7,37.1Q40.4,36.8 40.5,36.7Q40.6,36.6 40.4,36.4Q40.2,36.2 39.5,35.7Q38.8,35.2 38.1,35.3Q37.4,35.4 38.7,34.6Q40.0,33.8 40.1,33.6Q40.1,33.4 38.7,32.8Q37.2,32.3 36.6,32.2ZM27.8,34.9Q26.8,34.8 26.8,35.5Q26.8,36.2 27.0,36.6Q27.2,37.0 27.6,37.2Q28.0,37.5 28.8,37.1Q29.6,36.8 30.4,35.9Q31.1,35.0 30.8,34.9Q30.4,34.8 29.6,34.9Q28.8,35.0 27.8,34.9ZM43.8,42.0Q43.2,42.1 42.2,42.3Q41.2,42.4 37.8,43.5Q34.4,44.6 33.4,44.7Q32.4,44.9 32.2,45.0Q32.0,45.2 32.1,45.5Q32.1,45.8 32.9,46.6Q33.7,47.4 34.1,48.0Q34.4,48.5 34.2,49.0Q34.0,49.5 35.8,50.5Q37.6,51.5 37.8,51.1Q38.0,50.8 38.4,50.5Q38.8,50.2 40.4,49.7Q42.0,49.1 43.8,48.8Q45.6,48.5 46.8,48.1Q48.0,47.7 49.8,47.7Q51.6,47.7 53.0,47.3Q54.4,47.0 54.4,46.8Q54.4,46.6 53.2,45.8Q52.0,44.9 49.6,45.4Q47.2,45.9 47.1,45.7Q47.0,45.4 47.4,44.4Q47.7,43.4 47.7,43.1Q47.6,42.8 46.0,42.3Q44.4,41.9 43.8,42.0ZM43.1,44.3Q43.6,44.1 44.0,44.3Q44.4,44.6 44.4,45.1Q44.4,45.6 44.2,46.0Q44.0,46.5 43.6,46.6Q43.2,46.7 42.9,45.6Q42.7,44.6 43.1,44.3ZM39.5,45.3Q39.6,45.1 39.8,45.1Q40.0,45.1 40.6,46.1Q41.2,47.2 40.9,47.1Q40.6,47.0 40.0,46.2Q39.4,45.4 39.5,45.3ZM36.6,46.4Q36.8,46.1 37.0,46.2Q37.2,46.2 37.8,47.0Q38.4,47.8 37.8,47.8Q37.2,47.8 36.8,47.2Q36.4,46.6 36.6,46.4ZM50.0,50.5Q49.2,50.5 49.0,50.8Q48.8,51.0 49.8,52.4Q50.8,53.8 50.9,54.0Q51.0,54.2 50.9,54.4Q50.8,54.6 49.6,54.8Q48.4,55.0 48.2,54.8Q48.0,54.6 47.6,53.6Q47.3,52.6 47.0,52.4Q46.8,52.3 45.2,52.3Q43.6,52.4 43.4,52.5Q43.2,52.6 43.2,52.8Q43.3,53.0 44.2,54.4Q45.1,55.8 44.8,56.0Q44.4,56.2 44.0,56.1Q43.6,56.0 43.0,55.3Q42.4,54.6 41.4,54.6Q40.4,54.6 39.6,53.5Q38.8,52.5 38.6,52.3Q38.4,52.0 38.3,52.1Q38.2,52.2 40.9,56.6Q43.6,61.0 44.2,61.4Q44.8,61.7 46.0,62.8Q47.2,63.9 47.8,64.2Q48.4,64.5 49.0,64.6Q49.6,64.6 52.0,64.5Q54.4,64.5 56.0,64.2Q57.6,64.0 59.9,63.1Q62.1,62.2 62.1,61.8Q62.0,61.4 61.4,60.6Q60.8,59.9 59.0,60.7Q57.2,61.4 54.8,61.8Q52.4,62.2 50.8,62.2Q49.2,62.2 48.3,61.6Q47.3,61.0 46.4,59.8Q45.5,58.6 45.6,58.4Q45.8,58.2 46.3,58.1Q46.8,57.9 47.0,58.0Q47.2,58.1 47.7,59.0Q48.2,59.8 49.3,60.6Q50.4,61.4 51.9,61.0Q53.3,60.6 55.5,60.6Q57.6,60.6 57.7,60.4Q57.9,60.2 57.8,59.6Q57.6,59.0 56.6,57.6Q55.6,56.2 55.8,55.9Q56.0,55.6 57.2,55.4Q58.4,55.2 58.6,54.9Q58.9,54.6 58.2,53.8Q57.6,52.9 56.2,53.3Q54.8,53.7 54.4,53.6Q54.0,53.5 53.4,52.2Q52.8,51.0 52.6,50.9Q52.4,50.7 51.6,50.6Q50.8,50.4 50.0,50.5ZM51.2,56.7Q52.0,56.6 52.4,56.8Q52.9,57.0 53.1,57.8Q53.4,58.6 52.3,58.8Q51.2,59.0 50.8,58.7Q50.4,58.4 50.1,57.9Q49.9,57.4 50.1,57.2Q50.4,56.9 51.2,56.7ZM63.4,67.5Q62.0,67.4 61.6,67.6Q61.2,67.8 61.7,68.8Q62.1,69.8 62.1,70.4Q62.1,71.0 61.9,71.3Q61.6,71.6 61.4,71.5Q61.2,71.4 61.2,70.9Q61.2,70.4 59.8,70.7Q58.4,71.0 57.0,70.1Q55.6,69.2 55.2,69.2Q54.8,69.2 54.2,69.6Q53.6,70.0 53.8,70.5Q54.0,71.0 54.7,71.6Q55.5,72.2 55.4,72.4Q55.4,72.6 54.5,73.2Q53.7,73.8 53.8,74.2Q54.0,74.6 55.2,75.2Q56.4,75.7 57.4,75.3Q58.4,74.9 59.1,75.3Q59.7,75.8 58.7,76.3Q57.6,76.8 57.4,77.1Q57.3,77.4 58.5,78.6Q59.6,79.8 59.8,80.2Q59.9,80.6 58.4,81.6Q56.8,82.6 56.7,82.8Q56.5,83.0 56.6,83.2Q56.7,83.4 57.5,84.0Q58.4,84.5 58.8,84.6Q59.2,84.6 59.8,84.3Q60.4,83.9 61.2,83.1Q62.0,82.3 62.8,82.0Q63.6,81.7 63.6,82.7Q63.6,83.8 62.5,85.6Q61.4,87.4 61.4,87.6Q61.4,87.8 61.7,88.0Q62.0,88.1 62.4,88.0Q62.8,87.9 64.2,86.7Q65.6,85.6 66.0,85.1Q66.4,84.7 66.8,83.8Q67.2,82.9 69.6,83.6Q72.0,84.2 72.8,84.9Q73.6,85.5 74.8,85.6Q76.0,85.8 76.4,85.7Q76.8,85.5 76.9,85.3Q77.1,85.0 76.9,84.6Q76.8,84.2 75.6,83.0Q74.4,81.8 73.8,81.7Q73.2,81.5 70.9,81.5Q68.6,81.4 68.0,81.2Q67.4,81.0 67.5,80.8Q67.5,80.6 68.2,80.4Q68.8,80.2 70.0,80.1Q71.2,80.0 72.8,79.6Q74.4,79.2 74.6,79.0Q74.8,78.8 74.8,78.5Q74.8,78.2 74.0,77.5Q73.2,76.8 72.4,77.1Q71.6,77.5 71.4,77.4Q71.2,77.3 71.2,77.0Q71.1,76.6 71.4,75.8Q71.7,75.0 71.5,74.7Q71.2,74.4 69.6,74.0Q68.0,73.6 66.8,73.9Q65.6,74.2 66.0,73.1Q66.4,71.9 67.7,71.5Q69.1,71.0 68.3,70.2Q67.6,69.4 67.4,69.3Q67.2,69.3 66.4,69.6Q65.6,69.9 65.5,69.0Q65.3,68.2 65.1,67.9Q64.8,67.7 63.4,67.5ZM60.5,72.9Q60.8,72.5 61.8,72.7Q62.8,72.9 63.0,73.2Q63.1,73.4 62.6,73.6Q62.0,73.8 61.8,74.3Q61.6,74.8 60.9,74.1Q60.2,73.4 60.5,72.9ZM66.4,76.8Q66.8,76.6 67.4,76.7Q68.0,76.8 68.1,77.1Q68.2,77.4 67.5,77.9Q66.8,78.5 66.4,77.9Q66.1,77.4 66.1,77.2Q66.1,77.0 66.4,76.8ZM61.7,78.1Q62.0,77.5 62.2,77.5Q62.4,77.4 62.7,77.6Q62.9,77.8 63.1,78.2Q63.3,78.6 63.2,79.0Q63.1,79.4 62.8,79.5Q62.4,79.5 61.9,79.1Q61.5,78.6 61.7,78.1ZM72.8,92.4Q71.6,91.8 70.4,92.4Q69.2,93.1 67.8,92.7Q66.4,92.3 66.0,92.4Q65.5,92.6 66.0,93.8Q66.4,95.0 66.4,95.4Q66.4,95.8 66.2,96.2Q65.9,96.6 64.8,96.8Q63.6,97.0 63.2,97.4Q62.9,97.8 63.2,98.4Q63.5,99.0 64.4,99.4Q65.2,99.7 65.3,100.0Q65.4,100.2 65.1,101.2Q64.8,102.2 64.2,103.4Q63.5,104.6 63.5,105.0Q63.5,105.4 63.8,105.5Q64.0,105.6 64.6,105.3Q65.1,105.0 66.2,103.8Q67.2,102.5 67.2,103.1Q67.2,103.6 66.6,104.5Q65.9,105.4 66.2,105.8Q66.5,106.2 67.5,106.7Q68.4,107.2 70.4,106.6Q72.4,105.9 73.0,106.1Q73.6,106.3 74.0,106.1Q74.4,106.0 74.8,106.5Q75.1,107.0 75.4,108.8Q75.7,110.6 76.6,111.7Q77.6,112.8 78.0,112.8Q78.4,112.9 78.8,112.6Q79.2,112.2 79.0,110.9Q78.8,109.6 80.0,110.0Q81.2,110.5 81.8,110.3Q82.4,110.1 83.2,110.4Q84.0,110.7 84.2,110.2Q84.4,109.8 84.1,109.0Q83.7,108.2 83.3,107.8Q82.8,107.3 82.2,107.3Q81.6,107.3 81.4,107.2Q81.2,107.0 81.2,106.5Q81.2,106.1 81.7,105.7Q82.3,105.4 82.3,104.8Q82.4,104.3 81.8,103.5Q81.2,102.7 80.8,102.7Q80.4,102.6 80.5,102.4Q80.5,102.2 81.1,102.0Q81.6,101.8 81.7,101.4Q81.9,101.0 81.3,100.1Q80.8,99.2 80.2,99.2Q79.6,99.3 79.5,99.1Q79.4,99.0 79.7,98.6Q80.0,98.3 80.6,98.3Q81.2,98.3 81.4,98.0Q81.5,97.8 81.2,97.2Q80.9,96.6 80.5,96.0Q80.0,95.4 79.4,95.6Q78.8,95.9 76.8,96.2Q74.8,96.6 74.4,95.6Q74.0,94.6 74.0,93.8Q73.9,93.0 72.8,92.4ZM76.2,92.3Q75.6,92.2 74.8,92.6Q74.1,93.0 75.4,94.1Q76.8,95.1 77.4,95.4Q78.0,95.6 78.2,94.9Q78.4,94.2 78.2,93.8Q78.0,93.4 77.4,92.9Q76.8,92.4 76.2,92.3ZM68.8,95.1Q68.8,94.6 69.0,94.6Q69.2,94.7 69.4,95.0Q69.7,95.4 69.2,95.5Q68.8,95.6 68.8,95.1ZM69.8,98.0Q70.4,97.8 71.0,97.9Q71.6,98.1 72.0,98.9Q72.3,99.8 72.2,99.9Q72.0,100.0 70.6,99.4Q69.2,98.7 68.6,99.7Q68.0,100.7 68.1,99.9Q68.2,99.0 68.7,98.6Q69.2,98.2 69.8,98.0ZM75.4,99.7Q75.2,99.3 76.0,99.6Q76.9,99.8 76.2,99.9Q75.6,100.0 75.4,99.7ZM72.3,100.5Q72.4,100.1 73.0,101.8Q73.6,103.4 72.4,102.9Q71.2,102.4 71.4,101.9Q71.6,101.4 71.9,101.2Q72.3,101.0 72.3,100.5ZM76.9,102.8Q77.2,102.6 77.3,102.8Q77.5,103.0 77.0,103.0Q76.6,103.0 76.9,102.8ZM77.8,105.8Q78.0,105.8 78.2,105.8Q78.4,105.8 78.5,106.0Q78.6,106.2 78.5,106.6Q78.4,107.0 78.2,107.0Q78.0,107.0 77.8,106.7Q77.6,106.5 77.6,106.2Q77.6,105.9 77.8,105.8Z" fill="#1A1613" fill-rule="evenodd"/>' +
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
