<script setup lang="ts">
import { profile } from './data/profile'
import { caseStudies, casePath } from './data/projects'
import Home from './Home.vue'
import About from './About.vue'
import ProjectIndex from './ProjectIndex.vue'
import CaseStudy from './CaseStudy.vue'
import Icon from './components/Icon.vue'
import SocialLinks from './components/SocialLinks.vue'
const { route } = defineProps<{ route: string }>()
const study = caseStudies.find((item) => casePath(item) === route)
</script>
<template>
  <a class="skip" href="#content">Skip to content</a>
  <header class="bar wrap">
    <a href="/#home" class="brand">
      <img src="/favicon.ico" width="36" height="36" alt="" />{{ profile.name }}
    </a>
    <nav aria-label="Main">
      <a href="/projects/" :aria-current="route === '/projects/' ? 'page' : undefined">Projects</a>
      <a href="/#experience">Experience</a>
      <a href="/#skills">Skills</a>
      <a href="/about/" :aria-current="route === '/about/' ? 'page' : undefined">About</a>
    </nav>
    <div class="tools">
      <button id="theme" type="button" aria-label="Dark mode" title="Toggle dark mode" hidden>
        <Icon name="moon" class="moon" /><Icon name="sun" class="sun" />
      </button>
      <a class="button small" href="/#contact">Contact <Icon name="arrow" /></a>
    </div>
  </header>
  <main class="wrap" id="content">
    <CaseStudy v-if="study" :study="study" />
    <ProjectIndex v-else-if="route === '/projects/'" />
    <About v-else-if="route === '/about/'" />
    <Home v-else />
  </main>
  <footer class="wrap">
    <small>© {{ new Date().getFullYear() }} {{ profile.name }}</small>
    <SocialLinks />
    <a href="#home">Back to top <Icon name="up" /></a>
  </footer>
</template>
