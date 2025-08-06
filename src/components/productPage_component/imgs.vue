<template lang="pug">
  .imgs
    .side1
      img(
        v-for="(img, i) in detailImages.slice(0, 2)" 
        :src="img"
        :class="`img-${i+1}`"
        )
    .side2
      img(:src="detailImages[2]")
</template>

<style lang="sass" scoped>
@use "./../../sass/_functions" as *
@use "./../../sass/_component" as *
@use "./../../sass/_global-rules" as *
@use "./../../sass/_grid-system" as *
@use "./../../sass/_mixins" as *
@use "./../../sass/_variables" as *

.imgs
  display: flex

  .side1
    margin-right: 10px

    img
      @include box(341px, 200px)
      display: block
      text-align: right

      &.img-1
        margin-bottom: 10px

  .side2
    img
      @include box(461px, 410px)
</style>

<script setup lang="ts">
import { defineProps } from "vue";

defineProps<{
  detailImages: string[];
}>();
</script>
