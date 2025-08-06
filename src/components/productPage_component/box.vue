<template lang="pug">
  .inTheBox
    h3 IN THE BOX
    ul  
      li(v-for="item in items") #[span 1x] {{ item }}
</template>

<style lang="sass" scoped>
@use "./../../sass/_functions" as *
@use "./../../sass/_component" as *
@use "./../../sass/_global-rules" as *
@use "./../../sass/_grid-system" as *
@use "./../../sass/_mixins" as *
@use "./../../sass/_variables" as *

.inTheBox
  width: 300px
  padding: 10px

  @include breakPoints(mobile)
    width: 600px

  @include breakPoints(small)
    width: 600px

  @include breakPoints(medium)
    width: 600px

  span
    color:  $mainColor
    margin-right: 8px
</style>

<script setup lang="ts">
import { onMounted, ref, reactive } from "vue";

const items: string[] = [
  "Keyboard",
  "KIIBS Carrying case",
  "Model X Keycaps",
  "USB Type-c cable",
];
</script>
