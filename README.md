# 🏢 GLS Holdings Dashboard

Dashboard quản lý hệ sinh thái phần mềm của GLS Holdings với giao diện hiện đại và tính năng filter theo danh mục.

## 🎯 Tính Năng

- ✅ **Sidebar Menu**: Filter theo danh mục phần mềm
- ✅ **Grid Layout**: Hiển thị modules theo dạng card 3 cột
- ✅ **Click to Redirect**: Chuyển hướng đến các hệ thống tương ứng
- ✅ **Responsive Design**: Tương thích mọi thiết bị
- ✅ **Modern UI**: Sử dụng Tailwind CSS và Heroicons

## 🛠️ Công Nghệ

- **Vue 3** - Framework frontend
- **Vue Router** - Routing
- **Tailwind CSS** - Styling
- **Heroicons** - Icon system
- **Vite** - Build tool

## 🚀 Cài Đặt và Chạy

### 1. Clone project:
```bash
git clone <repository-url>
cd gls-dashboard
```

### 2. Cài đặt dependencies:
```bash
cd fe
npm install
```

### 3. Chạy development:
```bash
npm run dev
```

### 4. Build production:
```bash
npm run build
```

## 🌐 Deploy với Ngrok

### 1. Chạy ứng dụng:
```bash
npm run dev
```

### 2. Mở ngrok (terminal mới):
```bash
ngrok http 5173
```

### 3. Chia sẻ URL public với người khác

## 📁 Cấu Trúc Project

```
fe/
├── src/
│   ├── components/
│   │   ├── Sidebar.vue          # Menu sidebar
│   │   ├── ModuleCard.vue       # Card component
│   │   └── TopBar.vue           # Top navigation
│   ├── views/
│   │   └── Dashboard.vue        # Main dashboard
│   ├── router/
│   │   └── index.js            # Router config
│   ├── App.vue                 # Root component
│   ├── main.js                 # Entry point
│   └── style.css               # Global styles
├── package.json
└── vite.config.js
```

## 🎨 Danh Mục Modules

### Phần mềm kế toán:
- Kế toán công nợ
- Hóa đơn  
- Kế toán

### Phần mềm mua hàng:
- Phần mềm đấu thầu
- Phần mềm quản lý vật tư

### Phần mềm vận hành:
- TMS đường bộ
- TMS Tàu - Salan

### Phần mềm báo trí báo dưỡng:
- Báo trí báo dưỡng phương tiện xe
- Báo trí báo dưỡng phương tiện Tàu - Salan

### Dashboard:
- Sale
- Shipping
- Vận hành
- Cảng
- Depot

## 🔗 Links Hệ Thống

- **FBO**: http://erp.globallogisticservice.com:8888/GLS/Main/Login.aspx
- **Phần mềm đấu thầu**: https://procurement.globallogisticservice.com/home
- **Kế toán công nợ**: https://ktcn-dev.lsip.com.vn/login
- **Kế toán**: https://lookerstudio.google.com/u/0/reporting/cf5c09ff-7f9b-48dd-9109-55e4e3af85eb/page/p_11bjuz5cqd
- **Sale**: https://lookerstudio.google.com/u/0/reporting/c6194573-d3a1-4733-9d67-10e26fb54fbb/page/p_h51w8px2pd
- **Vận hành**: https://lookerstudio.google.com/reporting/d4cb4c54-b4ba-4581-ac8e-8e40cbcaa3f2/page/p_qyt70ld9jd

## 📖 Hướng Dẫn Chi Tiết

- [📋 Hướng dẫn tạo dashboard](./HUONG_DAN_TAO_DASHBOARD.md)
- [🌐 Hướng dẫn sử dụng Ngrok](./HUONG_DAN_NGROK.md)

## 🤝 Đóng Góp

1. Fork project
2. Tạo feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Mở Pull Request

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

## 📞 Liên Hệ

**GLS Holdings** - Global Logistic Service

---

**🚀 Made with ❤️ by GLS Holdings Team**