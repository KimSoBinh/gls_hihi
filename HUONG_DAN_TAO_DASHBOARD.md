# 🚀 Hướng Dẫn Tạo Dashboard GLS Holdings

## 📋 Mục Lục
1. [Chuẩn Bị](#chuẩn-bị)
2. [Tạo Dự Án Vue.js](#tạo-dự-án-vuejs)
3. [Cấu Trúc Thư Mục](#cấu-trúc-thư-mục)
4. [Tạo Components](#tạo-components)
5. [Cấu Hình Router](#cấu-hình-router)
6. [Chạy Dự Án](#chạy-dự-án)
7. [Deploy với Ngrok](#deploy-với-ngrok)

---

## 🛠️ Chuẩn Bị

### Yêu cầu hệ thống:
- Node.js (v20+)
- npm hoặc yarn
- ngrok (để chia sẻ)

### Cài đặt ngrok:
```bash
# Tải ngrok từ https://ngrok.com/
# Hoặc dùng homebrew (macOS):
brew install ngrok/ngrok/ngrok

# Đăng ký tài khoản và lấy authtoken
ngrok config add-authtoken YOUR_TOKEN
```

---

## 🎯 Tạo Dự Án Vue.js

### 1. Tạo project mới:
```bash
npm create vue@latest gls-dashboard
cd gls-dashboard
npm install
```

### 2. Cài đặt dependencies:
```bash
npm install vue-router@4 @heroicons/vue @tailwindcss/forms
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

### 3. Cấu hình Tailwind CSS:
**tailwind.config.js:**
```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

---

## 📁 Cấu Trúc Thư Mục

```
src/
├── components/
│   ├── Sidebar.vue          # Menu sidebar
│   ├── ModuleCard.vue       # Card component cho modules
│   └── TopBar.vue           # Top navigation (optional)
├── views/
│   └── Dashboard.vue        # Main dashboard view
├── router/
│   └── index.js            # Vue Router config
├── App.vue                 # Root component
├── main.js                 # Entry point
└── style.css               # Global styles
```

---

## 🧩 Tạo Components

### 1. **src/style.css:**
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}
```

### 2. **src/components/Sidebar.vue:**
```vue
<template>
  <div class="w-64 bg-white shadow-lg h-screen fixed left-0 top-0">
    <!-- Logo -->
    <div class="p-6 border-b">
      <div class="flex items-center space-x-3">
        <div class="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
          <span class="text-white font-bold text-lg">GLS</span>
        </div>
        <div class="w-8 h-8 bg-yellow-500 rounded transform rotate-45"></div>
      </div>
    </div>

    <!-- Menu -->
    <div class="p-4">
      <h3 class="text-sm font-semibold text-gray-600 mb-4 uppercase">HỆ SINH THÁI GLS HOLDINGS</h3>
      
      <nav class="space-y-2">
        <a 
          v-for="item in menuItems" 
          :key="item.id"
          href="#" 
          @click.prevent="handleMenuClick(item.filter)"
          :class="[
            'flex items-center px-4 py-3 text-sm rounded-lg transition-colors',
            activeFilter === item.filter ? 'bg-blue-100 text-blue-700 font-medium' : 'text-gray-600 hover:bg-gray-50'
          ]"
        >
          {{ item.name }}
        </a>
      </nav>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const emit = defineEmits(['filterChange'])
const activeFilter = ref('all')

const handleMenuClick = (filter) => {
  activeFilter.value = filter
  emit('filterChange', filter)
}

const menuItems = [
  { id: 1, name: 'Tất cả', filter: 'all' },
  { id: 2, name: 'Phần mềm kế toán', filter: 'accounting' },
  { id: 3, name: 'Phần mềm mua hàng', filter: 'purchasing' },
  { id: 4, name: 'Phần mềm vận hành', filter: 'operation' },
  { id: 5, name: 'Phần mềm báo trí báo dưỡng', filter: 'maintenance' },
  { id: 6, name: 'Dashboard', filter: 'dashboard' }
]
</script>
```

### 3. **src/components/ModuleCard.vue:**
```vue
<template>
  <div 
    class="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow cursor-pointer"
    @click="handleClick"
  >
    <div class="flex items-center space-x-4">
      <div :class="[
        'w-12 h-12 rounded-xl flex items-center justify-center text-white text-xl',
        iconBg
      ]">
        <component :is="iconComponent" class="w-6 h-6" />
      </div>
      <div>
        <h3 class="font-semibold text-gray-900 text-lg">{{ title }}</h3>
        <p v-if="subtitle" class="text-gray-500 text-sm">{{ subtitle }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { 
  GlobeAltIcon, 
  MagnifyingGlassIcon, 
  CubeIcon,
  VideoCameraIcon,
  DocumentTextIcon,
  CogIcon,
  ChartBarIcon,
  ShoppingCartIcon,
  TruckIcon
} from '@heroicons/vue/24/outline'

const props = defineProps({
  title: String,
  subtitle: String,
  icon: String,
  iconBg: String,
  url: String
})

const iconComponents = {
  globe: GlobeAltIcon,
  search: MagnifyingGlassIcon,
  cube: CubeIcon,
  video: VideoCameraIcon,
  document: DocumentTextIcon,
  cog: CogIcon,
  chart: ChartBarIcon,
  cart: ShoppingCartIcon,
  truck: TruckIcon
}

const iconComponent = iconComponents[props.icon] || CubeIcon

const handleClick = () => {
  if (props.url && props.url !== '#') {
    window.open(props.url, '_blank')
  }
}
</script>
```

### 4. **src/views/Dashboard.vue:**
```vue
<template>
  <div class="min-h-screen bg-gray-50">
    <Sidebar @filter-change="handleFilterChange" />
    
    <div class="ml-64 p-8">
      <div class="max-w-6xl">
        <div class="grid grid-cols-3 gap-6">
          <ModuleCard
            v-for="module in filteredModules"
            :key="module.id"
            :title="module.title"
            :subtitle="module.subtitle"
            :icon="module.icon"
            :icon-bg="module.iconBg"
            :url="module.url"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import Sidebar from '../components/Sidebar.vue'
import ModuleCard from '../components/ModuleCard.vue'

const currentFilter = ref('all')

const handleFilterChange = (filter) => {
  currentFilter.value = filter
}

const allModules = [
  {
    id: 1,
    title: 'FBO',
    subtitle: '(Fast Bussiness Online)',
    icon: 'globe',
    iconBg: 'bg-blue-500',
    category: 'other',
    url: 'http://erp.globallogisticservice.com:8888/GLS/Main/Login.aspx'
  },
  {
    id: 2,
    title: 'Phần mềm đấu thầu',
    subtitle: '',
    icon: 'cart',
    iconBg: 'bg-green-500',
    category: 'purchasing',
    url: 'https://procurement.globallogisticservice.com/home'
  },
  // ... thêm các modules khác
]

const filteredModules = computed(() => {
  if (currentFilter.value === 'all') {
    return allModules
  }
  return allModules.filter(module => module.category === currentFilter.value)
})
</script>
```

---

## 🛣️ Cấu Hình Router

### **src/router/index.js:**
```javascript
import { createRouter, createWebHistory } from 'vue-router'
import Dashboard from '../views/Dashboard.vue'

const routes = [
  {
    path: '/',
    name: 'Dashboard',
    component: Dashboard
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
```

### **src/main.js:**
```javascript
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './style.css'

createApp(App).use(router).mount('#app')
```

### **src/App.vue:**
```vue
<template>
  <router-view />
</template>

<script setup>
// App component chỉ cần render router-view
</script>
```

---

## 🚀 Chạy Dự Án

### 1. Development mode:
```bash
npm run dev
```
→ Mở http://localhost:5173

### 2. Build production:
```bash
npm run build
```

### 3. Preview production:
```bash
npm run preview
```

---

## 🌐 Deploy với Ngrok

### 1. Chạy dự án:
```bash
npm run dev
# Hoặc npm run preview (cho production build)
```

### 2. Mở ngrok (terminal mới):
```bash
ngrok http 5173
# Hoặc ngrok http 4173 (nếu dùng preview)
```

### 3. Lấy URL public:
```
https://abc-def-ghi.ngrok-free.dev
```

### 4. Chia sẻ với người khác:
- Copy URL và gửi cho người khác
- Họ có thể truy cập từ bất kỳ đâu
- Lần đầu có thể hiện warning → click "Visit Site"

---

## 🔧 Troubleshooting

### Lỗi thường gặp:

1. **Port đã được sử dụng:**
```bash
# Thay đổi port
npm run dev -- --port 3000
```

2. **Ngrok không hoạt động:**
```bash
# Kiểm tra authtoken
ngrok config check
```

3. **Build lỗi:**
```bash
# Xóa node_modules và cài lại
rm -rf node_modules
npm install
```

---

## 📝 Ghi Chú

- **Vue 3 + Composition API**: Sử dụng cú pháp mới nhất
- **Tailwind CSS**: Styling nhanh và responsive
- **Heroicons**: Icons đẹp và nhất quán
- **Vue Router**: Navigation giữa các trang
- **Ngrok**: Chia sẻ localhost ra internet

---

## 🎯 Tính Năng Chính

✅ **Sidebar menu** với filter theo category
✅ **Grid layout** responsive 3 cột
✅ **Click to redirect** mở link trong tab mới
✅ **Hover effects** và transitions mượt
✅ **Mobile friendly** với Tailwind CSS
✅ **Easy deployment** với ngrok

---

**🚀 Chúc bạn thành công!**