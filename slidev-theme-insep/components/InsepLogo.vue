<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(defineProps<{
  variant?: 'color' | 'white' | 'navy' | 'black' | 'white-color'
  width?: string
}>(), {
  variant: 'color',
  width: '120px',
})

const src = computed(() => {
  const map: Record<string, string> = {
    'color': '/insep-logo-color.png',
    'white': '/insep-logo-white.png',
    'navy': '/insep-logo-navy.png',
    'black': '/insep-logo-black.png',
    'white-color': '/insep-logo-white-color.png',
  }
  return map[props.variant]
})
</script>

<template>
  <img
    :src="src"
    :style="{ width: props.width }"
    alt="INSEP"
  >
</template>
