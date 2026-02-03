<template>
  <div class="flex items-center justify-center min-h-screen bg-gray-50">
    <div class="w-full max-w-md space-y-8">
      <div>
        <!-- Logo -->
        <div class="flex items-center justify-center space-x-2">
          <img 
            src="https://globallogisticservice.com/uploads/logogls.png" 
            alt="GLS Logo" 
            class="object-contain w-auto h-20"
          />
        </div>
        <h2 class="mt-6 text-3xl font-extrabold text-center text-gray-900">
          {{ isLogin ? 'Đăng nhập' : 'Đăng ký' }}
        </h2>
      </div>
      
      <form class="mt-8 space-y-6" @submit.prevent="handleSubmit">
        <div class="space-y-4">
          <!-- Username -->
          <div>
            <label class="block text-sm font-medium text-gray-700">Username</label>
            <input
              v-model="form.username"
              type="text"
              required
              maxlength="8"
              class="block w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              placeholder="Nhập UserName tối đa 8 ký tự"
            />
            <p class="mt-1 text-xs text-gray-500">{{ form.username.length }}/8 ký tự</p>
          </div>

          <!-- Email (chỉ hiện khi đăng ký) -->
          <div v-if="!isLogin">
            <label class="block text-sm font-medium text-gray-700">Email</label>
            <input
              v-model="form.email"
              type="email"
              required
              class="block w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              placeholder="Nhập email"
            />
          </div>

          <!-- Full Name (chỉ hiện khi đăng ký) -->
          <div v-if="!isLogin">
            <label class="block text-sm font-medium text-gray-700">Họ tên</label>
            <input
              v-model="form.full_name"
              type="text"
              maxlength="8"
              class="block w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              placeholder="Tối đa 8 ký tự"
            />
            <p class="mt-1 text-xs text-gray-500">{{ form.full_name.length }}/8 ký tự</p>
          </div>

          <!-- Password -->
          <div>
            <label class="block text-sm font-medium text-gray-700">Password</label>
            <input
              v-model="form.password"
              type="password"
              required
              class="block w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              placeholder="Nhập password"
            />
          </div>
        </div>

        <!-- Error Message -->
        <div v-if="error" class="p-3 border border-red-200 rounded-md bg-red-50">
          <p class="text-sm text-red-600">{{ error }}</p>
        </div>

        <!-- Success Message -->
        <div v-if="success" class="p-3 border border-green-200 rounded-md bg-green-50">
          <p class="text-sm text-green-600">{{ success }}</p>
        </div>

        <!-- Submit Button -->
        <div>
          <button
            type="submit"
            :disabled="loading"
            class="relative flex justify-center w-full px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md group hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
          >
            <span v-if="loading">Đang xử lý...</span>
            <span v-else>{{ isLogin ? 'Đăng nhập' : 'Đăng ký' }}</span>
          </button>
        </div>

        <!-- Toggle Login/Register -->
        <div class="text-center">
          <button
            type="button"
            @click="toggleMode"
            class="text-sm text-blue-600 hover:text-blue-500"
          >
            {{ isLogin ? 'Chưa có tài khoản? Đăng ký' : 'Đã có tài khoản? Đăng nhập' }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const isLogin = ref(true)
const loading = ref(false)
const error = ref('')
const success = ref('')

const form = ref({
  username: '',
  email: '',
  password: '',
  full_name: ''
})

const toggleMode = () => {
  isLogin.value = !isLogin.value
  error.value = ''
  success.value = ''
  // Reset form
  form.value = {
    username: '',
    email: '',
    password: '',
    full_name: ''
  }
}

const handleSubmit = async () => {
  loading.value = true
  error.value = ''
  success.value = ''

  try {
    const endpoint = isLogin.value 
      ? 'http://localhost:3001/api/auth/login' 
      : 'http://localhost:3001/api/auth/register'
    const payload = isLogin.value 
      ? { username: form.value.username, password: form.value.password }
      : form.value

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    })

    const data = await response.json()

    if (isLogin.value) {
      // Đăng nhập
      if (data.user) {
        success.value = data.message
        localStorage.setItem('user', JSON.stringify(data.user))
        router.push('/')
      } else {
        error.value = data
      }
    } else {
      // Đăng ký
      if (data === 'Đăng ký thành công!') {
        success.value = data
        isLogin.value = true
        form.value = { username: '', email: '', password: '', full_name: '' }
      } else {
        error.value = data
      }
    }
  } catch (err) {
    error.value = 'Lỗi kết nối server'
  } finally {
    loading.value = false
  }
}
</script>