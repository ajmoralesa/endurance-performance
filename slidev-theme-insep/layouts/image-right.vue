<script setup lang="ts">
import { handleBackground } from '../layoutHelper'

const props = defineProps<{
  image: string
}>()
</script>

<template>
  <div class="slidev-layout image-right h-full grid grid-cols-2">
    <div class="flex flex-col justify-center px-10 py-8 border-r-3 border-[#C59F69]">
      <slot />
    </div>
    <div
      class="h-full"
      :style="handleBackground(props.image)"
    />
  </div>
</template>
