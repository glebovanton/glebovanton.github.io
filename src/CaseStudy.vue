<script setup lang="ts">
import { type CaseStudy, caseStudies, casePath } from './data/projects'
import { profile, downloads } from './data/profile'
import Icon from './components/Icon.vue'
const { study } = defineProps<{ study: CaseStudy }>()
const others = caseStudies.filter((entry) => entry.slug !== study.slug)
</script>
<template>
  <article class="story case">
    <p class="byline">
      <a href="/">{{ profile.name }}</a> · {{ study.context }}
    </p>
    <h1>{{ study.headline }}</h1>
    <p class="lede">{{ study.description }}</p>
    <ul class="stack">
      <li v-for="tech in study.stack" :key="tech">{{ tech }}</li>
    </ul>
    <section v-for="section in study.sections" :key="section.title">
      <h2>{{ section.title }}</h2>
      <p>{{ section.text }}</p>
    </section>
    <div class="more">
      <a :href="downloads.pdf" class="button accent" download>Download CV <Icon name="down" /></a>
      <a href="/#contact" class="link">Contact me <Icon name="arrow" /></a>
    </div>
    <aside class="related">
      <h2>More projects</h2>
      <a v-for="other in others" :key="other.slug" :href="casePath(other)"
        >{{ other.name }} <Icon name="arrow"
      /></a>
      <a class="link" href="/projects/">All projects <Icon name="arrow" /></a>
    </aside>
  </article>
</template>
