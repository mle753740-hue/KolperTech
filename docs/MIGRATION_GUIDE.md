# HƯỚNG DẪN MIGRATION THEO PHIÊN BẢN & ROLLBACK (DRIZZLE)

> **Nguyên tắc bắt buộc:** Không sử dụng `drizzle-kit push` để cập nhật production. Mọi thay đổi schema phải đi qua file migration SQL có phiên bản trong thư mục `drizzle/`.

## 1. Tạo migration mới (offline, không cần database credentials)

```bash
npm run db:generate
```

Thao tác này so sánh `src/db/schema.ts` với snapshot trong `drizzle/meta/` và sinh file SQL mới (`drizzle/XXXX_*.sql`).
**Bắt buộc review kỹ file SQL được sinh ra** trước khi commit (đặc biệt kiểm tra `DROP`, `ALTER ... TYPE`, `SET NOT NULL`).

## 2. Áp dụng migration trên database thử nghiệm / production

1. Tạo backup/snapshot Cloud SQL trước (xem `docs/CLOUD_SQL_RENDER_RUNBOOK.md`).
2. Chạy build backend để cập nhật `dist-server/migrate.js`:
   ```bash
   npm run build:server
   ```
3. Chạy migration với tài khoản `SQL_ADMIN_USER` / `SQL_ADMIN_PASSWORD` (hoặc `DATABASE_URL` có quyền DDL trên môi trường thử nghiệm):
   ```bash
   npm run db:migrate
   ```
4. Kiểm tra bảng theo dõi phiên bản `drizzle.__drizzle_migrations` và xác minh schema đích.

## 3. Baseline database hiện có (Phase A đã áp dụng 15 bảng bằng push)

Với database Cloud SQL hiện tại (`ai-studio-f90e2c79`) vốn đã tồn tại đủ 15 bảng từ Phase A, **KHÔNG chạy trực tiếp `0000_*.sql` để tạo lại bảng**. Thay vào đó, khi cần chuyển sang luồng `db:migrate` trên môi trường mới có quyền admin:

1. Chạy `0000_*.sql` trên **database thử nghiệm rỗng** trước để xác nhận SQL hợp lệ 100%.
2. Trên database hiện có, tạo schema `drizzle` và bảng `__drizzle_migrations`, ghi nhận duy nhất **hash SHA-256** và `created_at` (từ `drizzle/meta/_journal.json`) của migration `0000` sau khi xác nhận schema khớp 100% với `src/db/schema.ts`.
3. Từ migration `0001` trở đi, chỉ chạy `npm run db:migrate`.

## 4. Rollback khi có sự cố

- Drizzle không tự động sinh down-migration. Với mỗi migration thay đổi cấu trúc, viết file ghi chú rollback đi kèm hoặc thực hiện theo mẫu *expand-and-contract*:
  - Nếu lỗi xảy ra **trong transaction migration**: PostgreSQL tự rollback toàn bộ file SQL đó.
  - Nếu lỗi phát hiện **sau khi migration đã commit**: rollback bản ứng dụng trên Render trước, sau đó khôi phục Cloud SQL từ snapshot đã tạo trước deploy hoặc chạy down-migration đã kiểm thử trước trên staging.
