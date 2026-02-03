<template>
  <div>
    <!-- Overlay cho mobile -->
    <div 
      v-if="isOpen" 
      class="fixed inset-0 z-40 bg-black bg-opacity-50 md:hidden"
      @click="$emit('closeSidebar')"
    ></div>
    
    <!-- Sidebar - Ẩn trên mobile, hiện cố định trên desktop -->
    <div 
      :class="[
        'fixed left-0 top-0 h-screen bg-white shadow-lg z-50 w-64 transition-transform duration-300',
        'md:translate-x-0', // Luôn hiển thị trên desktop (≥768px)
        isOpen ? 'translate-x-0' : '-translate-x-full' // Toggle trên mobile
      ]"
    >   
      <!-- Logo -->
      <div class="p-4 border-b">
        <div class="flex items-center justify-center space-x-2">
          <img 
            src="https://globallogisticservice.com/uploads/logogls.png" 
            alt="GLS Logo" 
            class="object-contain w-auto h-12"
          />
          <img 
            src="https://lsip.com.vn/wp-content/uploads/2023/11/LOGO-LSP_006900640_9@2x.png" 
            alt="LSIP Logo" 
            class="object-contain w-auto h-12"
          />
        </div>
      </div>

      <!-- Menu -->
      <div class="p-4">
        <h3 class="mb-4 text-sm font-bold text-gray-800">HỆ SINH THÁI GLS HOLDINGS</h3>
        
        <nav class="space-y-1">
          <a 
            v-for="item in menuItems" 
            :key="item.id"
            href="#" 
            @click.prevent="handleMenuClick(item.filter)"
            :class="[
              'block px-4 py-3 text-sm rounded-lg transition-colors',
              activeFilter === item.filter 
                ? 'bg-blue-100 text-blue-700 font-medium' 
                : 'text-gray-700 hover:bg-gray-50'
            ]"
          >
            {{ item.name }}
          </a>
        </nav>
        
        <!-- Login/Logout Button -->
        <div class="pt-6 mt-6 border-t">
          <button 
            v-if="!user"
            @click="goToLogin"
            class="block w-full px-4 py-3 text-sm text-blue-600 transition-colors rounded-lg hover:bg-blue-50"
          >
            Đăng nhập
          </button>
          <div v-else>
            <p class="mb-2 text-xs text-center text-gray-500">Xin chào, {{ truncatedName }}!</p>
            <button 
              @click="logout"
              class="block w-full px-4 py-3 text-sm text-red-600 transition-colors rounded-lg hover:bg-red-50"
            >
              Đăng xuất
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const props = defineProps({
  isOpen: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['filterChange', 'closeSidebar'])
const router = useRouter()
const activeFilter = ref('all')
const currentUser = ref(null)
const user = computed(() => currentUser.value)

const truncatedName = computed(() => {
  if (!user.value) return ''
  const name = user.value.full_name || user.value.username
  return name.length > 8 ? name.substring(0, 8) + '...' : name
})

const handleMenuClick = (filter) => {
  activeFilter.value = filter
  emit('filterChange', filter)
  // Chỉ đóng sidebar trên mobile (màn hình nhỏ hơn md: 768px)
  if (window.innerWidth < 768) {
    emit('closeSidebar')
  }
}
const goToLogin = () => {
  router.push('/login')
}

const logout = () => {
  localStorage.removeItem('user')
  currentUser.value = null
}

const checkUser = () => {
  const userData = localStorage.getItem('user')
  if (userData) {
    currentUser.value = JSON.parse(userData)
  }
}

onMounted(()=>{
  checkUser()
  window.addEventListener('storage',checkUser);
})

const menuItems = [
  { id: 1, name: 'Tất cả', filter: 'all' },
  { id: 2, name: 'Phần mềm kế toán', filter: 'accounting' },
  { id: 3, name: 'Phần mềm mua hàng', filter: 'purchasing' },
  { id: 4, name: 'Phần mềm vận hành', filter: 'operation' },
  { id: 5, name: 'Phần mềm báo trì bảo dưỡng', filter: 'maintenance' },
  { id: 6, name: 'Dashboard', filter: 'dashboard' }
]
</script>