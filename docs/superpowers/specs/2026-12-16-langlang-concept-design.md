# Đặc tả Thiết kế: Tái thiết kế Bộ Slide 88POLI theo Concept *Tiểu Yêu Quái Núi Lãng Lãng*

- **Ngày lập:** 2026-12-16
- **Dự án đích:** `Poli88_html` (`index.html`, `slides.css`, `styles.css`, `pixel/cast.js`, `pixel/scenes.js`, `pixel/props.js`, `pixel/catalog.html`)
- **Phạm vi đã chốt:** Phương án 2 (Phối hợp cảnh phim ban ngày tươi sáng + khung nội dung F88 xanh đậm)
- **Hướng kỹ thuật đã chốt:** Cách 1 (Vẽ lại trọn bộ Rig hoạt hình 2D Vector SVG + cảnh nền gouache bằng SVG)
- **Tài liệu tham chiếu trực quan:** Ảnh poster chính thức 4 nhân vật *Tiểu Yêu Quái Núi Lãng Lãng* (`672×670`, 4 tiểu yêu + chú ngựa trắng nhỏ + lá cờ cam **「盖世英雄」** trên đồi cỏ xanh dưới bầu trời xanh ngọc mây trắng cuộn lớn) lưu cục bộ tại `C:/Users/giangnt18/.gemini/antigravity/brain/2b5598fe-0f79-4a39-8894-a93fa142c705/.user_uploaded/media_1797404874929_60e24af4.jpg` *(dùng trực tiếp làm nguồn đối chiếu hình khối & kiểm chứng trực quan song song khi chụp ảnh trình duyệt; không commit file ảnh gốc vào repo để giữ nhẹ bản GitHub Pages)*.

---

## 1. Mục đích & Lý do (Intent & Why)

Bộ slide 50 trang **88POLI · Dự án nền tảng** (`index.html`, khung trình chiếu cố định `960×540`) kể lại hành trình xây dựng nền tảng quản trị tri thức chính sách tín dụng F88 theo ẩn dụ 5 Hồi *Tây Du Ký*.

Thay vì dùng hình tượng 4 thầy trò thần thông quảng đại truyền thống, nhóm triển khai (Minh Anh, Thùy Dương, Trường Giang, Ngọc Hằng — dưới sự dẫn đường của 4 Cố vấn chuyên môn) chọn hóa thân thành **4 tiểu yêu vô danh trong phim điện ảnh *Tiểu Yêu Quái Núi Lãng Lãng* (*浪浪山小妖怪* / *Nobody*, 2025)**: những con người bình thường từ các mảng nghiệp vụ/dữ liệu tự lập đoàn dưới lá cờ cam **「盖世英雄」** (*Cái Thế Anh Hùng*) để đi thỉnh "chân kinh chính sách" thật sự.

Bản hiện tại của `Poli88_html` có hai điểm cần sửa triệt để:
1. **Sai lệch tạo hình nhân vật:** `pixel/cast.js` trước đó dựng nhân vật theo suy đoán từ mô tả chữ nên khác xa tạo hình phim thật (Heo rừng mặc áo đỏ đầu tròn thay vì thân trụ nâu lông xù mắt vàng – khăn/quần xanh cổ vịt; Khỉ đột thiếu mặt nạ cam viền trắng, khăn cổ xám xanh và váy da báo; Cóc tinh chưa đúng dáng đứng chắp tay cà sa vá + mũ Tỳ Lư đỏ; Chồn vàng chưa đúng khăn tai thỏ + bộ râu quai nón giả + kiện hàng & ngựa trắng nhỏ).
2. **Thiếu không khí thị giác của bức ảnh mẫu:** Các trang bìa và cảnh kể chuyện đang phủ nền xanh rừng tối hoặc vàng giấy cũ, chưa mang được chất màu gouache ban ngày tươi sáng — bầu trời xanh ngọc, khối mây trắng khổng lồ, sườn đồi cỏ xanh nắng sớm và lá cờ cam nổi bật như bức ảnh gốc.

---

## 2. Mục tiêu, Ngoài phạm vi & Điều tuyệt đối tránh

### Mục tiêu (Goals)
- Dựng lại trọn bộ hệ nhân vật Vector SVG 2D có khớp chuyển động (`<px-art>`) trong `pixel/cast.js` bám sát 100% hình khối, tỷ lệ cao–thấp, trang phục, đạo cụ, màu sắc và thần thái "ngố đáng yêu" của bức ảnh mẫu cho cả **4 nhân vật thầy trò + chú Bạch Mã nhỏ**, kèm đạo cụ **lá cờ cam 「盖世英雄」** trong `pixel/props.js`.
- Chuyển trọn vẹn không khí cảnh phim ban ngày (trời xanh ngọc `#7FBFBE` → `#96CBC5`, khối mây trắng cuộn lớn `#F3F8F3` / `#D2E3DB` / `#ACC8C2`, núi xa mờ sương `#88A5A1`, đồi cỏ xanh nắng ấm `#BACD7C` → `#95B34F` → `#567935` điểm nét cỏ mực `#365420`) vào **Trang 1 (Bìa)**, **Trang 4**, **Trang 5**, **Trang 8 (cuộn parallax 3 lớp)**, **Trang 12** và **ô sân khấu `.char-hero` của Trang 15**; điểm xuyết sắc cam cờ `#C65C34` & mây phong cách Lãng Lãng cho các trang mở Hồi (`.s-kinh`).
- Giữ nguyên khung màu thương hiệu F88 xanh đậm – vàng kim cho các trang nội dung, biểu đồ, kiến trúc và screenshot sản phẩm (Trang 6, 9–11, 13–14, 17–50), đồng bộ toàn bộ huy hiệu nhân vật ở góc trang theo bộ rig mới.
- Sửa `pixel/catalog.html` để xem trước toàn bộ thư viện nhân vật, đạo cụ và cảnh nền SVG mà không bị lỗi `spec.palette`.

### Ngoài phạm vi (Non-Goals)
- Không thay đổi nội dung chữ, số liệu KPI/OKR, cấu trúc 50 trang, thứ tự slide hay cơ chế điều hướng/hiệu ứng cuộn kinh thư trong `deck.js`.
- Không can thiệp vào **Trang 3** (`assets/img/s05-photo.jpeg` — ảnh chụp thật & Bồ Đề Tổ Sư) và không thay các ảnh chụp màn hình sản phẩm `assets/screens/s20..s40`.
- Không vẽ lại 4 vị Tiên Phật Cố vấn (`bo-de`, `quan-am`, `thai-thuong`, `nguyen-thuy`) và `chuyengia-ban`; giữ tạo hình hiện có, chỉ tinh chỉnh độ nổi/vị trí trên nền trời sáng ở Trang 1 và Trang 12.

### Điều tuyệt đối tránh (Anti-Goals)
- Không vẽ nhân vật theo kiểu chibi đầu tròn mắt long lanh anime hay tạo hình Tây Du Ký truyền thống (mỹ hầu vương lông vàng, heo tai to bụng phệ áo đen, hòa thượng mặt người).
- Không để bất kỳ chữ tiêu đề, câu trích dẫn hay sơ đồ nào trên nền trời xanh/mây trắng bị chìm (mọi văn bản trên nền sáng phải đạt tỷ lệ tương phản ≥ 4.5:1 hoặc có khung/nền tách lớp sạch).
- Không làm tràn khung `960×540`, không để nhân vật đè lên chữ, thẻ nội dung, thanh `topbar` hoặc số trang `.pgno`.

---

## 3. Ràng buộc kỹ thuật (Constraints)

- **Canvas cố định `960×540`:** `#stage` tự động `scale` theo cửa sổ trong `styles.css` và `deck.js`; mọi phần tử con trực tiếp của `.slide` định vị tuyệt đối (`position: absolute`).
- **Tự chứa 100% & chạy offline:** Thuần HTML/CSS/inline SVG dựng qua custom element `<px-art>` (`pixel/px.js`), không tải thư viện ngoài hay CDN, tương thích GitHub Pages (`.nojekyll`).
- **Tương thích ngược tên khóa `PX.def(...)`:** Giữ nguyên toàn bộ khóa đang được `index.html` gọi:
  - Nhân vật: `ngokhong-dung`, `ngokhong-di`, `ngokhong-chibi`, `tang-dung`, `tang-di`, `tang-chibi`, `batgioi-dung`, `batgioi-di`, `satang-dung`, `satang-di`, `bo-de`, `quan-am`, `thai-thuong`, `nguyen-thuy`, `chuyengia-ban`, `chuyengia-dau`, `thai-bach`, `thien-than`.
  - Cảnh nền & đạo cụ: `canh-kinh-thu`, `canh-tay-tien`, `canh-len-duong`, `may-1`, `may-2`, `may-3`, `nui`, `cuon-giay-lon`, `dong-ho-so`, `pheu`, `trinh-duyet`, `excel`, `cuon-giay`, `cuon-giay-do`, `mui-ten-phai`, `mui-ten-xuong-19/20/24`.
  - Khóa bổ sung mới: `co-anh-hung` (cờ cam 「盖世英雄」 trong `pixel/props.js`) và `bach-ma` (chú ngựa trắng nhỏ đứng riêng trong `pixel/cast.js`).
- **Quản lý chuyển động & hiệu năng:** Tái sử dụng hệ class xương khớp 2D có sẵn trong `styles.css` (`rig-idle-body`, `rig-walk-body`, `rig-head`, `rig-blink`, `rig-leg-a/b`, `rig-trot-a/b`, `rig-arm-a/b`, `rig-idle-arm`, `rig-sway`, `rig-shadow`, `rig-walk-shd`), tôn trọng `.slide:not(.on) px-art svg * { animation-play-state: paused !important; }` và `@media (prefers-reduced-motion: reduce)`.
- **Tránh trùng ID gradient SVG:** Mọi `<linearGradient>` / `<radialGradient>` / `<filter>` bên trong mỗi spec SVG dùng tiền tố duy nhất (ví dụ `ll2-pig-`, `ll2-frog-`, `ll2-gor-`, `ll2-wea-`, `ll2-pony-`, `ll2-flag-`, `ll2-sc-`) để không bao giờ xung đột khi nhiều `<px-art>` cùng nằm trong DOM một trang HTML.

---

## 4. Các phương án đã cân nhắc & Lý do chọn (Approaches)

| Phương án | Mô tả | Đánh đổi | Kết luận |
|---|---|---|---|
| **Cách 1 — Rig 2D Vector SVG + Cảnh nền SVG gouache** | Vẽ lại trọn bộ 4 nhân vật (+ Bạch Mã + cờ cam) bằng SVG nhiều lớp nét mực tay & mã màu trích trực tiếp từ ảnh mẫu, giữ đủ tư thế đứng/ngồi (`*-dung`, `*-chibi`) và bước đi (`*-di`) có khớp chuyển động 2D; dựng lại các cảnh nền bằng SVG. | Cần tỉa kỹ đường cong và mảng bóng SVG để bắt chuẩn thần thái ngố tàu của bản gốc. Đổi lại: sắc nét tuyệt đối trên mọi màn hình/máy chiếu, tách lẻ từng nhân vật sạch sẽ không khuyết chi tiết, chuyển động tay chân/mắt/cờ mượt mà và dung lượng nhẹ. | **Đã chọn (User chốt Cách 1)** |
| **Cách 2 — Cắt nền (cut-out) PNG từ bức ảnh gốc + cảnh nền SVG** | Tách 4 nhân vật từ ảnh `672×670` thành PNG trong suốt đưa vào `<px-art>` (`spec.src`), cảnh nền vẽ SVG. | Trong ảnh gốc Cóc tinh & Chồn vàng che khuất váy/chân Khỉ đột và nửa thân ngựa trắng; ảnh gốc chỉ `672×670` nên tách riêng phóng lên Trang 15 sẽ mờ/khuyết hình và không có tư thế bước chân thật. | Loại |
| **Cách 3 — Dùng AI sinh lại sprite PNG HD & tranh nền 16:9** | Sinh từng sprite nhân vật tách nền (đứng + đi) và nền rộng `16:9` dựa trên ảnh mẫu. | AI dễ làm lệch nhẹ gương mặt đặc trưng giữa các tư thế, tăng dung lượng bộ slide và nhân vật chỉ nhún nguyên tấm ảnh chứ không cử động từng khớp/chớp mắt. | Loại |

---

## 5. Đặc tả Tạo hình Nhân vật, Đạo cụ & Bảng màu (Trích từ ảnh gốc `672×670`)

### 5.1. Bảng màu môi trường & nét mực chung
- **Nét mực viền nhân vật (`INK`):** `#261F1B`, nét bao ngoài `2.2px–2.5px`, nét chi tiết trong `1.2px–1.6px`, `stroke-linecap="round" stroke-linejoin="round"`.
- **Bầu trời ban ngày:** gradient dọc `#7FBFBE` (đỉnh) → `#96CBC5` (giữa) → `#BCE0D9` (chân trời).
- **Khối mây trắng gouache cuộn lớn:** đỉnh sáng `#F3F8F3` / `#E9F3EB`, lớp giữa `#D2E3DB`, bóng chân mây `#ACC8C2`, viền cọ mềm `#7A9E9B`.
- **Núi xa mờ sương:** `#88A5A1` và `#739391`.
- **Đồi cỏ xanh nắng sớm:** sườn sáng `#BACD7C` → thảm giữa `#95B34F` → chân đồi đậm `#608639` / `#567935`, điểm nét cọ cỏ xanh đậm `#365420` và `#284216`.
- **Lá cờ cam (`co-anh-hung`):** cột gỗ tròn `#7A5C3E` có thanh ngang treo cờ buộc dây ở đỉnh; dải cờ rũ/bay theo gió màu cam đất `#DC5E32` → `#C65C34`, viền răng cưa màu cát khaki `#C4B082` ở hai mép và đuôi cờ; 4 chữ thư pháp mực đen `#1A1613` xếp dọc từ trên xuống: **「盖 世 英 雄」** (giữ nguyên chữ bản gốc; phần thân cờ dao động mềm bằng `rig-sway`).

### 5.2. Tỷ lệ chiều cao & tạo hình 4 nhân vật + Bạch Mã

Tương quan chiều cao chuẩn theo bức ảnh gốc (khi đứng cùng mặt cỏ):
- **Khỉ Đột Tinh (`ngokhong-dung` / `ngokhong-chibi`):** cao to đồ sộ nhất (~`126–134px` tính tới đỉnh lông trĩ, thân rộng vạm vỡ).
- **Chồn Vàng Tinh (`satang-dung`):** cao vừa (~`96px` khi ngồi kiện hàng kèm đầu khăn tai thỏ).
- **Tiểu Trư Yêu (`batgioi-dung`):** cao vừa (~`92px`, thân trụ gọn).
- **Cóc Tinh (`tang-dung` / `tang-chibi`):** thấp nhỏ nhất đoàn (~`82–86px`).

#### (1) Tiểu Trư Yêu · vai Bát Giới (`batgioi-dung`, `batgioi-di`)
- **Hình khối:** Đầu và thân trên nối liền thành **một khối trụ dọc màu nâu heo rừng** (`#9C6C48`, bóng `#7D5335`), hoàn toàn không thắt cổ; dọc viền đầu, tai, má và hai cánh tay điểm các sợi lông cứng ngắn tua tủa (`#2A2018`).
- **Khuôn mặt:** Hai tai heo nhọn dựng ở hai góc đỉnh đầu (lòng tai hồng nâu `#C68572`); đôi mắt tròn xoe màu **vàng tươi (`#E8DF52`)** viền mực đen với con ngươi chấm đen nhỏ nhìn ngơ ngác; mõm heo hình bầu dục hồng cam (`#DF8B75`) có 2 lỗ mũi tối; **2 chiếc nanh trắng ngà (`#F6F3E6`)** cong vút hướng lên hai bên mép.
- **Trang phục & Đạo cụ:** Ngực và tay trần lông nâu; cổ quấn **khăn xanh cổ vịt (`#328273`)** thắt nút rủ trước ngực; dây đeo chéo sẫm màu đeo **hồ lô vàng (`#D8BC55`)** lấp ló sau lưng; mặc **quần thụng xanh lục lam (`#448764` / `#3E8C75`)** buộc **dây lưng vải đỏ nâu (`#9C4835`)** buông 2 đầu dây phía trước; giày vải sẫm (`#35302B`).
- **Tư thế:**
  - `batgioi-dung`: Đứng thẳng, tay phải dang ngang sang trái (theo góc nhìn người xem) chống thẳng cây **bồ cào cán gỗ dài (`#7A5B3E`)** đầu sắt xám 4 răng cong (`#7E8686`) đúng tư thế bức ảnh gốc.
  - `batgioi-di`: Bước chân hướng sang trái, tay vác bồ cào gỗ trên vai, khăn cổ và dây lưng phất nhẹ.

#### (2) Cóc Tinh · vai Đường Tăng (`tang-dung`, `tang-chibi`, `tang-di`)
- **Hình khối & Khuôn mặt:** Lùn nhỏ nhất đoàn, lưng hơi tròn đáng yêu; da đầu và lưng xanh lá cóc (`#839E59`, bóng `#66803F`); phần cằm và bầu họng phồng rộng màu **kem phớt xanh (`#DCE4CE` / `#CFC9AF`)** có vài vạch sọc mờ dọc cổ; đầu cóc rộng với **2 mắt to lồi hẳn sang hai bên thái dương** (tròng sáng `#DCE2D3`, con ngươi dọc sẫm).
- **Mũ & Trang phục:** Đội **mũ Tỳ Lư 5 cánh sen màu đỏ cam (`#C84B35`, viền cánh `#E08E5B`)** có 2 dải lụa đỏ buông dài hai bên; mặc áo tràng lót tay rộng màu **xanh rêu nhạt (`#B4AF6F` / `#BAC092`)**, khoác ngoài **cà sa chắp vá lưới dải đỏ cam (`#C84328`) – ô vàng đất (`#D1A04E`)** phủ dài tới chân.
- **Tư thế *(Design call)*:**
  - `tang-dung` và `tang-chibi`: **Đứng thẳng trên hai chân, hai bàn tay cóc xanh chắp lại niệm Phật ngay trước cằm** đúng y bức ảnh mẫu (không đặt trên lưng ngựa ở dáng đứng để giữ nguyên tỷ lệ lùn nhất đoàn như poster và giúp gương mặt Cóc Tinh hiển thị to, rõ trong thẻ Trang 15 & góc Trang 9).
  - `tang-di`: Cóc Tinh chắp tay ngồi trên lưng **chú Bạch Mã nhỏ (`#D5D7CC`, bờm & đuôi xám `#78766A`)** bước kiệu sang trái cho các cảnh hành trình (Trang 1, Trang 8, Trang 13).

#### (3) Khỉ Đột Tinh · vai Ngộ Không (`ngokhong-dung`, `ngokhong-chibi`, `ngokhong-di`)
- **Hình khối:** To lớn đồ sộ nhất đoàn, thân hình quả lê vai xuôi rộng, bụng tròn phủ kín lông nâu đen sẫm (`#362F29` → `#29231E`), viền vai và bắp tay có nét lông tơ nhẹ.
- **Khuôn mặt & Mũ lông trĩ:** Giữa khuôn mặt đen là **mảng mặt nạ khỉ hình trái tim/kim cương màu cam đỏ rực (`#DC682F` / `#E16235`) có viền trắng kem (`#E4DFD3`)**; hai mắt tròn trắng dã (`#FFFFFF`) chấm ngươi đen tí hon nhìn ngây ngô; miệng ngang thẳng rộng; trên chỏm tóc đỉnh đầu gắn **kim quan nhỏ đỏ–vàng** cắm **2 sợi lông trĩ vàng cát (`#D8C374` điểm vằn nâu)** uốn cong dài vút tỏa sang hai bên trái – phải (đung đưa nhẹ bằng `rig-sway`).
- **Trang phục:** Ngực lông đen trần (bỏ hoàn toàn áo gi-lê vàng cũ); cổ quàng **khăn choàng xám xanh ô-liu (`#9D9C70` / `#9EA687`)** thắt nút dài trước ngực; ngang hông quấn **váy da báo/hổ vàng nghệ (`#D5A438`)** buộc dây đen ở cạp, điểm các **đốm nâu đen (`#463018`)** và hàng **tua rua sợi sáng (`#C9BA8B`)** dưới gấu váy; bên dưới mặc **quần thụng xanh xám (`#5B7A80` / `#6C8B90`)** và giày đen.
- **Tư thế:**
  - `ngokhong-dung` và `ngokhong-chibi`: Đứng thẳng rụt rè hiền lành, **hai cánh tay đen khổng lồ buông vòng xuống đan hai bàn tay lễ phép trước bụng** đúng y tư thế trong bức ảnh gốc.
  - `ngokhong-di`: Bước chân đĩnh đạc hướng sang trái, tay vác gậy gỗ mộc quấn đai đồng, hai sợi lông trĩ dài và dải khăn cổ nhún theo bước đi.

#### (4) Chồn Vàng Tinh · vai Sa Tăng (`satang-dung`, `satang-di`) & Bạch Mã (`bach-ma`)
- **Khuôn mặt & Đầu:** Mặt chồn tròn hơi bè kiểu mặt mèo màu **vàng nghệ đất (`#C4B051` / `#C7B048`)**; đôi mắt vàng lục nhạt có **con ngươi dọc**; mũi đen tam giác nhỏ; đầu quấn **khăn vải xám nhạt (`#A6A497`) buộc thắt 2 tai thỏ vểnh trên đỉnh trái**; đeo **bộ râu quai nón giả rậm màu nâu đen (`#362E23`) kèm ria mép vểnh hai bên** ôm trọn cằm và hai bên má.
- **Trang phục:** Đeo **chuỗi tràng hạt gỗ nâu khổng lồ (`#7C5230`)** quanh cổ; mặc **áo dài xám sáng (`#ACAE99`)** tay rộng bên trong, khoác ngoài **áo gi-lê không tay màu xanh chàm xám (`#54657D` / `#657082`)**, quần sẫm và giày đen.
- **Đạo cụ & Tư thế *(Design call)*:**
  - `satang-dung`: Ngồi ngay trên **kiện hành lý vuông nâu rêu (`#686135` / `#7A7245`) buộc dây thừng đen chữ thập** kèm túi vải vàng cát (`#B89B58`) bên cạnh và đầu lưỡi xẻng cong nằm dưới đất (phía trước–trái kiện hàng).
  - `bach-ma` *(Design call — tách thành prop độc lập)*: Chú **ngựa trắng nhỏ dáng chắc, hơi mũm mĩm** (`#D5D7CC`, bóng xám ấm `#B9BDB4`, móng sẫm `#3A3531`, bờm ngắn & đuôi rũ xù màu xám `#78766A`), cao ngang hông Khỉ Đột Tinh, quay thân **hướng sang trái**, đầu ngựa hiền mắt lim dim chỉ đeo dây thừng gai mộc `#8A6A42` (không yên cầu kỳ). Khi ghép ở Trang 1 (Bìa) và Trang 5, `bach-ma` đứng ngay phía sau lưng Chồn Vàng sao cho phần hông trắng, chân sau và đuôi xám ló ra bên phải Chồn Vàng đúng y bố cục poster gốc; đồng thời khi mở `catalog.html` vẫn hiển thị trọn vẹn thân ngựa hoàn chỉnh. Nhờ tách riêng, `satang-dung` khi đứng độc lập ở Trang 15 (`.char-stage-art`, `.roster-ava`) và góc Trang 44 vẫn gọn gàng, cân đối.
  - `satang-di`: Chồn Vàng đứng bước đi sang trái, cõng kiện hành lý vuông buộc dây thừng trên lưng, tay cầm cây bảo trượng/xẻng cán gỗ.

### 5.3. Bố cục xếp lớp đội hình chuẩn poster (Trang 1 & Trang 5)
Khi dàn cả nhóm theo đúng khung hình ảnh mẫu `672×670`, thứ tự lớp từ sau ra trước (`z-order`) và bố cục ngang cố định như sau:
1. **Nền trời & mây:** Trời xanh ngọc `#7FBFBE` → `#96CBC5`, khối mây trắng cuộn lớn dâng chéo từ trung cảnh bên trái (sau lưng Tiểu Trư Yêu) lên góc trên phải (sau lá cờ cam), rặng núi xa mờ sương `#88A5A1` ở mép phải.
2. **Đồi cỏ xanh:** Sườn đồi cỏ thoai thoải từ trên–phải/giữa xuống chân khung (`#BACD7C` → `#95B34F` → `#567935`), tiền cảnh điểm các cụm nét cỏ cọ mực `#365420`.
3. **Lớp hậu cảnh đoàn:** `co-anh-hung` (cột cờ gỗ & dải cờ cam răng cưa **「盖世英雄」**) cắm chếch sau vai trái (phía bên phải khung hình) của Khỉ Đột Tinh, vươn cao lên nền trời mây; `bach-ma` đứng sát sau lưng Chồn Vàng, đuôi xám hướng sang phải.
4. **Lớp trung tâm:** `ngokhong-dung` đứng giữa–sau, cao đồ sộ nhất, hai sợi lông trĩ vàng dài vươn cao (cánh phải lông trĩ hơi vắt qua mép trên lá cờ cam).
5. **Lớp tiền cảnh (trái → phải):** `batgioi-dung` ở bìa trái chống bồ cào gỗ → `tang-dung` ở giữa–trái đứng thấp nhất chắp tay ngay trước mép váy/chân Khỉ Đột → `satang-dung` ở bên phải ngồi trên kiện hành lý vuông, lưỡi xẻng cong nằm trên cỏ trước chân.
- **Vùng an toàn không va chạm chữ:**
  - *Trang 1 (Bìa):* Cụm đội hình + cờ + Bạch Mã đặt trên dải đồi cỏ từ trái sang giữa–phải (`x ≈ 35–680px`), chừa sạch góc trên trái cho tiêu đề `DỰ ÁN NỀN TẢNG / 88POLI` và cột phải (`x ≥ 724px`) cho sơ đồ `cover-flow`.
  - *Trang 5 (`canh-tay-tien`):* Cụm đội hình đặt trên sườn cỏ nửa dưới trái–giữa (`x ≈ 28–560px`), chừa sạch vùng quote phía trên trái (`y ≤ 175px`) và cổ sát Tây Thiên phía trên phải.

---

## 6. Bản đồ áp dụng lên 50 Slide (Phương án 2)

| Nhóm Slide | Thay đổi cụ thể | Tương phản & Lưu ý |
|---|---|---|
| **Trang 1 · Bìa (`s-cover`)** | Đổi nền sang bầu trời ban ngày xanh ngọc (`#7FBFBE` → `#96CBC5`), khối mây trắng cuộn chéo khổng lồ, núi mờ xa bên phải và sườn đồi cỏ xanh nắng sớm (`#BACD7C` → `#567935`) điểm nét cỏ mực. Dàn **đội hình đứng chuẩn poster** trên đồi cỏ: Tiểu Trư Yêu (`batgioi-dung`), Cóc Tinh (`tang-dung`), Khỉ Đột Tinh (`ngokhong-dung`), Chồn Vàng Tinh (`satang-dung`), Bạch Mã (`bach-ma`) phía sau và lá cờ cam **`co-anh-hung` (「盖世英雄」)** cao vút phấp phới bên phải đoàn. 4 vị Tiên Phật Cố vấn ngự mây trên tầng trời cao. | Chuyển chữ `HÀNH TRÌNH THỈNH CHÂN KINH CHÍNH SÁCH`, `DỰ ÁN NỀN TẢNG`, `88POLI` sang màu mực xanh rừng đậm `#153B28` / `#0E2B1C` (tương phản ≥ 7:1 trên nền trời xanh sáng) giữ ấn triện đỏ `#B53326`; cột `cover-flow` bên phải đặt trên nền kính kem/xanh mờ (`rgba(247,250,245,.82)` viền `#7AA896`, chữ `#153B28`, bước đang chọn `Poli88` nhấn cam cờ `#C65C34` / xanh F88) để nổi sắc nét. |
| **Trang 3 · Quote ảnh thật** | **Giữ nguyên 100%** (`assets/img/s05-photo.jpeg`). | Không chỉnh sửa. |
| **Trang 4 · Kinh thư tản mác (`canh-kinh-thu`)** | Đổi nền `canh-kinh-thu` từ xanh rừng tối sang bầu trời xanh ngọc – mây trắng cuộn – núi xa mờ – sườn đồi cỏ xanh nắng ấm. Giữ `cuon-giay-lon` và `dong-ho-so`, đặt `tang-chibi` (Cóc Tinh đứng chắp tay) và `ngokhong-chibi` (Khỉ Đột Tinh đan tay bụng) đứng trên đồi cỏ. | Chữ nâu/xanh đậm trên cuộn kinh giấy kem sẵn có càng hài hòa trên nền trời sáng; tăng bóng đổ nhẹ quanh cuộn kinh và đống hồ sơ để tách lớp rõ. |
| **Trang 5 · Quote Tây Thiên (`canh-tay-tien`)** | Đổi nền `canh-tay-tien` sang thảo nguyên đồi cỏ xanh + trời xanh ngọc + biển mây trắng cuộn lớn + cổ sát Tây Thiên ẩn hiện trên núi xa bên phải. Dàn đủ 4 nhân vật đứng/ngồi (`batgioi-dung`, `tang-dung`, `ngokhong-dung`, `satang-dung`) + `bach-ma` + cờ cam `co-anh-hung` tái hiện trực diện bố cục bức ảnh mẫu. | Quote giữ chữ màu mực đậm `#182920`, thanh `quote-bar` màu cam cờ `#C65C34` kèm viền vàng `#E6B325` đạt tương phản cao trên góc trời sáng phía trên bên trái. |
| **Trang 8 · Quote Vạn dặm (`troi-xanh` + `canh-len-duong`)** | Đổi `.troi-xanh` sang bầu trời xanh ngọc `#7FBFBE` → `#B5DCD5`; đổi `may-1..3` sang mây trắng gouache phồng đổ bóng `#D2E3DB`; đổi 3 lớp parallax `canh-len-duong` thành dãy núi mờ `#88A5A1` → sườn cỏ non `#95B34F` → đường cỏ xanh nắng ấm `#608639` / `#BACD7C`. Đoàn 4 nhân vật hành trình (`ngokhong-di`, `tang-di`, `batgioi-di`, `satang-di`) bước đi đều nhịp kèm lá cờ cam `co-anh-hung` nhỏ cắm/gắn theo đoàn. | Quote chữ mực đậm `#152920` nổi bật trên nền trời xanh ngọc phía trên. |
| **Trang 12 · Khi quy mô nở ra** | Thay nền tối `#0a3929` bằng bầu trời xanh ngọc – mây trắng – sườn đồi cỏ xanh Lãng Lãng; cập nhật `nui` thành núi xanh mờ `#7FA19B`. Giữ sơ đồ phễu `pheu`, `chuyengia-ban`, các thẻ `excel` / `cuon-giay` và `trinh-duyet`. | Đổi tiêu đề `KHI QUY MÔ NỞ RA, EXCEL CÒN THEO KỊP?` sang màu mực xanh rừng đậm `#153B28`; điều chỉnh sắc độ `pheu` (cam vàng bán trong suốt có viền `#C65C34`), mũi tên (`#C65C34`) và viền `.px-label` để nổi rõ trên nền sáng. |
| **Các trang mở Hồi (2, 7, 16, Hồi 4, Hồi 5 — `.s-kinh`)** | Giữ nguyên cấu trúc cuộn kinh thư trục gỗ & hiệu ứng lăn cuộn trong `deck.js`. Tinh chỉnh bảng điểm nhấn: bổ sung họa tiết mây Lãng Lãng sắc xanh ngọc/trắng kem và sắc cam cờ `#C65C34` cho viền/ấn triện để nối nhịp thị giác giữa cảnh phim và chương hồi. | Không thay đổi cơ chế `fx-top` / `drawRoller` của `deck.js`. |
| **Trang 15 · Phân vai và chuyển giao** | Giữ nền slide `.dark` xanh đậm F88 cho toàn bộ thẻ thông tin, thanh roster và 3 bước vận hành. Nâng cấp ô sân khấu **`.char-hero`** của từng thẻ nhân vật thành **khung cửa sổ cảnh phim Núi Lãng Lãng** (trời xanh ngọc `#7FBFBE`, mây trắng bồng bềnh và thảm cỏ xanh `#95B34F` dưới chân, viền khung vàng kim). Cập nhật nhãn `title` và căn lại `scale` của `.char-stage-art px-art` & `.roster-ava px-art` theo kích thước mới. | Ô `.char-hero.is-advisors` (4 vị Cố vấn) dùng nền trời xanh mây vàng hài hòa; chữ `.char-alias` bên dưới đặt trên dải băng xanh đậm `#153B28` hoặc nền tối mờ ở chân khung để chữ vàng `#F6E29C` dễ đọc 100% trên nền cỏ xanh. |
| **Các trang nội dung & screenshot (6, 9–11, 13–14, 17–50)** | Giữ nguyên nền xanh đậm – vàng F88 (và nền sáng ở Trang 48, 50) để làm nổi ảnh chụp màn hình sản phẩm `s20..s40`. Toàn bộ huy hiệu nhân vật góc trang (`.char-badge` trên 6, 9, 11, 13, 17, 19, 28, 33, 39 và minh họa trên 44, 45) tự động hiển thị bộ rig nhân vật mới; điều chỉnh nhẹ tọa độ/scale nếu chiều cao mới chênh vài pixel. | Kiểm tra từng trang có `.char-badge` đảm bảo không chạm tiêu đề hay viền slide. |
| **Công cụ xem kho hình (`pixel/catalog.html`)** | Cập nhật script hiển thị kích thước `wPx × hPx` cho các spec SVG/src thay vì đọc `spec.palette` gây lỗi JS, giúp kiểm tra toàn bộ 4 nhân vật (đứng/đi), Bạch Mã, cờ cam và các cảnh nền trên một trang duy nhất. | Nền xem thử nên có công tắc hoặc nền trung tính để soi cả viền mực lẫn mây trắng. |

---

## 7. Các quyết định thiết kế đã tự chốt (Design Calls)

Các chi tiết nhỏ không đòi hỏi làm phiền thêm nhưng đã được chốt rõ trong tài liệu này để user rà soát:
1. **Dáng đứng của Cóc Tinh (`tang-dung`, `tang-chibi`):** Đứng thẳng hai chân chắp tay niệm Phật như bức ảnh gốc (thay vì ngồi trên ngựa) để đảm bảo đúng tỷ lệ thấp nhất đoàn trên Bìa/Trang 5 và hiện rõ chân dung trên thẻ Trang 15; tư thế cưỡi chú Bạch Mã nhỏ chỉ dùng ở `tang-di` khi cả đoàn bước đi hành trình (Trang 8, Trang 13).
2. **Tách `bach-ma` thành prop độc lập:** Chú ngựa trắng nhỏ đứng sau lưng Chồn Vàng ở Trang 1 và Trang 5 đúng bố cục ảnh mẫu, còn `satang-dung` gồm Chồn Vàng ngồi kiện hành lý gọn gàng để không bị chật hay cắt mép khi đặt trong ô thẻ Trang 15 và góc Trang 44.
3. **Giữ chữ cờ gốc 「盖世英雄」:** Giữ nguyên 4 chữ thư pháp bản gốc trên lá cờ cam `co-anh-hung` để giữ trọn chất hài hước – tự hào của 4 tiểu yêu Núi Lãng Lãng.
4. **Đổi chữ Bìa & Trang 12 sang tone mực xanh rừng đậm `#153B28`:** Bắt buộc để đạt độ tương phản cao (≥ 7:1) khi nền chuyển sang bầu trời xanh ngọc – mây trắng ban ngày.
5. **Trang 1 dùng đội hình đứng chuẩn poster:** Vì bức ảnh mẫu có bố cục biểu tượng rất mạnh (4 tiểu yêu đứng/ngồi quanh Khỉ Đột + cờ cam cao vút + Bạch Mã phía sau), Trang 1 (Bìa) và Trang 5 ưu tiên hiển thị trọn vẹn bố cục đứng này; còn động tác bước hành trình (`*-di`) tỏa sáng ở Trang 8 (parallax cuộn vô tận), Trang 13 và chuỗi 5 trang chuyển phần Hồi 3 (Trang 17, 19, 28, 33, 39).

---

## 8. Phần để Builder chủ động (Left to the Builder)

- Tinh chỉnh vi sai tọa độ `left`/`top`/`scale` của từng `<px-art>` trên các trang 1, 4, 5, 6, 8, 9, 11, 12, 13, 15, 17, 19, 28, 33, 39, 44, 45 sao cho bàn chân bám đúng sườn cỏ, không che chữ và giữ đúng tỷ lệ cao–thấp giữa 4 thầy trò.
- Chia nhóm `<g class="rig-...">` và trễ pha `animation-delay` bên trong từng SVG để chuyển động thở, chớp mắt, bước chân, lông trĩ và lá cờ bay tự nhiên, mượt ở 60fps.
- Thiết kế đường cong SVG cụ thể của từng cụm mây gouache, đường dốc cỏ và nét cỏ mực sao cho tự nhiên, tránh cảm giác hình học cứng nhắc.
- Kiểm chứng trực quan bằng trình duyệt / chụp ảnh màn hình từng slide trọng yếu (1, 2, 4, 5, 6, 8, 9, 12, 15, 17, 44, 45) và `pixel/catalog.html` ở độ phân giải chuẩn `960×540` trước khi bàn giao.
