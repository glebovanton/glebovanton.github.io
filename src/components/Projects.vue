<script setup lang="ts">
import { caseStudies, casePath } from '../data/projects'
import Icon from './Icon.vue'
const featured = caseStudies.filter((study) => study.cover)
</script>
<template>
  <section id="projects" class="section">
    <div class="heading">
      <h2>Selected projects</h2>
      <a class="link" href="/projects/">All projects <Icon name="arrow" /></a>
    </div>
    <div class="projects">
      <article v-for="study in featured" :key="study.slug">
        <div :class="['cover', study.cover]" aria-hidden="true">
          <svg
            v-if="study.cover === 'review'"
            viewBox="0 0 360 220"
            fill="none"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="diagram"
          >
            <g stroke="#c1b6ff" stroke-width="3">
              <path d="M66 54v112M66 110h16c26 0 18-51 49-51h30" />
              <circle cx="66" cy="51" r="9" fill="#453598" />
              <circle cx="66" cy="110" r="9" fill="#453598" />
              <circle cx="66" cy="169" r="9" fill="#453598" />
            </g>
            <rect x="131" y="46" width="168" height="126" rx="12" fill="#fff" />
            <g stroke-width="6">
              <path stroke="#d4d2e8" d="M154 69h51m11 0h18m11 0h26M154 147h57" />
              <path stroke="#cf5576" d="M179 95h51" />
              <path stroke="#008a6b" d="M179 121h82" />
            </g>
            <g stroke-width="3">
              <path stroke="#cf5576" d="M150 95h10" />
              <path stroke="#008a6b" d="M150 121h10m-5-5v10" />
            </g>
            <circle cx="282" cy="164" r="23" fill="#94f0cf" stroke="#352677" stroke-width="5" />
            <path d="m272 165 7 6 13-15" stroke="#143e38" stroke-width="3.5" />
          </svg>
          <img
            v-else-if="study.cover === 'insider'"
            src="/images/insider.avif"
            srcset="/images/insider-560.avif 560w, /images/insider.avif 720w"
            sizes="(max-width:44rem) 78vw, (max-width:59rem) 38vw, 320px"
            alt=""
            width="720"
            height="420"
            loading="lazy"
            decoding="async"
          />
          <img
            v-else
            src="/images/gaming.avif"
            width="420"
            height="420"
            loading="lazy"
            alt=""
            decoding="async"
          />
        </div>
        <h3>
          <a :href="casePath(study)">{{ study.name }} <Icon name="arrow" /></a>
        </h3>
        <p>{{ study.description }}</p>
        <ul class="stack">
          <li v-for="tech in study.stack" :key="tech">{{ tech }}</li>
        </ul>
      </article>
    </div>
  </section>
</template>
