# Customer Portal Backend API

Backend API cho hệ thống quản lý khách hàng sử dụng Node.js, Express và MySQL.

## 🚀 Cài đặt

### 1. Cài đặt dependencies
```bash
cd customer_portal_be
npm install
```

### 2. Tạo database
Chạy lệnh SQL trong file `database/schema.sql`:

```bash
mysql -u backend -P 3307 -h 127.0.0.1 < database/schema.sql
```

Hoặc import trực tiếp trong MySQL:
```bash
mysql -u backend -P 3307 -h 127.0.0.1
```

Sau đó copy nội dung file `database/schema.sql` và paste vào MySQL console.

### 3. Chạy server
```bash
# Development mode với nodemon
npm run dev

# Production mode
npm start
```

Server sẽ chạy tại: `http://localhost:3000`

## 📚 API Endpoints

### Khách hàng (Customers)

#### 1. Lấy tất cả khách hàng
```
GET /api/customers
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "Nguyễn Văn A",
      "email": "nguyenvana@example.com",
      "phone": "0901234567",
      "address": "123 Đường ABC, Quận 1, TP.HCM",
      "company": "Công ty TNHH ABC",
      "tax_code": "0123456789",
      "status": "active",
      "created_at": "2024-01-01T00:00:00.000Z",
      "updated_at": "2024-01-01T00:00:00.000Z"
    }
  ],
  "message": "Lấy danh sách khách hàng thành công"
}
```

#### 2. Lấy khách hàng theo ID
```
GET /api/customers/:id
```

#### 3. Tìm kiếm khách hàng
```
GET /api/customers/search?keyword=nguyen
```

#### 4. Tạo khách hàng mới
```
POST /api/customers
Content-Type: application/json

{
  "name": "Nguyễn Văn A",
  "email": "nguyenvana@example.com",
  "phone": "0901234567",
  "address": "123 Đường ABC",
  "company": "Công ty ABC",
  "tax_code": "0123456789"
}
```

#### 5. Cập nhật khách hàng
```
PUT /api/customers/:id
Content-Type: application/json

{
  "name": "Nguyễn Văn A Updated",
  "email": "nguyenvana@example.com",
  "phone": "0901234567",
  "address": "123 Đường ABC",
  "company": "Công ty ABC",
  "tax_code": "0123456789"
}
```

#### 6. Xóa khách hàng
```
DELETE /api/customers/:id
```

## 🗄️ Database Schema

### Bảng `customers`
| Cột | Kiểu | Mô tả |
|-----|------|-------|
| id | INT | Primary key, auto increment |
| name | VARCHAR(255) | Tên khách hàng (bắt buộc) |
| email | VARCHAR(255) | Email (bắt buộc, unique) |
| phone | VARCHAR(20) | Số điện thoại (bắt buộc) |
| address | TEXT | Địa chỉ |
| company | VARCHAR(255) | Tên công ty |
| tax_code | VARCHAR(50) | Mã số thuế |
| status | ENUM | Trạng thái (active/inactive) |
| created_at | TIMESTAMP | Ngày tạo |
| updated_at | TIMESTAMP | Ngày cập nhật |

## 🧪 Test API với curl

```bash
# Lấy tất cả khách hàng
curl http://localhost:3000/api/customers

# Tạo khách hàng mới
curl -X POST http://localhost:3000/api/customers \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "phone": "0900000000",
    "address": "Test Address"
  }'

# Tìm kiếm
curl "http://localhost:3000/api/customers/search?keyword=nguyen"
```

## 📝 Lưu ý

- Database phải được tạo trước khi chạy server
- User MySQL `backend` phải có quyền truy cập database `gls_dev`
- Port mặc định: 3000 (có thể thay đổi trong file .env)
- MySQL port: 3307
