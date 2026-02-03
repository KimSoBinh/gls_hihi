<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header chỉ cho mobile -->
    <div class="md:hidden">
      <Header @toggle-sidebar="toggleSidebar" />
    </div>
    
    <!-- Sidebar -->
    <Sidebar 
      :is-open="sidebarOpen" 
      @filter-change="handleFilterChange" 
      @close-sidebar="closeSidebar"
    />
    
    <!-- Main Content -->
    <div class="md:ml-64">
      <div class="p-4 pt-16 md:pt-0 md:p-6 lg:p-8">
        <div class="max-w-6xl">
          <!-- Grid responsive: 1 cột mobile, 3 cột từ tablet trở lên -->
          <div class="grid gap-4 md:grid-cols-3 md:gap-6">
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
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import Header from '../components/Header.vue'
import Sidebar from '../components/Sidebar.vue'
import ModuleCard from '../components/ModuleCard.vue'

const currentFilter = ref('all')
// Kiểm tra kích thước màn hình để quyết định trạng thái sidebar ban đầu
const sidebarOpen = ref(false) // Mặc định đóng

// Theo dõi thay đổi kích thước màn hình
const handleResize = () => {
  if (window.innerWidth >= 768) {
    // Desktop: luôn mở sidebar
    sidebarOpen.value = true
  } else {
    // Mobile: đóng sidebar
    sidebarOpen.value = false
  }
}

// Khởi tạo trạng thái sidebar dựa trên kích thước màn hình
const initSidebar = () => {
  if (window.innerWidth >= 768) {
    sidebarOpen.value = true  // Desktop: mở
  } else {
    sidebarOpen.value = false // Mobile: đóng
  }
}

const toggleSidebar = () => {
  sidebarOpen.value = !sidebarOpen.value
}

const closeSidebar = () => {
  sidebarOpen.value = false
}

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
  {
    id: 3,
    title: 'Kế toán công nợ',
    subtitle: '',
    icon: 'chart',
    iconBg: 'bg-red-500',
    category: 'accounting',
    url: 'https://ktcn-dev.lsip.com.vn/login'
  },
  {
    id: 4,
    title: 'TMS đường bộ',
    subtitle: '',
    icon: 'video',
    iconBg: 'bg-blue-500',
    category: 'operation',
    url: '#'
  },
  {
    id: 5,
    title: 'Hóa đơn',
    subtitle: '',
    icon: 'document',
    iconBg: 'bg-blue-500',
    category: 'accounting',
    url: '#'
  },
  {
    id: 6,
    title: 'Phần mềm quản lý vật tư',
    subtitle: '',
    icon: 'cube',
    iconBg: 'bg-yellow-500',
    category: 'purchasing',
    url: '#'
  },
  {
    id: 7,
    title: 'TMS Tàu - Salan',
    subtitle: '',
    icon: 'cog',
    iconBg: 'bg-red-500',
    category: 'operation',
    url: '#'
  },
  {
    id: 8,
    title: 'Báo trì bảo dưỡng phương tiện xe',
    subtitle: '',
    icon: 'cog',
    iconBg: 'bg-yellow-500',
    category: 'maintenance',
    url: '#'
  },
  {
    id: 9,
    title: 'Kế toán',
    subtitle: '',
    icon: 'chart',
    iconBg: 'bg-purple-500',
    category: 'accounting',
    url: 'https://lookerstudio.google.com/u/0/reporting/cf5c09ff-7f9b-48dd-9109-55e4e3af85eb/page/p_11bjuz5cqd'
  },
  {
    id: 10,
    title: 'Báo trì bảo dưỡng phương tiện Tàu - Salan',
    subtitle: '',
    icon: 'cog',
    iconBg: 'bg-red-500',
    category: 'maintenance',
    url: '#'
  },
  {
    id: 11,
    title: 'Sale',
    subtitle: '',
    icon: 'chart',
    iconBg: 'bg-yellow-500',
    category: 'dashboard',
    url: 'https://lookerstudio.google.com/u/0/reporting/c6194573-d3a1-4733-9d67-10e26fb54fbb/page/p_h51w8px2pd'
  },
  {
    id: 12,
    title: 'Shipping',
    subtitle: '',
    icon: 'truck',
    iconBg: 'bg-red-500',
    category: 'dashboard',
    url: '#'
  },
  {
    id: 13,
    title: 'Vận hành',
    subtitle: '',
    icon: 'globe',
    iconBg: 'bg-blue-500',
    category: 'dashboard',
    url: 'https://lookerstudio.google.com/reporting/d4cb4c54-b4ba-4581-ac8e-8e40cbcaa3f2/page/p_qyt70ld9jd'
  },
  {
    id: 14,
    title: 'Cảng',
    subtitle: '',
    icon: 'search',
    iconBg: 'bg-purple-500',
    category: 'dashboard',
    url: '#'
  },
  {
    id: 15,
    title: 'Depot',
    subtitle: '',
    icon: 'cube',
    iconBg: 'bg-green-500',
    category: 'dashboard',
    url: '#'
  }
]

const filteredModules = computed(() => {
  if (currentFilter.value === 'all') {
    return allModules
  }
  return allModules.filter(module => module.category === currentFilter.value)
})

// Lifecycle hooks
onMounted(() => {
  initSidebar()                    // Khởi tạo trạng thái sidebar
  window.addEventListener('resize', handleResize)
  handleResize() // Kiểm tra kích thước ban đầu
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
})
</script>