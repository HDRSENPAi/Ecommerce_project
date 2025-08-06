<template lang="pug">
  .box
    .logo
      router-link.theLink(:to="pages[0]") KIIIBS
    ul.links
      li(v-for="(page, i) in pages" :key="page")
        router-link.link(
          :to="`/${page}`" 
          v-text="page" 
          @click="activeTab = i+1" 
        )
</template>

<style lang="sass" scoped>
@use "./../../../sass/_functions" as *
@use "./../../../sass/_component" as *
@use "./../../../sass/_global-rules" as *
@use "./../../../sass/_grid-system" as *
@use "./../../../sass/_variables" as *
@use "./../../../sass/_mixins" as *

.links
  @include flex-between
  width: 400px
  @include p-a-x-y-center

  .link
    color: white
    cursor: pointer
    font-size: 18px

    @include breakPoints(mobile)
      display: none

    @include breakPoints(small)
      display: none

    &:hover
      color: $mainColor
      transition: .5s
</style>

<script setup lang="ts">
import { pages } from "./../../../components/pages";
</script>
