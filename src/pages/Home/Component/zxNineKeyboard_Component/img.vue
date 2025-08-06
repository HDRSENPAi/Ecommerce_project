<template lang="pug">
  .imgs
    router-link(to="/zxNineKeyboard")
      img(src="./../../../../../public/display/cow-front-new.webp" alt="")
</template>

<style lang="sass" scoped>
@use "./../../../../sass/_functions" as *
@use "./../../../../sass/_global-rules" as *
@use "./../../../../sass/_grid-system" as *
@use "./../../../../sass/_mixins" as *
@use "./../../../../sass/_variables" as *

.imgs
  img
    @include box(500px, 400px)
    border-radius: 10px
    @include breakPoints(mobile)
      @include box(300px, 250px)
</style>

<script setup lang="ts">
import { onMounted, ref, reactive } from "vue";
</script>
