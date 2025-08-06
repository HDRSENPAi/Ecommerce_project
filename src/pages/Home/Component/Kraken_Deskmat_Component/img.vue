<template lang="pug">
  router-link(to="/krakenDeskmat")
    img(src="./../../../../../public/products/deskmats/deskmat-kraken.webp" alt="")
</template>

<style lang="sass" scoped>
@use "./../../../../sass/_functions" as *
@use "./../../../../sass/_global-rules" as *
@use "./../../../../sass/_grid-system" as *
@use "./../../../../sass/_mixins" as *
@use "./../../../../sass/_variables" as *

img
  width: 600px !important
  height: 300px !important

  @include breakPoints(mobile)
    width: 400px !important
    height: 200px !important
</style>

<script setup lang="ts">
import { onMounted, ref, reactive } from "vue";
</script>
