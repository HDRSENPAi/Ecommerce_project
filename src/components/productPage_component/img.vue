<template lang="pug">
  button(
    class="link btn btn-secondary"
    @click="$router.back()"
  ) GO BACK
  img.mt-5.theImg(:src="img" alt="")
</template>

<style lang="sass" scoped>
@use "./../../sass/_functions" as *
@use "./../../sass/_component" as *
@use "./../../sass/_global-rules" as *
@use "./../../sass/_grid-system" as *
@use "./../../sass/_mixins" as *
@use "./../../sass/_variables" as *

.link
  display: inline-block
  position: absolute
  top: -15px
  left: 40px
img
  display: block
  @include breakPoints(mobile)
    width: 350px !important
    height: 350px !important
</style>

<script setup lang="ts">
import { defineProps } from "vue";

defineProps<{
  img: string;
}>();
</script>
