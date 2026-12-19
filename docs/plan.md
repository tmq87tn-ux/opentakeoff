# 17_Opentakeoff – OpenTakeoff bản tiếng Việt: bản kế hoạch

Cập nhật: 19/12/2026. Người dùng chính: anh Erik, dùng trên máy mình (không chuyên IT).

> Quy tắc cho AI: `AGENTS.md` (của dự án gốc, tiếng Anh, giữ nguyên). Mục lục tài liệu gốc: `docs/README.md`. File này chỉ là bản tóm tắt bằng tiếng Việt.

## Vấn đề app giải quyết
OpenTakeoff là phần mềm mã nguồn mở (AGPL-3.0) của Kentucky AI để đo bóc khối lượng trên bản vẽ (tường, sàn, cửa, thiết bị...), lập dự toán và gửi hồ sơ chào giá, chạy trên máy mình. Bản ở đây là bản sao (fork) anh lấy về, thêm phần dịch giao diện sang tiếng Việt và cách mở bằng bấm đúp trên Windows.

## App làm được gì (hiện trạng)
- Của dự án gốc: mở bản vẽ PDF/ảnh, công cụ đo/đếm/diện tích/ghi chú, tỉ lệ, dự toán, chào giá, xuất file, máy chủ MCP cho AI agent riêng. Các tính năng AI đọc bản vẽ nâng cao (mô hình trên marketplace) chạy trên máy chủ Kentucky AI, cần tài khoản và trả tiền theo dùng.
- Phần anh thêm (commit tự sao lưu 5cbaeac7 ngày 15/12/2026):
  - Dịch tiếng Việt: `frontend/src/locales/vi.json`, `frontend/src/i18n/vi-late.json`, `frontend/src/i18n/late.js` (dịch phần chữ hiện muộn), sửa nhỏ `frontend/src/boot.js`, `frontend/src/lib/suggestions.js`; test `scripts/test_i18n_late.mjs`.
  - `Mo OpenTakeoff.bat`: mở app (lần đầu tạo biểu tượng trên Desktop), chạy `.runtime\mo_app.py`, mở trình duyệt ở `http://127.0.0.1:8765/`.
  - `Cap nhat giao dien.bat`: dựng lại giao diện từ mã nguồn (vite build), xong bấm Ctrl+F5.

## Các màn hình / phần chính
- `backend/`: máy chủ FastAPI (Python 3.12). Test trong `backend/tests/`.
- `frontend/`: giao diện React + Vite; build ra `backend/static/`.
- `mcp/`: máy chủ MCP và các bộ máy Node mà backend gọi.
- `desktop/`: bản desktop (Tauri) của dự án gốc.
- `e2e/`, `evals/`, `scripts/`: test trình duyệt, đánh giá, công cụ cho lập trình viên.
- `.runtime/` (chỉ có trên máy, không đưa lên git qua `.git/info/exclude`): Python và Node chạy kèm, `mo_app.py`, `tieng-viet.patch` (bản vá tiếng Việt).

## Dữ liệu
- Lưu ở đâu: dự án, bảng giá, dự toán lưu trên máy (vị trí cụ thể: chưa rõ, cần anh xác nhận). Khoá riêng của máy để mã hoá thông tin đăng nhập: `%LOCALAPPDATA%\OpenTakeoff-TiengViet\khoa.json` (không được xoá/đổi).
- Gồm những gì: dự án, bản vẽ, khối lượng, dự toán, thư viện giá (theo README gốc).

## Ai được làm gì
- Chỉ một người dùng trên máy. Tài khoản Kentucky AI (tuỳ chọn) để dùng tính năng trả phí.

## Công nghệ và cách chạy
- Công nghệ: Python 3.12 + FastAPI, React + Vite, Node.js, MCP.
- Chạy thử trên máy: bấm đúp `Mo OpenTakeoff.bat` (hoặc biểu tượng OpenTakeoff trên Desktop). Lần đầu mất 1–2 phút.
- Sửa bản dịch xong: bấm `Cap nhat giao dien.bat`, rồi Ctrl+F5 trong trình duyệt.
- Bản đang dùng thật / phát hành ở: chạy trên máy anh. Git có `origin` = fork GitHub của anh (tmq87tn-ux/opentakeoff) và `upstream` = Kentucky-ai/opentakeoff. Có đẩy bản dịch lên fork hay gửi cho dự án gốc không: (chưa rõ, cần anh xác nhận).

## Kiểm tra
- Bộ kiểm tra của dự án gốc (xem `AGENTS.md`, mục Checks): `pytest` trong `backend/`, `npm run build` trong `frontend/`, `node scripts/test_*.mjs`.
- Phần tiếng Việt: `node scripts/test_i18n_late.mjs`; thử tay bằng cách mở app xem chữ.

## Việc còn dở / bước tiếp theo
- [ ] Mục tiêu tiếp theo với app này (dịch thêm, dùng thật cho bóc khối lượng, hay chỉ tham khảo): chưa rõ, cần anh xác nhận.
- [ ] Cách cập nhật khi dự án gốc ra bản mới mà không mất phần tiếng Việt (gợi ý có sẵn: `.runtime\tieng-viet.patch`): chưa rõ, cần anh xác nhận.
- [ ] Ghi app này vào `E:\VibeCode\DANH-MUC-APP.md` nếu chưa có (lúc đọc không thấy dòng 17_Opentakeoff).

## Quyết định đã chốt
- 15/12/2026: Thêm giao diện tiếng Việt và 2 file .bat để mở app/cập nhật giao diện (theo commit 5cbaeac7).
- Theo dự án gốc: không đưa key API, mật khẩu, tên khách hàng thật, bản vẽ khách hàng vào mã, test, tài liệu; tính năng trả phí chỉ đi qua tài khoản Kentucky AI.
