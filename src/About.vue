<script setup lang="ts">
import { profile } from './data/profile'
import Icon from './components/Icon.vue'
</script>
<template>
  <article class="story">
    <h1>About {{ profile.name }}</h1>
    <p class="lede">
      I’m a {{ profile.role }}. Since 2016, I’ve built software for people who need to make
      decisions quickly, from policy analysts tracking regulations to developers reviewing code.
    </p>
    <h2>Applied AI</h2>
    <p>
      At Insider I brought generative AI into an email editor. Today I work on the other side of the
      development process, integrating local language models into code review. Both projects start
      with a task people already do and put the result where they can act on it.
    </p>
    <a class="link" href="/projects/ai-code-review/"
      >Read the GitLab case study <Icon name="arrow"
    /></a>
    <h2>Frontend architecture</h2>
    <p>
      I use React, TypeScript, Next.js and Vue. One of my current projects connects a shared React
      interface to multiple Phaser games. A change to a control has to work with different game
      settings, on different screens, and with both touch and mouse input.
    </p>
    <a class="link" href="/projects/react-phaser/"
      >Explore the shared interface <Icon name="arrow"
    /></a>
    <h2>Working with a team</h2>
    <p>
      I mentor developers and lead code reviews and sprint planning. For design work, I set up a
      separate Storybook environment where designers can explore React components and developers can
      review AI-assisted drafts before integration.
    </p>
    <a class="link" href="/projects/ai-design-system/"
      >See the component workflow <Icon name="arrow"
    /></a>
    <h2>Beyond work</h2>
    <p>I record music, go running and cycle. I also enjoy travelling with my family.</p>
    <div class="more">
      <a class="link" href="/projects/">All projects <Icon name="arrow" /></a
      ><a class="link" href="/#contact">Get in touch <Icon name="arrow" /></a>
    </div>
  </article>
</template>
