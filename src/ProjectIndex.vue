<script setup lang="ts">
import { caseStudies, casePath, groups } from './data/projects'
import Icon from './components/Icon.vue'
const categories = [
  {
    id: 'cases',
    title: 'Engineering case studies',
    items: caseStudies.map((study) => ({ ...study, url: casePath(study) })),
  },
  ...groups,
]
</script>
<template>
  <div class="directory">
    <h1>Projects</h1>
    <p class="summary">
      My work in applied AI, frontend architecture and backend development, followed by client
      sites, independent projects and coursework.
    </p>
    <ul class="contents">
      <li v-for="group in categories" :key="group.id">
        <a :href="'#' + group.id">{{ group.title }}</a>
      </li>
    </ul>
  </div>
  <section v-for="group in categories" :key="group.id" :id="group.id" class="section collection">
    <h2>{{ group.title }}</h2>
    <article v-for="item in group.items" :key="item.name" class="entry split">
      <h3>
        <a v-if="item.url" :href="item.url">{{ item.name }} <Icon name="arrow" /></a>
        <template v-else>{{ item.name }}</template>
      </h3>
      <div>
        <p>{{ item.description }}</p>
        <p class="technologies">{{ item.stack.join(' · ') }}</p>
        <div v-if="item.sources" class="sources">
          <a v-for="(url, label) in item.sources" :key="url" :href="url" class="link"
            >{{ label }} <Icon name="arrow"
          /></a>
        </div>
      </div>
    </article>
  </section>
  <div class="more">
    <a class="link" href="/#experience">Work experience <Icon name="arrow" /></a
    ><a href="/#contact" class="link">Contact me <Icon name="arrow" /></a>
  </div>
</template>
