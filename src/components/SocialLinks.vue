<script setup lang="ts">
import { profile } from '../data/profile'
import IconLinkedIn from './icons/IconLinkedIn.vue'
import IconGithub from './icons/IconGithub.vue'
import IconTelegram from './icons/IconTelegram.vue'
const icons = { LinkedIn: IconLinkedIn, GitHub: IconGithub, Telegram: IconTelegram }
</script>

<template>
  <div class="social">
    <a
      v-for="(url, name) in profile.profiles"
      :key="name"
      :href="url"
      :aria-label="name"
      :title="name"
      rel="me"
    >
      <component :is="icons[name]" aria-hidden="true" />
    </a>
  </div>
</template>
