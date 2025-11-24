# API Nhà Của Yến Sào

## 📋 Tổng Quan

API backend cho hệ thống **Nhà Của Yến Sào** - một nền tảng thương mại điện tử chuyên về sản phẩm yến sào với các tính năng đầy đủ như quản lý người dùng, giao dịch, đầu tư, voucher, và thanh toán.

## 🚀 Công Nghệ Sử Dụng

### Backend Framework
- **NestJS** - Framework Node.js hiện đại
- **TypeScript** - Ngôn ngữ lập trình chính
- **TypeORM** - ORM cho database

### Database & Cache
- **MySQL** - Database chính
- **Redis** - Cache và session management

### Authentication & Security
- **JWT** - JSON Web Token cho xác thực
- **Passport** - Authentication middleware
- **bcrypt** - Mã hóa mật khẩu

### Third-party Services
- **Cloudinary** - Quản lý hình ảnh
- **PayOS** - Cổng thanh toán
- **ZNS Zalo** - Gửi tin nhắn
- **Nodemailer** - Gửi email

### Real-time & WebSocket
- **Socket.IO** - WebSocket cho real-time communication

## 📁 Cấu Trúc Dự Án

```
src/
├── base/                 # Base classes (DTO, Entity, Service)
├── classes/              # Utility classes
├── constants.ts          # Hằng số hệ thống
├── database/            
│   └── seeders/         # Database seeders
├── decorators/          # Custom decorators
├── entities/            # Database entities
├── exceptions/          # Custom exceptions
├── guards/              # Authentication guards
├── helpers/             # Utility helpers
├── middlewares/         # Express middlewares
├── modules/             # Feature modules
│   ├── auth/           # Xác thực & phân quyền
│   ├── user/           # Quản lý người dùng
│   ├── wallet/         # Quản lý ví điện tử
│   ├── transaction/    # Giao dịch
│   ├── investment/     # Đầu tư
│   ├── voucher/        # Voucher & khuyến mãi
│   ├── product/        # Sản phẩm
│   ├── pay-os/         # Thanh toán PayOS
│   ├── websocket/      # WebSocket real-time
│   └── ...            # Các modules khác
└── passports/          # Passport strategies
```

## 🛠️ Cài Đặt & Chạy Dự Án

### 1. Yêu Cầu Hệ Thống

- Node.js >= 18.x
- MySQL >= 8.0
- Redis >= 6.0
- npm hoặc yarn

### 2. Clone Repository

```bash
git clone <repository-url>
cd api-app-nhacuayensao
```

### 3. Cài Đặt Dependencies

```bash
npm install
```

### 4. Cấu Hình Environment

Tạo file `.env` từ `.env.example`:

```bash
cp .env.example .env
```

Cập nhật các biến môi trường:

```env
# Server Configuration
PORT=3001
NODE_ENV=development
CORS_ORIGIN=*

# Database Configuration
DB_HOST=localhost
DB_PORT=3306
DB_USERNAME=root
DB_PASSWORD=your_password
DB_DATABASE=nhacuayensao_db
DB_SYNC=true

# Redis Configuration
REDIS_HOST=127.0.0.1
REDIS_PORT=6379
REDIS_TTL=300
REDIS_DB=0

# JWT Configuration
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRES_IN=1h
JWT_REFRESH_EXPIRES_IN=7d

# Email Configuration
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587

# Cloudinary Configuration
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# PayOS Configuration
PAY_OS_CLIENT_ID=your_payos_client_id
PAY_OS_API_KEY=your_payos_api_key
PAY_OS_CHECKSUM_KEY=your_payos_checksum_key
PAY_OS_API_URL=https://api-merchant.payos.vn

# ZNS Zalo Configuration
API_URL_REFRESH_TOKEN=your_zalo_refresh_url
API_URL_ZNS=your_zalo_zns_url
ZNS_SECRET_KEY=your_zns_secret
ZNS_APP_ID=your_zns_app_id
ZNS_REFRESH_TOKEN=your_zns_refresh_token
```

### 5. Setup Database

Tạo database MySQL và chạy migration/seeder:

```bash
# Database sẽ tự động sync nếu DB_SYNC=true
npm run start:dev
```

### 6. Chạy Ứng Dụng

#### Development Mode
```bash
npm run start:dev
```

#### Production Mode
```bash
npm run build
npm run start:prod
```

#### Debug Mode
```bash
npm run start:debug
```

## 📖 API Documentation

### Swagger UI
Sau khi chạy server, truy cập Swagger documentation tại:
```
http://localhost:3001/swagger
```

### Base URL
```
http://localhost:3001/api/v1
```

## 🔐 Authentication

API sử dụng JWT Bearer Token cho authentication:

```javascript
// Header request
Authorization: Bearer <your_jwt_token>
```

### Login Endpoint
```http
POST /api/v1/auth/login
Content-Type: application/json

{
  "username": "your_username",
  "password": "your_password"
}
```

## 🌟 Tính Năng Chính

### 👤 Quản Lý Người Dùng
- Đăng ký, đăng nhập, xác thực
- Quản lý profile và KYC
- Hệ thống phân quyền (Role-based)

### 💰 Hệ Thống Ví Điện Tử
- Ví người dùng
- Nạp/rút tiền
- Lịch sử giao dịch

### 🛒 Sản Phẩm & Đơn Hàng
- Quản lý danh mục sản phẩm
- Giỏ hàng và đặt hàng
- Theo dõi đơn hàng

### 💎 Hệ Thống Đầu Tư
- Gói đầu tư sản phẩm
- Điều kiện và lợi nhuận
- Theo dõi portfolio

### 🎟️ Voucher & Khuyến Mãi
- Tạo và quản lý voucher
- Điều kiện áp dụng
- Ví voucher người dùng

### 💳 Thanh Toán
- Tích hợp PayOS
- Nhiều phương thức thanh toán
- Webhook xử lý kết quả

### 📊 Báo Cáo & Thống Kê
- Dashboard admin
- Báo cáo doanh thu
- Thống kê người dùng

### 🔔 Thông Báo Real-time
- WebSocket notifications
- Push notifications
- Email notifications

## 🧪 Testing

```bash
# Run unit tests
npm run test

# Run tests in watch mode
npm run test:watch

# Run test coverage
npm run test:cov

# Run e2e tests
npm run test:e2e
```

## 📝 Logging

Hệ thống sử dụng Winston cho logging:
- Logs được lưu trong thư mục `/logs`
- Tự động rotate logs hàng ngày
- Phân loại error và combined logs

## 🔧 Development Scripts

```bash
# Format code
npm run format

# Lint code
npm run lint

# Build project
npm run build
```

## 🐳 Docker (Optional)

```dockerfile
# Dockerfile example
FROM node:18-alpine

WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

EXPOSE 3001
CMD ["npm", "run", "start:prod"]
```

## 🔒 Security Features

- JWT token authentication
- Password hashing với bcrypt
- Input validation với class-validator
- CORS configuration
- Rate limiting (có thể thêm)
- SQL injection protection (TypeORM)

## 🚀 Deployment

### Production Checklist

1. ✅ Set `NODE_ENV=production`
2. ✅ Configure secure JWT secret
3. ✅ Set up SSL certificates
4. ✅ Configure production database
5. ✅ Set up Redis cluster
6. ✅ Configure monitoring
7. ✅ Set up logging
8. ✅ Configure backup strategy

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📞 Support

- Email: support@nhacuayensao.com
- Documentation: [API Docs](http://localhost:3001/swagger)

## 📄 License

This project is licensed under the UNLICENSED License.

---

**Developed with ❤️ by Nhà Của Yến Sào Team**