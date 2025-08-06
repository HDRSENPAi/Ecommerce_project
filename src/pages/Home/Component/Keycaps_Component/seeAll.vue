<template lang="pug">
    .info.text-center
      h2.mb-4 Keycaps
      router-link(
        class="theButton router-link"
        to="/Keycaps" 
      ) SEE ALL
</template>

<style lang="sass" scoped>
@use "./../../../../sass/_functions" as *
@use "./../../../../sass/_component" as *
@use "./../../../../sass/_global-rules" as *
@use "./../../../../sass/_grid-system" as *
@use "./../../../../sass/_mixins" as *
@use "./../../../../sass/_variables" as *

.info
  width: 300px
  @include breakPoints(mobile)
    margin-top: 20px

  @include breakPoints(small)
    margin-top: 20px
</style>

<script setup lang="ts"></script>
