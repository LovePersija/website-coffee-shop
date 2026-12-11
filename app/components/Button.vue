<template>
  <component
    :is="to ? NuxtLink : 'button'"
    :to="to"
    :type="to ? undefined : type"
    class="inline-flex items-center justify-center font-medium rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
    :class="[sizeClasses, variantClasses]"
  >
    <slot />
  </component>
</template>

<script setup>
import { computed } from 'vue'
import { resolveComponent } from 'vue'

const NuxtLink = resolveComponent('NuxtLink')

const props = defineProps({
  variant: {
    type: String,
    default: 'primary', // 'primary' | 'outline' | 'ghost'
  },
  size: {
    type: String,
    default: 'md', // 'sm' | 'md' | 'lg'
  },
  to: {
    type: String,
    default: null,
  },
  type: {
    type: String,
    default: 'button',
  }
})

const variantClasses = computed(() => {
  switch (props.variant) {
    case 'outline':
      return 'border border-amber-800 text-amber-800 hover:bg-amber-50'
    case 'ghost':
      return 'text-amber-800 hover:bg-amber-50'
    default:
      return 'bg-amber-800 text-white hover:bg-amber-900'
  }
})

const sizeClasses = computed(() => {
  switch (props.size) {
    case 'sm':
      return 'text-sm px-3 py-1.5'
    case 'lg':
      return 'text-lg px-8 py-4'
    default:
      return 'text-base px-6 py-3'
  }
})
</script>