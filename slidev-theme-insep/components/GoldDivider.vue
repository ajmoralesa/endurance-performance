<script setup lang="ts">
const props = withDefaults(defineProps<{
  width?: string
  thickness?: string
}>(), {
  width: '60px',
  thickness: '3px',
})
</script>

<template>
  <div
    class="rounded-full"
    :style="{
      width: props.width,
      height: props.thickness,
      background: 'linear-gradient(90deg, #C59F69, #E1CA88)',
    }"
  />
</template>
