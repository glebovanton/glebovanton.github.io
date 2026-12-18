<script setup lang="ts">
import { profile, downloads, jobs, period, skills } from './data/profile'
import { caseStudies, casePath } from './data/projects'
import Projects from './components/Projects.vue'
import SocialLinks from './components/SocialLinks.vue'
import Contact from './components/Contact.vue'
import Icon from './components/Icon.vue'
const experience = jobs.map((job) => ({
  ...job,
  studies: caseStudies.filter((study) => study.jobId === job.id),
}))
</script>

<template>
  <section class="intro">
    <div class="intro-copy">
      <h1>{{ profile.name }}</h1>
      <p class="role">{{ profile.role }}</p>
      <p class="focus">{{ profile.focus }}</p>
      <p class="summary">{{ profile.summary }}</p>
      <div class="actions">
        <a class="button accent" :href="downloads.pdf" download>Download CV <Icon name="down" /></a>
        <SocialLinks />
      </div>
    </div>
    <div class="portrait">
      <img
        :src="profile.portrait"
        width="368"
        height="368"
        :alt="profile.name"
        fetchpriority="high"
      />
    </div>
  </section>
  <Projects />
  <section id="experience" class="section">
    <div class="heading">
      <h2>Experience</h2>
      <a class="link" :href="downloads.text">Plain text CV <Icon name="down" /></a>
    </div>
    <article v-for="job in experience" :key="job.id" class="job" :id="job.id">
      <div>
        <p class="date">{{ period(job) }}</p>
        <h3>{{ job.role }}</h3>
        <a v-if="job.url" class="link" :href="job.url">{{ job.company }} <Icon name="arrow" /></a>
        <p v-else class="company">{{ job.company }}</p>
      </div>
      <div>
        <ul>
          <li v-for="point in job.highlights" :key="point">{{ point }}</li>
        </ul>
        <div v-if="job.studies.length" class="sources">
          <a v-for="study in job.studies" :key="study.slug" class="link" :href="casePath(study)"
            >{{ study.name }} <Icon name="arrow"
          /></a>
        </div>
      </div>
    </article>
  </section>
  <section id="skills" class="section">
    <h2>Technical skills</h2>
    <dl>
      <div v-for="(items, title) in skills" :key="title">
        <dt>{{ title }}</dt>
        <dd>{{ items.join(', ') }}</dd>
      </div>
    </dl>
  </section>
  <section id="about" class="section split">
    <h2>About me</h2>
    <div class="bio">
      <p>
        I’ve worked in web development since 2016, building software for policy analysts, marketing
        teams and players. Today I work across frontend architecture, backend APIs and AI developer
        tools.
      </p>
      <a class="link" href="/about/">How I work <Icon name="arrow" /></a>
      <h3>Education</h3>
      <p>{{ profile.education }}</p>
    </div>
  </section>
  <Contact />
</template>
