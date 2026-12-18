<script setup lang="ts">
const paths = {
  arrow: 'M5 19 19 5M6 5h13v13',
  down: 'M12 3v13m-5-5 5 5 5-5M4 16v4h16v-4',
  up: 'M12 21V3M4 11l8-8 8 8',
  moon: 'M20.7 14.3A9 9 0 0 1 9.7 3.2a9 9 0 1 0 11 11.1Z',
  sun: 'M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
  mail: 'M3 5h18v14H3ZM3 6l9 7 9-7',
}
defineProps<{ name: keyof typeof paths }>()
</script>
<template>
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.8"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path :d="paths[name]" />
  </svg>
</template>
