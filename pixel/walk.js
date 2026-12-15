/* Khung hình đi bộ cho nhân vật — sinh tự động từ dáng gốc bằng PX.walk (xem px.js).
 * top: hàng bắt đầu của chân · a / b: cột của chân thứ nhất / thứ hai · ground: số hàng đáy đứng yên
 * dir: -1 quay trái, 1 quay phải · step: chân nhấc lên bước tới bao nhiêu ô (0 = dậm tại chỗ)
 * Dùng: <px-art name="ngokhong-di" fps="6"></px-art> */

// đoàn đi đường (slide 1, 8, 12) — quay trái
PX.walk('tang-di',      { top: 27, ground: 2, dir: -1, a: [[6, 9], [19, 22]], b: [[11, 16], [25, 29]] });
PX.walk('ngokhong-di',  { top: 19, ground: 1, dir: -1, a: [[6, 11]], b: [[13, 19]] });
PX.walk('batgioi-di',   { top: 18, ground: 4, dir: -1, a: [[5, 11]], b: [[13, 20]] });
PX.walk('satang-di',    { top: 17, ground: 5, dir: -1, a: [[5, 11]], b: [[13, 20]] });

// dáng đứng (slide 3, 15) — nhìn thẳng, dậm chân tại chỗ (riêng ngựa quay phải)
PX.walk('tang-dung',     { top: 26, ground: 1, dir: 1, a: [[4, 8], [16, 20]], b: [[9, 13], [21, 26]] });
PX.walk('ngokhong-dung', { top: 18, ground: 1, step: 0, a: [[5, 9]], b: [[10, 15]] });
PX.walk('batgioi-dung',  { top: 18, ground: 1, step: 0, a: [[2, 8]], b: [[10, 16]] });
PX.walk('satang-dung',   { top: 16, ground: 2, step: 0, a: [[3, 7]], b: [[9, 13]] });

// chibi (slide 4, 9)
PX.walk('tang-chibi',     { top: 29, ground: 1, step: 0, a: [[3, 8]], b: [[9, 14]] });
PX.walk('ngokhong-chibi', { top: 24, ground: 2, step: 0, a: [[5, 10]], b: [[12, 18]] });
