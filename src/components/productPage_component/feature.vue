<template lang="pug">
  .features
    h3 FEATURES
    p(v-font="16") Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
      | incididunt ut labore et dolore magna aliqua. Vitae semper quis lectus nulla.
      | Mi bibendum neque egestas congue quisque egestas diam in arcu. Metus aliquam
      | eleifend mi in nulla posuere sollicitudin aliquam ultrices. Rutrum quisque non
      | tellus orci ac auctor augue mauris augue.
</template>

<style lang="sass" scoped>
@use "./../../sass/_functions" as *
@use "./../../sass/_component" as *
@use "./../../sass/_global-rules" as *
@use "./../../sass/_grid-system" as *
@use "./../../sass/_mixins" as *
@use "./../../sass/_variables" as *

.features
  width: 600px
  padding: 10px
</style>

<script setup lang="ts">
import { onMounted, ref, reactive } from "vue";
</script>
