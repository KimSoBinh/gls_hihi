<template>
  <div class="bg-gray-50 p-6 mb-8">
    <div class="grid grid-cols-3 gap-6 max-w-4xl">
      <div class="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <div class="flex items-center space-x-4">
          <div class="w-12 h-12 bg-blue-500 rounded-2xl flex items-center justify-center">
            <GlobeAltIcon class="w-6 h-6 text-white" />
          </div>
          <span class="text-lg font-medium text-gray-900">Vận hành</span>
        </div>
      </div>
      
      <div class="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <div class="flex items-center space-x-4">
          <div class="w-12 h-12 bg-purple-500 rounded-2xl flex items-center justify-center">
            <MagnifyingGlassIcon class="w-6 h-6 text-white" />
          </div>
          <span class="text-lg font-medium text-gray-900">Cảng</span>
        </div>
      </div>
      
      <div class="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <div class="flex items-center space-x-4">
          <div class="w-12 h-12 bg-green-500 rounded-2xl flex items-center justify-center">
            <CubeIcon class="w-6 h-6 text-white" />
          </div>
          <span class="text-lg font-medium text-gray-900">Depot</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { GlobeAltIcon, MagnifyingGlassIcon, CubeIcon } from '@heroicons/vue/24/outline'
</script>