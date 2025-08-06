<template lang="pug">
    header
      .container.p-4
        ul.links(v-show="show == false")
          li(v-for="(page, i) in pages" :key="page")
            router-link.link(
              v-if="page != 'Close'"
              :to="`/${page}`" 
              v-text="page" 
              @click="activeTab = i+1" 
            )
            a.link(
              v-else
              v-text="page" 
              @click="show = !show" 
            )
        svg(
          xmlns="http://www.w3.org/2000/svg" 
          fill="none" 
          viewBox="0 0 24 24" 
          stroke-width="2" 
          stroke="currentColor" 
          class="h-8 w-8"
          @click="show = !show"
          v-show="show"
        )
          path(stroke-linecap="round" 
            stroke-linejoin="round" 
            d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5")
        links(v-show="show")
        cart(v-show="show")
</template>

<style lang="sass" scoped>
@use "./../../sass/_functions" as *
@use "./../../sass/_component" as *
@use "./../../sass/_global-rules" as *
@use "./../../sass/_grid-system" as *
@use "./../../sass/_mixins" as *
@use "./../../sass/_variables" as *

header
  background-color: black
  position: relative
  height: 90px
  border-bottom: 1px solid #ccc

  .container
    @include flex-between
    position: relative

    .links
      @include flex-between
      width: 400px
      margin-inline: auto
      @include p-a-x-y-center

      @include breakPoints(mobile)
        width: fit-content

      .link
        color: white
        cursor: pointer
        font-size: 18px
        margin-right: 15px

        &:hover
          color: $mainColor

    svg
      @include box(30px)
      color: white
      cursor: pointer
      @include btnOpacity
      display: none
      @include breakPoints(mobile)
        display: block
      @include breakPoints(small)
        display: block
</style>

<script setup lang="ts">
import { ref } from "vue";

import links from "./Component/links.vue";
import cart from "./Component/cart.vue";
const pages = ["Close", "Keyboard", "Keycaps", "Deskmats"];

const show = ref<boolean>(true);
</script>
