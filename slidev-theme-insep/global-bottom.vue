<script setup lang="ts">
import { useNav } from '@slidev/client'
import { computed } from 'vue'

const { currentSlideNo, currentSlideRoute } = useNav()

const isDark = computed(() => {
  const fm = currentSlideRoute.value?.meta?.slide?.frontmatter || {}
  return fm.layout === 'section' || fm.layout === 'cover' || fm.layout === 'end' || fm.dark === true
})
</script>

<template>
  <div
    v-if="currentSlideNo > 1"
    class="absolute bottom-0 left-0 flex items-center gap-1 pl-6 pb-4 opacity-50"
    style="z-index: 100;"
  >
    <span class="text-xs" :class="isDark ? 'text-white/60' : 'text-[#2C2F65]'">
      A. Morales — antonio.morales@insep.fr
    </span>
  </div>
  <div
    v-if="currentSlideNo > 1"
    class="absolute bottom-0 right-0 flex items-center gap-2 pr-6 pb-4 opacity-60"
    style="z-index: 100;"
  >
    <img
      v-if="isDark"
      src="/insep-logo-white.png"
      class="w-16"
      alt="INSEP"
    >
    <img
      v-else
      src="/insep-logo-navy.png"
      class="w-16"
      alt="INSEP"
    >
    <div class="w-px h-4 bg-[#C59F69]" />
    <span class="text-xs font-medium" :class="isDark ? 'text-white/60' : 'text-[#2C2F65]'">
      {{ currentSlideNo }}
    </span>
  </div>
</template>
