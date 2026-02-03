<template>
  <div class="lg:hidden bg-white shadow-sm border-b px-4 py-3 flex items-center justify-between">
    <!-- Logo và Menu Toggle -->
    <div class="flex items-center space-x-3">
      <!-- Menu Toggle Button -->
      <button 
        @click="$emit('toggleSidebar')"
        class="p-2 rounded-md text-gray-600 hover:bg-gray-100"
      >
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
        </svg>
      </button>
      
      <!-- Logo -->
      <div class="flex items-center space-x-1">
        <img 
          src="https://globallogisticservice.com/uploads/logogls.png" 
          alt="GLS Logo" 
          class="h-8 w-auto object-contain"
        />
        <img 
          src="https://lsip.com.vn/wp-content/uploads/2023/11/LOGO-LSP_006900640_9@2x.png" 
          alt="LSIP Logo" 
          class="h-8 w-auto object-contain"
        />
      </div>
    </div>

    <!-- Login/User Info -->
    <div class="flex items-center">
      <button 
        v-if="!user"
        @click="goToLogin"
        class="px-4 py-2 text-sm text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
      >
        Đăng nhập
      </button>
      <div v-else class="flex items-center space-x-2">
        <span class="text-sm text-gray-700">
          Xin chào, {{ truncatedName }}
        </span>
        <button 
          @click="logout"
          class="px-3 py-1 text-xs text-red-600 hover:bg-red-50 rounded-md transition-colors"
        >
          Thoát
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'

defineEmits(['toggleSidebar'])

const router = useRouter()
const currentUser = ref(null)

const user = computed(() => currentUser.value)

const truncatedName = computed(() => {
  if (!user.value) return ''
  const name = user.value.full_name || user.value.username
  return name.length > 8 ? name.substring(0, 8) + '...' : name
})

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

onMounted(() => {
  checkUser()
  window.addEventListener('storage', checkUser)
})
</script>