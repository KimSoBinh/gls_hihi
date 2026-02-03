<template>
  <div 
    class="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow cursor-pointer"
    @click="handleClick"
  >
    <div class="flex items-center space-x-4">
      <div :class="[
        'w-12 h-12 rounded-xl flex items-center justify-center text-white flex-shrink-0',
        iconBg
      ]">
        <component :is="iconComponent" class="w-6 h-6" />
      </div>
      <div class="flex-1">
        <h3 class="font-semibold text-gray-900 text-lg">{{ title }}</h3>
        <p v-if="subtitle" class="text-gray-500 text-sm mt-1">{{ subtitle }}</p>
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