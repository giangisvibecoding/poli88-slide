/* Khung hình đi bộ cho nhân vật — sinh tự động từ dáng gốc bằng PX.walk (xem px.js).
 * top: hàng bắt đầu của chân · a / b: cột của chân thứ nhất / thứ hai · ground: số hàng đáy đứng yên (bóng, cỏ)
 * dir: -1 quay trái, 1 quay phải · step: chân nhấc lên bước tới bao nhiêu ô (0 = dậm tại chỗ)
 * Dùng: <px-art name="ngokhong-di" fps="6"></px-art> */

// đoàn đi đường (slide 8) — quay trái
PX.walk('tang-di',      { top: 27, ground: 2, dir: -1, a: [[7, 9], [21, 22]], b: [[12, 13], [25, 29]] });
PX.walk('ngokhong-di',  { top: 19, ground: 2, dir: -1, a: [[8, 12]],  b: [[13, 18]] });
PX.walk('batgioi-di',   { top: 21, ground: 2, dir: -1, a: [[7, 12]],  b: [[15, 20]] });
PX.walk('satang-di',    { top: 21, ground: 2, dir: -1, a: [[10, 14]], b: [[17, 22]] });

// dáng đứng (slide 3) — nhìn thẳng, dậm chân tại chỗ (riêng ngựa quay phải)
PX.walk('tang-dung',     { top: 26, ground: 1, dir: 1, a: [[4, 7], [18, 20]], b: [[8, 11], [21, 24]] });
PX.walk('ngokhong-dung', { top: 17, ground: 1, step: 0, a: [[2, 7]], b: [[8, 14]] });
PX.walk('batgioi-dung',  { top: 19, step: 0, a: [[2, 7]], b: [[8, 14]] });
PX.walk('satang-dung',   { top: 18, step: 0, a: [[2, 7]], b: [[8, 12]] });

// chibi (slide 4)
PX.walk('tang-chibi',     { top: 45, step: 0, a: [[1, 10]],  b: [[11, 19]] });
PX.walk('ngokhong-chibi', { top: 34, step: 0, a: [[10, 18]], b: [[19, 29]] });
