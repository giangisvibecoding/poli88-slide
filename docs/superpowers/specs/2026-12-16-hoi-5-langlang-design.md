# Đặc tả Thiết kế: Hoàn thiện Hồi 5 (*Luyện Hỏa Nhãn Kim Tinh & Chặng Cuối*) theo Concept *Tiểu Yêu Quái Núi Lãng Lãng*

- **Ngày lập:** 2026-12-16
- **Dự án đích:** `Poli88_html` (`index.html`, `slides.css`, `tests/langlang-deck.test.mjs`)
- **Phạm vi tác động:** Hồi 5 — từ **Slide 48** đến **Slide 52** (5 trang cuối của bộ 52 slide `960×540`)
- **Hướng đã chốt:** Hướng 1 — Nâng cấp toàn diện Slide 48–52 đồng bộ ngôn ngữ hình tượng chuyển động của Hồi 4 và Concept *Tiểu Yêu Quái Núi Lãng Lãng* (giữ tổng số đúng **52 slide**)
- **Tài liệu nguồn đối chiếu:**
  - `docs/Poli88_slides.pdf` (trang 48–51: nội dung gốc Hồi 5, đặc biệt đủ 3 cột *Self reflection* và câu kết trang 51; lưu cục bộ làm tư liệu tham chiếu, không commit vào git)
  - `docs/superpowers/specs/2026-12-16-langlang-concept-design.md` (bảng màu, tạo hình rig SVG `<px-art>` 4 tiểu yêu + Bạch Mã + cờ cam `co-anh-hung`)

---

## 1. Mục đích & Lý do (Intent & Why)

Trong bộ slide **88POLI · Dự án nền tảng** (`52` trang `960×540`), các Hồi 1 → 4 đã được tái thiết kế trọn vẹn theo hai lớp thị giác ăn khớp:
- **Lớp tự sự hành trình:** Bầu trời ban ngày xanh ngọc (`#7FBFBE` → `#BCE0D9`), mây trắng gouache cuộn lớn, sườn đồi cỏ xanh nắng sớm (`#BACD7C` → `#567935`) và đoàn 4 tiểu yêu Núi Lãng Lãng dưới lá cờ cam **「盖世英雄」**.
- **Lớp kiến trúc & sản phẩm F88:** Khung nền xanh rừng đậm F88 (`radial-gradient` `#266B4A` → `#1F5C3F` → `#153D2A`) kết hợp đồ họa SVG hình tượng chuyển động (`.anim.flow`, `.anim.spin`, `.anim.ring`, `<animateMotion>`) và nhân vật `<px-art>` đứng gác/dẫn chuyện như ở Hồi 4 (Slide 43–47).

Ngược lại, **Hồi 5 (Slide 48–52)** hiện vẫn dừng ở bản dựng thô ban đầu với 4 khoảng trống lớn:
1. **Thiếu nội dung kết ở Slide 52 (`Self reflection`):** Ba cột bài học trong `index.html` vẫn đang để placeholder `[team bổ sung]` và thiếu hẳn câu châm ngôn kết bài ở chân trang, trong khi `docs/Poli88_slides.pdf` (trang 51) đã có đầy đủ toàn bộ 9 ý và câu kết.
2. **Đồ họa tĩnh đơn điệu ở Slide 49–51:** Vẫn là các hộp chữ phẳng kiểu nháp cũ, chưa có hình tượng trực quan chuyển động (lò luyện *Hỏa nhãn kim tinh*, luồng chảy dữ liệu có ranh giới bảo mật, 3 thẻ cửa ải tương tác nối về 3 câu hỏi mở bài ở Hồi 1) và hoàn toàn vắng bóng dàn nhân vật Núi Lãng Lãng.
3. **Lệch tông nền & sai số trang:** Slide 49 và 51 gắn cứng `style="background:#12291d"`; Slide 50 và 52 dùng nền trắng lẻ loi (`slide light act5`) làm đứt mạch nền xanh đậm F88; số trang `.pgno` bị gõ cứng sai (`51`, `52`, `57`) thay vì để `deck.js` tự đánh số `49`–`52`.
4. **Thông điệp cầu nối dữ liệu ở Slide 50 đã cũ:** Hộp ghi chú vàng nét đứt vẫn viết *"Định hướng bổ sung"* cho dữ liệu nối sang `NAMTD.JR`, trong khi đến ngày `2026-12-16` tầng nguồn Bronze `bi.nguon_*` trên 88POLI (11 bảng nguồn chỉ đọc + 1 view tra cứu theo ngày gồm mốc hiệu lực, văn bản, trường thay đổi siết/nới, điểm & bảng điểm 5C và ánh xạ 239 gói vay LOS) đã được triển khai hoàn chỉnh.

---

## 2. Mục tiêu, Ngoài phạm vi & Điều tuyệt đối tránh

### Mục tiêu (Goals)
- Tinh chỉnh cụm minh họa cuộn kinh mở **Slide 48 (`HỒI 5 · LUYỆN HỎA NHÃN KIM TINH`)** và thiết kế lại trọn vẹn **Slide 49, 50, 51, 52** theo ngôn ngữ hình tượng chuyển động + nhân vật `<px-art>` Núi Lãng Lãng.
- Điền **nguyên văn 100%** câu dẫn, 5 thẻ chủ đề, 3 cột bài học (*Hồi I · Dám thử*, *Hồi II · Va vấp*, *Hồi III · Trưởng thành* — 9 ý) và câu kết bài từ trang 51 của `docs/Poli88_slides.pdf` lên **Slide 52**.
- Đưa Slide 49, 50, 51 về chung khung nền xanh đậm F88 (`.slide.dark.act5`); đặt **Slide 52 (`Self reflection`)** trên cảnh bình minh bầu trời xanh ngọc – mây trắng – đồi cỏ Núi Lãng Lãng cùng đội hình 4 tiểu yêu + Bạch Mã + lá cờ cam **「盖世英雄」** để khép trọn vòng cung tự sự từ Trang 1 (Lên đường) đến Trang 52 (Về đích).
- Bổ sung tương tác spotlight 3 bước (`data-step="1..3"` + `data-pick="1..3"`, mặc định khi vào trang cả 3 thẻ đều sáng rõ 100%) cho 3 câu hỏi ở **Slide 51 (`Kiếp nạn 11/9`)**, tạo nhịp dẫn trực tiếp sang phần live demo `NAMTD.JR`.
- Chuẩn hóa thanh hành trình `.journey` và để trống `<span class="pgno"></span>` trên Slide 49–52 để `deck.js` tự động điền đúng số trang `49`, `50`, `51`, `52`.

### Ngoài phạm vi (Non-Goals)
- Không chỉnh sửa bất kỳ nội dung, bố cục hay tọa độ nào của **Slide 1 → Slide 47**.
- Không sửa `deck.js`, `styles.css`, `pixel/px.js`, `pixel/cast.js`, `pixel/walk.js`, `pixel/props.js`, `pixel/scenes.js` hay `pixel/catalog.html` (tận dụng 100% hệ icon `<symbol id="ic-...">` và thư viện `PX.lib` hiện có).
- Không chèn thêm slide kết quả số liệu chi tiết của `NAMTD.JR` vào giữa Slide 51 và 52 (phần trả lời định lượng thuộc phiên live demo `NAMTD.JR`, giữ tổng số slide của deck cố định là **52**).
- Không commit file nhị phân `docs/Poli88_slides.pdf` vào kho git `Poli88_html`.

### Điều tuyệt đối tránh (Anti-Goals)
- Không để bất kỳ chữ nào trên nền xanh đậm (Slide 49–51) hoặc nền trời sáng/thẻ kính mờ (Slide 52) có độ tương phản dưới chuẩn **WCAG AA `4.5:1`**.
- Không để thẻ nội dung, câu kết hay nhân vật `<px-art>` tràn khỏi khung `960×540`, đè lên thanh `.a5-eyebrow` (`top: 0; height: 25.5px` + viền dưới `3px` = `28.5px`), đè lên chữ trong thẻ, hoặc chạm thanh chân trang `.journey` / `.pgno` (`y ≥ 504px`).
- Không tạo trùng lặp `id="..."` trong `<svg><defs>` trên toàn bộ DOM (mọi gradient/clipPath inline nếu thêm ở Hồi 5 bắt buộc dùng tiền tố duy nhất `ll2-a5-*`).

---

## 3. Ràng buộc kỹ thuật (Constraints)

- **Canvas cố định `960×540`:** Mọi phần tử con trực tiếp của `<section class="slide ...">` có `position: absolute` theo quy tắc `.slide > * { position: absolute; }` trong `styles.css:84`. Các phần tử con bên trong container trung gian phải đặt `position` phù hợp hoặc dùng Flexbox/Grid bên trong container đã định vị.
- **Thanh tiêu đề hồi `.a5-eyebrow`:** Trong `slides.css:229-236`, `.a5-eyebrow` là thanh băng ngang toàn khung (`left: 0; top: 0; width: 960px; height: 25.5px; background: #1F5C3F; border-bottom: 3px solid #A23A34; box-shadow: inset 0 -1px 0 #E6B325`). Mọi tiêu đề `h1.a5-title` và huy hiệu góc trên phải đặt từ `top ≥ 38px` trở xuống.
- **Tự chứa 100% & chạy offline:** Chỉ dùng HTML, CSS trong `slides.css`, inline SVG, `<use href="#ic-..."/>` có sẵn ở đầu `index.html`, và `<px-art name="...">` đã đăng ký trong `PX.lib`.
- **Tương thích bộ kiểm thử tự động (`tests/langlang-deck.test.mjs`):**
  - Tổng số `<section class="slide...">` bắt buộc giữ nguyên **`52`**.
  - Tổng số trang mở hồi có `data-fx="cuon"` bắt buộc giữ nguyên **`5`** (Slide 2, 7, 16, 41, 48) và giữ `.kinh-roller`.
  - Mọi `<px-art name="...">` phải tồn tại trong `PX.lib`; mọi `id` trong `<defs>` của `index.html` không trùng với nhau và không trùng `PX.lib`.
- **Quản lý chuyển động:** Dùng các class chuyển động sẵn có (`.anim`, `.flow`, `.spin`, `.ring`, `.blink`, `.float`, `.drift`, `.pop`, `.rise`, `.c3-dash`) để tự động tạm dừng trên slide ẩn (`.slide:not(.on) .anim`) và tự tắt khi `prefers-reduced-motion: reduce`.

---

## 4. Các phương án đã cân nhắc & Lý do chọn (Approaches)

| Phương án | Mô tả | Đánh đổi | Kết luận |
|---|---|---|---|
| **Hướng 1 — Nâng cấp toàn diện Hồi 5 đồng bộ Hồi 4 & Concept Núi Lãng Lãng** | Giữ đúng 52 slide; chuyển Slide 49–51 thành bộ 3 trang xanh đậm F88 có đồ họa hình tượng động, tương tác 3 bước ở Slide 51 và cập nhật trạng thái cầu nối Bronze ở Slide 50; điền đủ nội dung *Self reflection* + câu kết từ PDF lên Slide 52 trên cảnh bình minh Núi Lãng Lãng cùng cả đoàn tiểu yêu về đích. | Cần dàn dựng kỹ bố cục SVG/CSS cho 4 trang nội dung + 1 trang mở hồi, kiểm tra sát tọa độ và độ tương phản. Đổi lại: mạch trình chiếu liền lạc từ trang 1 tới trang 52, giàu cảm xúc ở đoạn kết và khớp thực tế kỹ thuật. | **Đã chọn (User chốt Hướng 1)** |
| **Hướng 2 — Giữ bố cục & nền sáng/tối như PDF trang 48–51** | Chỉ chép bù 9 ý *Self reflection* + câu kết vào khung trắng/xanh cũ, sửa `.pgno` và gắn thêm 1–2 nhân vật góc trang. | Làm nhanh nhưng Slide 50 & 52 nền trắng bị lệch tông khỏi Hồi 3–4, đồ họa hộp chữ đơn sơ không xứng với chất lượng của 47 trang trước. | Loại |
| **Hướng 3 — Chèn thêm các slide kết quả số liệu *Kiếp nạn 11/9*** | Làm như Hướng 1 và thêm 3–4 slide biểu đồ trả lời trực tiếp 3 câu hỏi 11/9 trước trang *Self reflection*. | Phá vỡ cấu trúc 52 slide và trùng lặp với phần chuyển sang trình diễn trực tiếp (live demo) trên hệ thống `NAMTD.JR`. | Loại |

---

## 5. Thiết kế chi tiết từng Slide (Slide 48 → Slide 52)

### 5.1. Slide 48 · Cuộn kinh mở Hồi 5 (`class="slide s-kinh" data-fx="cuon"`)
- **Giữ nguyên khung cuộn kinh:** `.kinh-brocade.top/bot`, `.kinh-roller.left/right`, `.kinh-seal` (`HỒI<br>5`), `.kinh-title` (`LUYỆN HỎA NHÃN KIM TINH`), `.kinh-rule`, `.kinh-stamp` (`left: 834px; top: 404px`).
- **Nâng cấp cụm minh họa bên phải (`x: 636–876px, y: 120–370px`):**
  - Vẽ cụm **Hào quang Hỏa Nhãn** bằng SVG inline (`left: 664px; top: 156px; width: 176px; height: 176px`): vòng bát quái nét đứt xoay chậm (`.anim.spin`, stroke `#C65C34`), hai vòng xung đồng tâm (`.anim.ring`, stroke `#E6B325` và `#AD4320`), chính giữa là biểu tượng `#ic-eye` ánh đỏ–vàng kim nổi bật.
  - Điểm 2 cụm mây `#ic-may` trôi nhẹ (`.anim.drift`, màu xanh ngọc `#5B9E9A` và cam đất `#C65C34`) cùng vị cố vấn luyện đan `<px-art name="thai-thuong">` (`scale(0.82)`) ngự mây phía trên phải (`left: 790px; top: 120px`), mở lối sang lò luyện ở Slide 49.

### 5.2. Slide 49 · `Luyện Hỏa nhãn kim tinh` (Teaser `NAMTD.JR`, `class="slide dark act5"`)
- **Khung & Tiêu đề:**
  - Xóa inline `style="background:#12291d"`, dùng nền chuẩn `.slide.dark.act5` (`radial-gradient(circle at 82% 16%, #266B4A 0%, #1F5C3F 48%, #153D2A 100%)`).
  - Thanh `.a5-eyebrow`: `HỒI 5 · TEASER NAMTD.JR`.
  - Tiêu đề `h1.a5-title` (`left: 46px; top: 42px`): `Luyện Hỏa nhãn kim tinh`.
  - Phụ đề `.a5-sub` (`left: 46px; top: 86px`, chữ sáng `#c9ddd0` cỡ `15.5px` không nghiêng mờ): `Không chỉ thấy chỉ số biến động, mà còn tìm được manh mối giải thích biến động ấy.`
- **Bố cục 3 khối "Nguyên liệu → Lò luyện Hỏa nhãn → 3 Kết tinh" (`y: 134–466px`):**
  1. **Cột trái — Hai nguồn nguyên liệu (`left: 46px; width: 256px`):**
     - Nhãn vùng `.a4z` (`top: 134px`): `NGUYÊN LIỆU ĐẦU VÀO`.
     - **Thẻ 1 (`top: 162px; height: 112px`):** Icon `#ic-chart` tròn viền vàng + tiêu đề **`Số liệu danh mục`** + dải chip: `FPD9` · `Thu đúng hạn` · `Giải ngân & MOB`.
     - **Dấu cộng hội tụ (`left: 158px; top: 282px`):** Huy hiệu tròn vàng `#E6B325` chữ `+` đậm màu `#11291f`.
     - **Thẻ 2 (`top: 316px; height: 124px`, viền vàng nhẹ):** Icon `#ic-book` + tiêu đề **`Poli88 · Chân kinh`** + dải chip: `Mốc hiệu lực` · `Trường thay đổi` · `Điểm / Δ 5C` · `Văn bản căn cứ`.
  2. **Tâm điểm — Lò luyện `NAMTD.JR` & Luồng hạt sáng (`left: 302px..642px`):**
     - Lớp SVG kết nối (`left: 302px; top: 162px; width: 340px; height: 286px`):
       - 2 đường cong `.anim.flow` màu vàng `#E6B325` dẫn từ 2 thẻ trái hội tụ vào tâm lò (`x ≈ 170, y ≈ 143`), kèm 2 hạt tròn sáng chạy dọc đường dẫn bằng `<animateMotion>`.
       - 3 đường tia `.anim.flow` phóng từ mép phải lò luyện tới đúng tâm 3 thẻ đầu ra bên phải (`y ≈ 46, 143, 240`).
     - Khối **Lò Hỏa Nhãn `NAMTD.JR`** đặt chính giữa (`left: 356px; top: 184px; width: 232px; height: 232px`):
       - Vòng tròn ngoài nét đứt vàng `#E6B325` xoay chậm (`.anim.spin`), vòng lửa cam `#C65C34` phát xung (`.anim.ring`), nền tròn đồng tâm xanh ngọc đậm `#173828` → `#214B36` viền vàng kim `2px`.
       - Phía trên tâm là biểu tượng con mắt vàng rực (`#ic-eye`, `.glow-pulse`), ở giữa là dòng nhãn `ENGINE PHÂN TÍCH CHỈ SỐ DANH MỤC` và chữ lớn **`NAMTD.JR`** màu vàng sáng `#F4C95D`.
     - **Nhân vật đồng hành:** Đặt `<px-art name="ngokhong-dung">` (`left: 314px; top: 382px; transform: scale(0.68); transform-origin: 0 0`) đứng bên chân trái lò luyện ngước nhìn Hỏa Nhãn (nằm gọn trong khoảng trống dưới đường cong thứ hai, không chạm thẻ trái và không chạm `.journey` ở `y: 508px`).
  3. **Cột phải — Ba kết tinh đầu ra (`left: 642px; width: 272px`):**
     - Nhãn vùng `.a4z` (`top: 134px`): `KẾT TINH ĐẦU RA`.
     - 3 thẻ nổi viền vàng (`.a5-out-card`, cao `80px` tại `top: 162px`, `258px`, `354px`, hiệu ứng `.rise` nối tiếp `--d: .05s / .15s / .25s`):
       - Thẻ `01` (`#ic-eye`): **`Giả thuyết nguyên nhân`** — *Khoanh vùng mốc chính sách & phân khúc gây biến động*
       - Thẻ `02` (`#ic-chart`): **`Bằng chứng`** — *Đối chiếu định lượng chỉ số trước – sau mốc thay đổi*
       - Thẻ `03` (`#ic-sliders`): **`Câu hỏi kiểm chứng`** — *Gợi ý hướng đào sâu cho Rủi ro & Chính sách*
- **Chân trang:** `<ol class="journey dark">` (5 chặng, chặng 5 `Chặng cuối` có class `on`) + `<span class="pgno"></span>` rỗng (tự hiện `49`).

### 5.3. Slide 50 · `Từ văn bản đến dữ liệu khoản vay` (`class="slide dark act5"`)
- **Khung & Tiêu đề *(Design Call #1)*:**
  - Chuyển từ `slide light act5` nền trắng cũ sang `slide dark act5` nền xanh đậm F88 để mạch kỹ thuật Hồi 5 (Slide 49 → 50 → 51) đồng nhất hoàn toàn.
  - Thanh `.a5-eyebrow`: `HỒI 5 · LUYỆN HỎA NHÃN KIM TINH · TEASER NAMTD.JR`.
  - Tiêu đề `h1.a5-title` (`left: 46px; top: 42px; font-size: 30px`): `Từ văn bản đến dữ liệu khoản vay`.
  - Phụ đề `.a5-sub` (`left: 46px; top: 84px`): `Đưa tri thức chính sách vào đúng ngữ cảnh khoản vay, không sao chép dữ liệu khách hàng vào website`.
- **Thanh phân vùng ranh giới an toàn (`top: 122px`):**
  - Thanh nhãn trái (`left: 46px; width: 572px`): `VÙNG CHÍNH SÁCH · 88POLI (CHỈ LƯU QUY ĐỊNH NỘI BỘ, 0 DỮ LIỆU KH)` (viền xanh lá `#2E7D57`).
  - Cột mốc ranh giới một chiều giữa chặng 4 và chặng 5 (`left: 623px; top: 122px; height: 214px`): đường kẻ dọc nét đứt vàng `#E6B325` kèm huy hiệu khiên nhỏ `CHỈ ĐỌC`.
  - Thanh nhãn phải (`left: 632px; width: 282px`): `VÙNG PHÂN TÍCH · KHO F88 & NAMTD.JR` (viền vàng `#E6B325`).
- **Dây chuyền 6 chặng (`left: 46px; top: 152px; width: 868px; height: 182px`):**
  - 6 thẻ chặng rộng `134px`, cách nhau `12.8px`, nối bằng mũi tên nhỏ màu vàng sáng `#E6B325`; mỗi thẻ gồm vòng số `1..6`, icon `.ic4` (`28×28`), tên chặng đậm và mô tả phụ ngắn gọn:
    1. **`Văn bản`** (`#ic-doc`) — *QĐ, TB, tệp căn cứ ban hành*
    2. **`Web 88POLI`** (`#ic-web`, thẻ nhấn vàng `.hi`) — *Chuẩn hóa điều khoản & chấm 5C*
    3. **`PostgreSQL`** (`#ic-db`) — *Lưu theo cấu phần & hiệu lực*
    4. **`Vùng BI`** (`#ic-server`) — *Schema `bi` chỉ đọc & tầng `nguon_*`*
    5. **`Ghép kho khoản vay F88`** (`#ic-sliders`, thẻ nhấn vàng `.hi`) — *Khớp gói vay LOS, mã SP & ngày tạo HĐ*
    6. **`Dữ liệu phân tích`** (`#ic-chart`) — *Đầu vào chuẩn cho `NAMTD.JR`*
- **Dải cầu nối tầng nguồn Bronze (`left: 46px; top: 356px; width: 868px; height: 96px`) *(Design Call #2)*:**
  - Khung thẻ `.a5-bronze-note` (nền `#163827`, viền vàng `#E6B325` `1.5px`, bo góc `10px`), bên trái gắn huy hiệu vàng `CẦU NỐI BRONZE · BI.NGUON_*`, nội dung giữ trọn các ý của PDF và cập nhật đúng thực tế đã nối thông:
    - Dòng chính: `Đưa đầy đủ `**`điểm 5C từng trường`**`, `**`phiên bản bảng điểm`**`, `**`thay đổi trường (siết / nới)`**`, `**`căn cứ văn bản`**` và `**`bảng ánh xạ 239 gói vay LOS`**` ra tầng dữ liệu đầu ra cho `**`NAMTD.JR`**`.`
    - Dòng phụ nhỏ (`#bdd0c3`): `11 bảng nguồn + 1 view tra cứu theo ngày trong schema bi · Kết nối chỉ đọc (bi_doc), tách bạch tuyệt đối khỏi dữ liệu khách hàng.`
  - Góc phải bên trong/cạnh dải (`left: 832px; top: 362px`): đặt `<px-art name="satang-dung">` (`scale(0.76)`) giữ kiện hành lý dữ liệu (vùng chữ bên trái giới hạn `width: 630px` để không bao giờ chạm nhân vật).
- **Chân trang:** `<ol class="journey dark">` + `<span class="pgno"></span>` rỗng (tự hiện `50`).

### 5.4. Slide 51 · `Kiếp nạn 11/9` (Bài toán Demo `NAMTD.JR`, `class="slide dark act5"`)
- **Khung, Tiêu đề & Liên kết Hồi 1 *(Design Call #3)*:**
  - Nền chuẩn `.slide.dark.act5`. Thanh `.a5-eyebrow`: `HỒI 5 · BÀI TOÁN DEMO NAMTD.JR`.
  - Tiêu đề `h1.a5-title` (`left: 46px; top: 42px`): `Kiếp nạn 11/9`.
  - Huy hiệu chuyển mạch góc trên phải (`right: 46px; top: 48px`): pill viền vàng – chấm đỏ nháy `.anim.blink` mang chữ `BÀI TOÁN MỞ MÀN LIVE DEMO NAMTD.JR`.
  - Dải bối cảnh (`left: 46px; top: 102px; width: 868px; height: 64px`):
    - Thanh dọc `.quote-bar.kinh` bên trái (`#C65C34` viền `#E6B325`).
    - Nhãn nhỏ `MỘT CASE XUYÊN SUỐT · KHÉP VÒNG BA CÂU HỎI Ở HỒI 1`.
    - Dòng chính cỡ lớn (`21px`, `#fff`): **`Khách hàng mới vay ô tô · mốc thay đổi A-Score 11/9`**.
  - **3 Thẻ Cửa Ải Tương Tác (`left: 46px / 346px / 646px; top: 186px; width: 268px; height: 282px`):**
    - Khoảng hở `32px` giữa thẻ 1–2 và thẻ 2–3 chứa mũi tên nét đứt động `.c3-dash` giống Slide 10 (`.c3-card` rộng `268px`).
    - Mỗi thẻ gắn `data-step="1..3"` và `data-pick="1..3"` (không gắn `data-step-start` trên `<section>`, nên khi mở trang `step = 0` → **cả 3 thẻ đều sáng rõ 100%**; khi người thuyết trình bấm phím `→` hoặc click vào thẻ, từng cửa ải `1 → 2 → 3` được nâng sáng spotlight như Slide 10 trước khi chuyển sang Slide 52).
  - Cấu trúc từng thẻ (giữ nguyên văn 3 câu hỏi lớn của PDF trang 50, bổ sung nhãn vai trò Hồi 1 + gợi mở nguồn giải):
    1. **Thẻ 1 (`data-step="1" data-pick="1"`):**
       - Số tròn vàng `1` + icon `#ic-doc` + nhãn vai trò `CỬA ẢI CHÍNH SÁCH`
       - Câu hỏi lớn: **`Thay đổi gì?`**
       - Hộp manh mối dưới chân thẻ: `88POLI đối chiếu tức thì văn bản căn cứ, giá trị A-Score cũ → mới và độ lệch Δ điểm 5C tại mốc 11/9.`
    2. **Thẻ 2 (`data-step="2" data-pick="2"`):**
       - Số tròn vàng `2` + icon `#ic-chart` + nhãn vai trò `CỬA ẢI KINH DOANH`
       - Câu hỏi lớn: **`Kết quả giải ngân so với kế hoạch?`**
       - Hộp manh mối dưới chân thẻ: `Ghép gói vay ô tô LOS qua tầng Bronze để đo sản lượng giải ngân trước – sau 11/9 và % hoàn thành kế hoạch.`
    3. **Thẻ 3 (`data-step="3" data-pick="3"`):**
       - Số tròn vàng `3` + icon `#ic-eye` + nhãn vai trò `CỬA ẢI RỦI RO`
       - Câu hỏi lớn: **`Chất lượng tín dụng trước / sau thế nào?`**
       - Hộp manh mối dưới chân thẻ: `NAMTD.JR soi FPD & MOB theo cohort, tự động kết tinh giả thuyết nguyên nhân và bằng chứng kiểm chứng.`
  - **Nhân vật góc trang *(Design Call)*:** Đặt `<px-art name="batgioi-dung">` (`scale(0.58)`) ở góc phải dải bối cảnh (`left: 856px; top: 96px`) không chạm bất kỳ chữ hay thẻ nào.
- **Chân trang:** `<ol class="journey dark">` + `<span class="pgno"></span>` rỗng (tự hiện `51`).

### 5.5. Slide 52 · `Self reflection` — Chặng cuối về đích tại Núi Lãng Lãng (`class="slide act5 s-finale"`)
- **Khung cảnh nền bình minh Núi Lãng Lãng *(Design Call #4)*:**
  - Dùng nền bầu trời ban ngày xanh ngọc (`linear-gradient(180deg, #7FBFBE 0%, #98CCC6 54%, #C2E2DA 82%, #7AA244 82.5%, #567935 100%)`) kết hợp một lớp `<svg>` nền gouache nhẹ (ID tiền tố `ll2-a5-fin-*`): dải mây trắng phồng (`#F3F8F3` / `#D2E3DB`) lơ lửng phía chân trời, dãy núi mờ xa `#88A5A1` và sườn đồi cỏ xanh nắng sớm (`#BACD7C` → `#95B34F` → `#567935`) phủ dọc chân trang (`y: 418–540px`).
  - Giữ thanh `.a5-eyebrow` chuẩn ở `top: 0` (`HỒI 5 · CHẶNG CUỐI`).
- **Vùng tiêu đề & 5 chủ đề học được (`y: 34–98px`, tách rõ 2 hàng để không bao giờ va chạm ngang):**
  - **Hàng 1 (`y: 36px`):** Trái là tiêu đề `h1` (`left: 46px; top: 36px; font: 700 28px/30px var(--f-body); color: #153B28`): **`Self reflection`** *(bỏ ghi chú nháp `(riêng hoặc chung)` của file PDF; tương phản `#153B28` trên `#7FBFBE` đạt `7.8:1`)*. Phải là hàng 5 pill chủ đề (`right: 46px; top: 38px`, căn thẳng ngang tiêu đề kèm nhãn gọn `HỌC ĐƯỢC:` hoặc dải 5 pill `Tư duy nghiệp vụ` · `Dữ liệu` · `Công nghệ` · `Phối hợp` · `Triển khai` nền `rgba(251,253,251,.92)` viền `#1F5C3F` chữ `#153B28` `11.2px`).
  - **Hàng 2 (`y: 74px`):** Câu dẫn nghiêng đậm trải rộng độc lập dưới hàng 1 (`left: 46px; top: 74px; font: italic 700 13px/16px var(--f-body); color: #153B28`): `Sau mỗi chặng đường, điều đoàn mang về không chỉ là kinh thư, mà còn là những bài học từ chính hành trình đã qua.`
- **3 Thẻ Bài Học Kính Mờ Sáng (`top: 102px; height: 278px; width: 280px` tại `left: 46px`, `340px`, `634px`):**
  - Nền kính kem sáng độ đục cao (`rgba(251, 253, 251, 0.94)`), đổ bóng mềm xuống nền trời, dải màu nhấn `4px` ở đỉnh thẻ, chữ nội dung màu mực đậm `#182920` (`font: 400 13.2px/18.2px var(--f-body)`, tương phản `> 13:1`), giữ **nguyên văn từng chữ** của trang 51 `Poli88_slides.pdf`:
  1. **Thẻ 1 (Đỉnh & tiêu đề xanh rừng `#0B6B37`):**
     - Tiêu đề: **`Điều làm tốt`**
     - Huy hiệu nét đứt vàng–xanh: `HỒI I · DÁM THỬ`
     - 3 ý:
       - `Dám bước ra khỏi giải pháp quen thuộc để thử nghiệm hướng đi mới.`
       - `Linh hoạt triển khai theo Agile, liên tục lắng nghe và cải tiến.`
       - `Chủ động tìm đến cố vấn để tháo gỡ những điểm bế tắc.`
  2. **Thẻ 2 (Đỉnh & tiêu đề cam đất `#9E440B`):**
     - Tiêu đề: **`Điều chưa tốt`**
     - Huy hiệu nét đứt vàng–cam: `HỒI II · VA VẤP`
     - 3 ý:
       - `Mất nhiều thời gian để thống nhất hướng tiếp cận ban đầu.`
       - `Chưa phân định rõ vai trò và phạm vi phụ trách codebase.`
       - `Nguồn lực phát triển tập trung vào một thành viên, làm chậm quá trình cải tiến.`
  3. **Thẻ 3 (Đỉnh & tiêu đề lam đậm `#12568B`):**
     - Tiêu đề: **`Điều sẽ thay đổi ở dự án sau`**
     - Huy hiệu nét đứt vàng–lam: `HỒI III · TRƯỞNG THÀNH`
     - 3 ý:
       - `Thống nhất mục tiêu, vai trò và trách nhiệm ngay từ đầu.`
       - `Module hóa hệ thống để tăng khả năng phát triển song song.`
       - `Nhận diện và kiểm soát rủi ro để chủ động nắm bắt cơ hội.`
- **Câu kết hành trình & Đội hình Tiểu Yêu về đích (`y: 392–502px`):**
  - **Thẻ câu kết (`left: 46px; top: 396px; width: 612px; height: 92px`):** Khung giấy kem ấm (`rgba(255, 251, 240, 0.94)`), viền trái dày `4.5px` màu cam cờ `#C65C34` + chỉ vàng `#E6B325`, chứa nguyên văn câu kết ở đáy trang 51 PDF (`font: italic 700 15.2px/22px var(--f-body); color: #153B28`):
    > *“Quản trị rủi ro không chỉ là ngăn điều xấu xảy ra, mà còn là tạo điều kiện để những điều tốt đẹp hơn trở thành hiện thực.”*
  - **Cụm đội hình về đích trên đồi cỏ (`x: 676–932px, y: 382–500px`):**
    - Dàn đủ 4 tiểu yêu + Bạch Mã + lá cờ cam **「盖世英雄」** đứng trên gò cỏ cao bên phải theo đúng thứ tự lớp từ sau ra trước (`co-anh-hung` → `bach-ma` → `ngokhong-dung` → `batgioi-dung` → `tang-dung` → `satang-dung`) ở tỷ lệ thu gọn hài hòa (`scale ≈ 0.48–0.56`), chân đặt vững trên thảm cỏ, không chạm thẻ câu kết (`x ≤ 658px`) và không chạm thanh chân trang (`y ≥ 504px`).
- **Chân trang (`top: 504px; height: 36px`):** Dải chân xanh rừng đậm `#0E291C` viền trên vàng `#C9A24A` (đồng điệu với `.cover-footer` của Trang 1!) chứa `<ol class="journey dark">` (chặng 5 `Chặng cuối` sáng vàng) và `<span class="pgno"></span>` rỗng (tự hiện `52` màu vàng sáng `#F0C65A`).
- **Chuẩn tương phản chân trang Hồi 5 (Slide 49–52):** Nâng độ tương phản cho `.journey.dark` và `.act5 .pgno` trong `slides.css` đạt WCAG AA ≥ `4.5:1` (chữ bước thường `#B6D0BF`, số trong bước thường `#DDF0E3` trên `#264B38`, số trong bước `.on` `#FFF3B0` trên `#163827`, `.act5 .pgno` màu `#F0C65A`).

---

## 6. Các quyết định thiết kế đã tự chốt (Design Calls)

Để không làm mất thời gian hỏi lắt nhắt, 5 quyết định dưới đây đã được tự chốt dựa trên mạch thiết kế sẵn có của `Poli88_html` — user có thể duyệt nguyên hoặc yêu cầu đổi bất kỳ điểm nào:

1. **Đổi Slide 50 sang nền xanh đậm F88 (`.slide.dark.act5`):** Giúp bộ 3 trang kiến trúc & phân tích `NAMTD.JR` (Slide 49 → 50 → 51) liền một mạch thị giác với Hồi 3–4, không bị chói trắng giữa chừng.
2. **Cập nhật dải chú thích dưới Slide 50 từ *"Định hướng bổ sung"* thành *"Cầu nối Bronze · `bi.nguon_*`"*:** Vẫn giữ đủ 4 thành phần dữ liệu nêu trong PDF (*điểm 5C từng trường, phiên bản bảng điểm, thay đổi trường, căn cứ*) và bổ sung *bảng ánh xạ 239 gói vay LOS* để phản ánh đúng kết quả kỹ thuật đã hoàn thành cho `NAMTD.JR`.
3. **Spotlight 3 bước (`data-step="1..3"`) mặc định sáng cả 3 thẻ ở Slide 51 (`Kiếp nạn 11/9`):** Khi mới mở trang (hoặc xuất PDF/xem nhanh), cả 3 câu hỏi đều sáng rõ 100%; khi thuyết trình bấm `→` (hoặc click từng thẻ), từng cửa ải *Chính sách → Kinh doanh → Rủi ro* sẽ nổi bật lần lượt để dẫn sang live demo `NAMTD.JR`.
4. **Đặt Slide 52 (`Self reflection`) trên cảnh bình minh Núi Lãng Lãng + đội hình về đích & bỏ chữ nháp `(riêng hoặc chung)`:** Trong PDF tiêu đề ghi `Self reflection (riêng hoặc chung)` (ghi chú hướng dẫn lúc làm template); bản chính thức hiển thị gọn là **`Self reflection`**, đặt trên bầu trời xanh ngọc – đồi cỏ xanh cùng cả đoàn tiểu yêu dưới lá cờ cam để khép vòng trọn vẹn với Trang 1 (Bìa).
5. **Dùng số trang tự động (`<span class="pgno"></span>` rỗng) trên Slide 49–52:** Để `deck.js` tự đánh số `49`, `50`, `51`, `52` khớp chính xác tổng `52` slide của bộ HTML thay cho các số rời `51`, `52`, `57` bị gõ cứng từ bản nháp cũ.

---

## 7. Phần để Builder chủ động (Left to the Builder)

- Tinh chỉnh vi sai tọa độ `left` / `top` / `width` / `scale` của từng thẻ, đường cong SVG `.anim.flow` và nhân vật `<px-art>` trên Slide 48–52 để bố cục thoáng, cân đối trên khung `960×540`.
- Đặt tên class CSS riêng cho Hồi 5 trong `slides.css` (ví dụ `.a5-*`, `.s-finale`) gọn sạch, dọn hoặc ghi đè các class Hồi 5 nháp cũ (`.glass`, `.engine`, `.pipeline`, `.note5`, `.q5`, `.reflect`) mà không ảnh hưởng tới bất kỳ slide nào từ 1 đến 47.
- Bổ sung bài test tự động cho Hồi 5 trong `tests/langlang-deck.test.mjs` (kiểm tra không còn `[team bổ sung]`, có đủ 3 cột *Self reflection* + câu kết, không còn `.pgno` gõ cứng `51`/`52`/`57`, `data-step="1..3"` trên Slide 51, độ tương phản WCAG ≥ `4.5:1` và không trùng SVG ID).
- Chụp ảnh màn hình bằng trình duyệt headless cho cả 5 trang (`#48`, `#49`, `#50`, `#51`, `?step=1..3#51`, `#52`) và kiểm chứng trực quan bằng mắt trước khi bàn giao.
