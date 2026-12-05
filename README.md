# VNU Tests – Luyện thi Tiếng Anh Bậc 3 (B1)

Web app tĩnh, chạy hoàn toàn offline trên máy: không cần mạng, không gửi dữ liệu đi đâu.
Mở `index.html` là dùng được; tiến độ lưu trong trình duyệt.

## Nội dung

- **13 đề B1** (1 đề minh họa chính thức ULIS – ĐHQGHN, 5 đề luyện, 7 đề VNU bản mua):
  Reading 25 câu, Listening 20 câu, Writing 2 bài, Speaking 2 phần.
- **7 bài nghe VSTEP** (`vstep-listen-1..7`): 35 câu/bài, 4 lựa chọn, audio gốc.
- Thư viện Viết – Nói, 999 từ vựng, sổ tay mẹo thi.
- Giao diện dạng đề giấy: toàn bộ câu hỏi trên một trang cuộn, phiếu trả lời, đồng hồ, nút Nộp.
- Chấm tự động Reading/Listening; Writing/Speaking có bài mẫu và rubric tự chấm.

## Chạy

Cách 1 – mở trực tiếp:

```
index.html
```

Cách 2 – chạy static server (khuyến nghị nếu trình duyệt chặn file://):

```
python -m http.server 8000
# mở http://localhost:8000
```

## Đưa lên GitHub Pages

1. Tạo repo mới trên GitHub.
2. Trong thư mục này:

```
git remote add origin https://github.com/<username>/<repo>.git
git branch -M main
git push -u origin main
```

3. Vào **Settings → Pages**, chọn **Deploy from a branch**, branch `main`, folder `/ (root)`.

## Ghi chú

- Toàn bộ audio nằm trong `assets/audio/`; dung lượng repo khoảng 248 MB.
- Không có build step, không cần Node/Python để chạy.
- Nội dung B1 đã được kiểm key và soát ngữ nghĩa trước khi đóng gói.
