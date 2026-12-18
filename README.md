# Trang tài liệu Manager VPN

Trang hướng dẫn sử dụng tool **Manager VPN** (biến tài khoản VPN thành proxy IPv4), làm bằng [Starlight](https://starlight.astro.build) (Astro).
Mỗi trang là một file `.mdx`: chữ thường kèm vài khối đặc biệt, sửa bằng VS Code hay Notepad đều được.
Khung trang nhân bản từ trang docs LVC Auto Post, cách dựng xem `LAM-WEB-DOCS-CHO-TOOL-MOI.md`.

Địa chỉ dự kiến: **https://vpndocs.lvcmedia.vn** (đổi ở `SITE` trong `astro.config.mjs` nếu dùng tên miền khác).

## 1. Thay video hướng dẫn

Chỉ cần sửa một file: `src/data/videos.ts`. Dán link YouTube vào giữa hai dấu nháy của `url`:

```ts
'bat-dau-cai-dat': { url: 'https://youtu.be/abc123XYZ_0', title: '...', en: '...' },
```

- Link dạng nào cũng được: `youtube.com/watch?v=…`, `youtu.be/…`, `youtube.com/shorts/…`, hoặc chỉ mã 11 ký tự.
- Để trống `''` thì trang hiện khung "Video hướng dẫn đang được cập nhật".
- Video phải để **Công khai** hoặc **Không công khai** (chế độ Riêng tư không nhúng được).
- **Đừng đổi tên mã bên trái**: các bài gọi video bằng mã đó.

## 2. Thêm, bớt, đổi thứ tự bài

Sửa `src/data/navigation.mjs` (mục lục sidebar và thứ tự nút Trang trước / Trang sau). File bài nằm ở
`src/content/docs/<nhóm>/<bài>.mdx` (tiếng Việt) và `src/content/docs/en/<nhóm>/<bài>.mdx` (tiếng Anh).

## 3. Chạy trên máy

```bat
npm install
npm run dev
```

Mở `http://localhost:4321`. Ô tìm kiếm chỉ chạy sau `npm run build` rồi `npm run preview`.

## 4. Đưa lên mạng (Cloudflare Workers)

Cloudflare chạy `npm run build` rồi `npx wrangler deploy` (đọc `wrangler.jsonc`, tên Worker `lvc-vpn-manager-webdocs`).
Mỗi lần `git push` lên GitHub là trang tự cập nhật sau 1–2 phút. Đặt biến môi trường `NODE_VERSION` = `22`.
Gắn tên miền ở **Workers & Pages → lvc-vpn-manager-webdocs → Settings → Domains & Routes → Custom domain**.

## 5. Lưu ý khi viết bài

- Chép đúng chữ trên giao diện tool (kể cả emoji). Nút bấm đặt trong `<kbd>…</kbd>`, tên tab và tên ô viết **đậm**.
- Không đưa email, mật khẩu, cookie, khoá API, key bản quyền thật vào bài hay ảnh chụp.
- Không ghi mật khẩu giải nén gói tool vào trang này (trang công khai).
- Chỗ chưa chắc chắn đánh dấu `{/* CẦN XÁC NHẬN: ... */}` (không hiện trên trang), kiểm lại trước khi phát hành.
