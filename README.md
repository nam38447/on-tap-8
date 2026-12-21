# Kho Ôn tập Lớp 8 — Web học thuộc đa môn

Website tĩnh (HTML/CSS/JS thuần, **không cần build**) giúp học thuộc nhanh nhiều môn lớp 8:
- **Trang chủ đa môn:** thanh tiến độ từng môn, chuỗi ngày học (streak), tìm kiếm câu hỏi xuyên suốt mọi môn.
- **5 chế độ ôn trong mỗi môn:** Mẹo nhớ theo cụm · Flashcard 3D lặp lại · Trắc nghiệm trộn + lọc Câu sai · Đúng/Sai theo tư liệu · Ngắn & Tự luận che từ khóa (Cloze).
- **Thi thử nhanh bấm giờ** (tối đa 10 câu ngẫu nhiên, quy đổi điểm /10).
- **Sao lưu / Khôi phục tiến độ** dạng file `.json`.

## Cách thêm môn học mới
Gửi ảnh chụp rõ đề cương môn mới vào chat (nhớ chụp thẳng, đủ sáng, không mất mép). Mình sẽ lọc dữ liệu thành file `subjects/<ten-mon>.js` và gắn vào `index.html` là xong!

Cấu trúc thư mục:
```
on-tap-8/
├── index.html
├── style.css
├── app.js
├── icon.svg
├── manifest.webmanifest
├── .nojekyll
└── subjects/
    ├── registry.js      # danh sách môn & khung môn chờ thêm
    └── su-dia-8.js      # Lịch sử – Địa lí 8 (Cuối kì 1)
```

## Đưa lên mạng miễn phí

### Cách 1: GitHub Pages (khuyên dùng)
1. Tạo tài khoản tại [github.com](https://github.com) → bấm **New repository** (đặt tên `on-tap-8`, chọn **Public**).
2. Trong repo vừa tạo → **Add file → Upload files** → tải toàn bộ file & thư mục `subjects/` bên trong `on-tap-8` → bấm **Commit changes**.
3. Vào **Settings → Pages → Build and deployment**:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` / `/ (root)` → **Save**
4. Chờ 1–2 phút, mở link `https://<ten-tai-khoan>.github.io/on-tap-8/`.
5. Trên Chrome điện thoại bấm menu ⋮ → **Thêm vào màn hình chính** để dùng như app!

> Lưu ý: nhớ tải cả file `.nojekyll` để GitHub Pages giữ nguyên toàn bộ file.

### Cách 2: Vercel
1. Đưa thư mục lên GitHub như bước 1–2 ở trên.
2. Đăng nhập [vercel.com](https://vercel.com) bằng GitHub → **Add New → Project** → chọn repo `on-tap-8`.
3. Để mặc định (không cần lệnh build) → bấm **Deploy**.
4. Mỗi lần thêm môn mới rồi đẩy file lên GitHub, web tự cập nhật sau vài giây!
