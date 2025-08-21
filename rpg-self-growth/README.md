
# RPG Self-Growth (LocalStorage Edition)

Website theo dõi & hỗ trợ phát triển bản thân theo phong cách bảng chỉ số trong game nhập vai.  
Triển khai **frontend tĩnh** (HTML/CSS/JS) dùng **LocalStorage** → chạy tốt trên **GitHub Pages** (không cần backend).

## Tính năng chính
- Đăng ký / Đăng nhập (LocalStorage – demo, không bảo mật).
- Trang **Stats**: quản lý 4 chỉ số (Sức khỏe, Trí tuệ, Trí khôn, Tinh thần) và **upload avatar**.
- Trang **Skills**: 4 kỹ năng mặc định + thanh thành thục (0–100), **quản lý kỹ năng** (thêm/xóa, không xóa được 4 mặc định).
- Trang **Progress**: tạo nhiệm vụ 2 loại:
  - **Cho Chỉ số**: người dùng quy định điểm cộng vào các chỉ số.
  - **Cho Kỹ năng**: người dùng quy định điểm cộng thành thục cho từng kỹ năng.
- Hoàn thành nhiệm vụ → cập nhật điểm tương ứng.

## Cấu trúc thư mục
```
rpg-self-growth/
├─ index.html          # Trang đăng nhập/đăng ký
├─ stats.html          # Trang quản lý chỉ số + avatar
├─ skills.html         # Trang kỹ năng + quản lý kỹ năng
├─ progress.html       # Trang tạo & quản lý nhiệm vụ
├─ assets/
│  ├─ styles.css
│  ├─ storage.js       # API LocalStorage (schema & helpers)
│  ├─ app.js           # UI helpers + navbar + auth guard
│  ├─ auth.js          # Đăng nhập/đăng ký
│  ├─ stats.js         # Logic trang Stats
│  ├─ skills.js        # Logic trang Skills
│  ├─ progress.js      # Logic trang Progress
│  └─ default-avatar.png
└─ README.md
```

## Chạy thử trên máy
1. Tải mã nguồn (hoặc file `.zip`) về máy, giải nén.
2. Mở `index.html` bằng trình duyệt (double-click).  
3. Đăng ký tài khoản → đăng nhập → chuyển sang các trang `stats.html`, `skills.html`, `progress.html`.

> Lưu ý: Dữ liệu lưu trong **LocalStorage** của trình duyệt. Nếu xoá dữ liệu duyệt web, dữ liệu sẽ mất. Không dùng mật khẩu quan trọng.

## Triển khai lên GitHub Pages
1. Tạo **public repository** trên GitHub, ví dụ: `rpg-self-growth`.
2. Upload toàn bộ các file & thư mục theo cây ở trên (giữ nguyên cấu trúc).
3. Vào **Settings → Pages**:
   - Source: chọn **Deploy from a branch**.
   - Branch: chọn `main` / `master`, folder `/root`.
4. Sau khi hệ thống build xong, URL của site sẽ xuất hiện tại phần **GitHub Pages**.  
   Truy cập `https://<username>.github.io/rpg-self-growth/` là chạy.

## Góp ý / mở rộng
- Thêm bộ nhớ đám mây (Firebase/Supabase) nếu muốn nhiều người dùng thực sự dùng chung online.
- Hash mật khẩu nếu cần bảo mật hơn (mặc dù LocalStorage vẫn không an toàn).
- Thêm biểu đồ, lịch, hay xuất/nhập dữ liệu JSON.
