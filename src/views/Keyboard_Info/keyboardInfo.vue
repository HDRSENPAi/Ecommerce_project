<template lang="pug">
  .keyboard-info.container
    Info
    Img
</template>

<style lang="sass" scoped>
@use "./../../sass/_functions" as *
@use "./../../sass/_global-rules" as *
@use "./../../sass/_grid-system" as *
@use "./../../sass/_mixins" as *
@use "./../../sass/_variables" as *

.keyboard-info
  max-width: 1100px
  @include flex-between
  flex-wrap: wrap
  margin-block: 5rem
</style>

<script setup lang="ts">
import Info from "./Component/info.vue";
import Img from "./Component/img.vue";
</script>
