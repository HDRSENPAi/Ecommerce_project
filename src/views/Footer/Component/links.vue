<template lang="pug">
  .container
    .box-1
      .logo
        router-link.theLink(:to="pages[0]") KIIIBS
      conclusion
    .box-2
      ul.links
        li(v-for="(page, i) in pages" :key="page")
          router-link.link(
            :to="`/${page}`" 
            v-text="page" 
            @click="activeTab = i+1" 
          )
      .icons
        img(
          v-for="(icon, i) in icons" 
          :key="i" 
          :src="icon" 
          alt="social icon"
        )
</template>

<style lang="sass" scoped>
@use "./../../../sass/_functions" as *
@use "./../../../sass/_component" as *
@use "./../../../sass/_global-rules" as *
@use "./../../../sass/_grid-system" as *
@use "./../../../sass/_variables" as *
@use "./../../../sass/_mixins" as *

.container
  @include flex-around
  flex-wrap: wrap

  @include breakPoints(mobile)
    text-align: center

  .box-1
    width: 700px

  .box-2
    width: 300px

    @include flex-center-column

    .icons
      text-align: right

      img
        @include btnOpacity
        cursor: pointer

        &:not(:last-child)
          margin-right: 20px

  .links
    display: flex
    text-align: center
    margin-left: 30px

    .link
      color: white
      cursor: pointer
      font-size: 18px
      margin-right: 30px

      @include breakPoints(mobile)
        font-size: 15px
        width: 100%

      &:hover
        color: $mainColor
        transition: .5s
</style>

<script setup lang="ts">
import conclusion from "./summary.vue";
import { pages } from "./../../../components/pages";

const icons: string[] = [
  "icons/facebook.svg",
  "icons/twitter.svg",
  "icons/instagram.svg",
];
</script>
