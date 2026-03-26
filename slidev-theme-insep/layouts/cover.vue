<script setup lang="ts">
import { handleBackground } from '../layoutHelper'

const props = defineProps<{
  background?: string
  dim?: boolean
}>()
</script>

<template>
  <div
    class="slidev-layout cover"
    :style="{
      background: props.background ? undefined : '#2C2F65',
    }"
  >
    <div
      v-if="props.background"
      class="absolute inset-0"
      :style="handleBackground(props.background, props.dim)"
    />
    <div
      v-if="props.background"
      class="absolute inset-0 bg-[#2C2F65]/70"
    />

    <div class="relative z-10 h-full flex flex-col">
      <div class="pt-8 flex justify-center">
        <img
          src="/insep-logo-white-color.png"
          class="w-40"
          alt="INSEP"
        >
      </div>
      <div class="flex-1 flex flex-col items-center text-center justify-center px-14 pb-10">
        <slot />
      </div>
      <div class="pb-4 text-center">
        <span class="text-xs tracking-widest uppercase" style="color: var(--insep-gold-light); opacity: 0.8;">
          Laboratoire Sport, Expertise &amp; Performance
        </span>
      </div>
    </div>
  </div>
</template>
