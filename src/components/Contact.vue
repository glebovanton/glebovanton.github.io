<script setup lang="ts">
import { profile } from '../data/profile'
import Icon from './Icon.vue'
</script>

<template>
  <section class="section split" id="contact">
    <h2>Get in touch</h2>
    <div>
      <p>Have a role in mind? Send me the stack, team setup and what you’d like me to work on.</p>
      <a class="link email" :href="'mailto:' + profile.email"
        ><Icon name="mail" />{{ profile.email }}</a
      >
      <form method="post" hidden>
        <label
          >Your email<input
            type="email"
            name="contacts"
            autocomplete="email"
            maxlength="254"
            required
        /></label>
        <label
          >Message<textarea rows="5" name="message" maxlength="5000" required></textarea>
        </label>
        <button class="button accent" type="submit">Send message <Icon name="arrow" /></button>
        <p role="status" aria-live="polite"></p>
      </form>
    </div>
  </section>
</template>
