# CRUD — Express.js, Sequelize, MySQL

Ứng dụng web CRUD người dùng (thêm / xem danh sách / sửa / xóa), stack: **Express**, **Sequelize**, **MySQL**, giao diện **EJS**.

---

## Yêu cầu

- **Node.js** ≥ 18 (khuyến nghị LTS)
- **MySQL** — một trong hai cách:
  - **Docker** (khuyến nghị): [Docker Desktop](https://docs.docker.com/desktop/install/windows-install/) cho Windows, lệnh `docker` và `docker compose` chạy được trong terminal
  - Hoặc **MySQL cài trên máy** (XAMPP, MariaDB, v.v.)

---

## Cài đặt lần đầu

Trong thư mục project:

```bash
npm install
```

Tạo file môi trường (sao chép từ mẫu rồi chỉnh nếu cần):

```bash
copy .env.example .env
```

Trên PowerShell có thể dùng:

```powershell
Copy-Item .env.example .env
```

Đảm bảo **`DB_PASSWORD`** trong `.env` trùng với **`password`** trong `src/config/config.json` (mục `development`) — Sequelize CLI đọc `config.json` khi chạy migration; app khi chạy cũng dùng `.env` và file đó.

---

## Chạy MySQL bằng Docker

Cần **Docker Desktop** đã cài và đang chạy.

```bash
npm run docker:up
```

Đợi vài chục giây (lần đầu tải image có thể lâu hơn). Kiểm tra container:

```bash
docker ps
```

Xem log MySQL (tuỳ chọn):

```bash
npm run docker:logs
```

Dừng và giữ dữ liệu trong volume:

```bash
npm run docker:down
```

Mặc định: cổng **3306**, database **`crud_sequelize`**, mật khẩu root **`crudsecret`** (đổi trong `.env`: `MYSQL_ROOT_PASSWORD`, `DB_PASSWORD` và `config.json` cho khớp).

---

## MySQL không dùng Docker

1. Cài và khởi động MySQL.
2. Tạo database (tên trùng `DB_NAME` trong `.env`, mặc định `crud_sequelize`):

   ```sql
   CREATE DATABASE crud_sequelize CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   ```

3. Cập nhật `.env` và `src/config/config.json` (`development`: `username`, `password`, `host`, `database`).

---

## Migration & chạy server

Áp dụng migration (tạo bảng `users`):

```bash
npm run migrate
```

Khởi động ứng dụng (nodemon + babel-node):

```bash
npm start
```

Mặc định server: **http://localhost:8080** (đổi cổng bằng `PORT` trong `.env`).

---

## Đường dẫn chính

| Đường dẫn | Mô tả |
|-----------|--------|
| `GET /` | Chuyển tới form thêm |
| `GET /crud` | Form thêm người dùng |
| `POST /post-crud` | Gửi form thêm |
| `GET /get-crud` | Danh sách người dùng |
| `GET /edit-crud?id=` | Form sửa |
| `POST /put-crud` | Gửi form cập nhật |
| `GET /delete-crud?id=` | Xóa (có xác nhận trên trình duyệt) |

---