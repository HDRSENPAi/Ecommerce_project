<template lang="pug">
  img(src="./../../../../../public/products/keyboards/up-nobg.webp" alt="")
</template>

<style lang="sass" scoped>
@use "./../../../../sass/_functions" as *
@use "./../../../../sass/_global-rules" as *
@use "./../../../../sass/_grid-system" as *
@use "./../../../../sass/_mixins" as *
@use "./../../../../sass/_variables" as *

img
  @include box(50%)

  @include breakPoints(mobile)
    @include box(320px)
    position: absolute
</style>

<script setup lang="ts">
import { onMounted, ref, reactive } from "vue";
</script>
