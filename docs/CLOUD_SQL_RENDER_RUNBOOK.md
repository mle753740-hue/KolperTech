# CẨM NANG VẬN HÀNH: KẾT NỐI RENDER ↔ CLOUD SQL, BACKUP & ROLLBACK

Tài liệu này mô tả cấu hình bảo mật bắt buộc để vận hành Kolper trên Render kết nối tới Cloud SQL PostgreSQL hiện có (`ai-studio-f90e2c79`, vùng `asia-southeast1`) mà **không tạo thêm instance Cloud SQL mới** và **không phát sinh chi phí hạ tầng ngoài dự kiến**.

## 1. Chiến lược kết nối & mã hóa SSL/TLS

### Ưu tiên bảo mật
1. **Không cho phép kết nối TCP không mã hóa trong production:** `src/db/index.ts` sẽ từ chối khởi động nếu `NODE_ENV=production`, kết nối qua TCP và `SQL_SSL_MODE=disable`.
2. **Xác minh chứng chỉ đầy đủ (`verify-full`):**
   - Tải chứng chỉ `server-ca.pem` từ Google Cloud SQL (`Connections → Security → SSL mode: Allow only SSL connections`).
   - Đặt `SQL_SSL_MODE=verify-full` và nạp nội dung PEM (thay xuống dòng bằng `\n` hoặc đường dẫn file secret) vào biến `SQL_SSL_CA` trên Render.
   - Bật chế độ **`Allow only SSL connections`** trên Cloud SQL để chặn mọi kết nối thường từ bên ngoài.
3. **Phương án giới hạn truy cập mạng:**
   - Lấy danh sách **Static Outbound IP addresses** của dịch vụ Render và thêm đúng các CIDR `/32` đó vào mục **Authorized networks** của Cloud SQL. **Tuyệt đối không mở `0.0.0.0/0`.**
   - Khi mở rộng quy mô, cân nhắc đặt một **Cloud SQL Auth Proxy** (sidecar hoặc private VPC peering/Cloud Run connector) để thay thế IP allowlist tĩnh.
4. **Phân quyền database tối thiểu:**
   - Runtime (`SQL_USER` / `DATABASE_URL`) chỉ nên cấp quyền `SELECT`, `INSERT`, `UPDATE`, `DELETE` (không cấp `SUPERUSER`, `DROP TABLE`, `ALTER TABLE`).
   - Tài khoản quản trị schema (`SQL_ADMIN_USER`, `SQL_ADMIN_PASSWORD`) chỉ dùng trong bước chạy `npm run db:migrate` có kiểm soát.

## 2. Mục tiêu khôi phục đề xuất (RPO / RTO)

| Chỉ số | Mục tiêu đề xuất | Cơ chế đáp ứng |
|---|---|---|
| **RPO** (mức mất dữ liệu tối đa) | **≤ 15 phút** (với PITR) / **≤ 24 giờ** (bản sao lưu ngày) | Bật Automated Daily Backups (lưu tối thiểu 7–30 ngày) và Point-in-Time Recovery (PITR) trên Cloud SQL hiện có |
| **RTO** (thời gian khôi phục dịch vụ) | **≤ 60 phút** | Khôi phục snapshot / clone sang DB đích, kiểm chứng `npm run db:migrate` và smoke test `/api/health` + `/api/products` |

## 3. Quy trình Backup trước mỗi lần Migration / Release

1. **Snapshot Cloud SQL (bắt buộc trước thay đổi schema):**
   - Vào GCP Console → Cloud SQL → `ai-studio-f90e2c79` → **Backups → Create backup**.
2. **Logic dump dự phòng (nếu cần lưu ngoại tuyến):**
   ```bash
   pg_dump "host=$SQL_HOST port=5432 dbname=$SQL_DB_NAME user=$SQL_ADMIN_USER sslmode=verify-full sslrootcert=./server-ca.pem" \
     --format=custom --no-owner --no-privileges \
     --file="kolper-backup-$(date +%Y%m%d-%H%M%S).dump"
   ```
3. **Lưu trữ & kiểm tra:**
   - Mã hóa file dump và lưu vào kho riêng tư ngoài Git. **Không commit file `.dump`/`.sql` chứa dữ liệu thật.**

## 4. Quy trình Restore & diễn tập định kỳ

1. Tạo một database thử nghiệm tách biệt hoặc restore từ bản sao lưu Cloud SQL (chỉ khi đã xác nhận chi phí).
2. Khôi phục file logic dump (nếu dùng `pg_dump`):
   ```bash
   pg_restore --clean --if-exists --no-owner --no-privileges \
     -d "$TEST_DATABASE_URL" kolper-backup-YYYYMMDD-HHMMSS.dump
   ```
3. Kiểm chứng số lượng bản ghi cốt lõi:
   - `brands = 5`, `product_series = 7`, `laptop_models = 10`, `laptop_configurations = 10`, `laptop_specs = 10`, `sources >= 12`, `spec_citations >= 18`.
   - Kiểm tra 4 danh mục chuẩn (`laptops`, `smartphones`, `headphones`, `keyboards`).
   - Kiểm tra `GET /api/products?category=laptops&minRamGb=16` và `POST /api/compare`.

## 5. Rollback ứng dụng & Schema

- **Rollback ứng dụng:** Quay lại bản deploy trước trên Render (không chạy `drizzle-kit push` trên production).
- **Rollback schema:** Thiết kế mọi migration theo mô hình *expand-and-contract*:
  1. Release 1: chỉ thêm cột/bảng mới (`nullable` hoặc có default an toàn).
  2. Release 2: chuyển code sang đọc/ghi cấu trúc mới.
  3. Release 3: chỉ xóa cột cũ sau khi xác nhận ổn định và đã có backup.
- Nếu migration lỗi nghiêm trọng, khôi phục Cloud SQL từ snapshot tạo ngay trước release (không sửa ngược bảng đã mất dữ liệu bằng tay trên production).

## 6. Biến môi trường cần cấu hình trên Render

Xem đầy đủ tại `.env.example`. Các nhóm chính:
- Runtime DB: `DATABASE_URL` (hoặc `SQL_HOST`, `SQL_PORT`, `SQL_USER`, `SQL_PASSWORD`, `SQL_DB_NAME`), `SQL_SSL_MODE=verify-full`, `SQL_SSL_CA`
- Firebase Admin: `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY`
- Security: `ADMIN_EMAILS`, `ALLOWED_ORIGINS`, `RATE_LIMIT_*`
