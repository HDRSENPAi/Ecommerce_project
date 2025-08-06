<template lang="pug">
    .zx9Keyboard.my-5
      Img
      Info
</template>

<style lang="sass" scoped>
@use "./../../../sass/_functions" as *
@use "./../../../sass/_global-rules" as *
@use "./../../../sass/_grid-system" as *
@use "./../../../sass/_mixins" as *
@use "./../../../sass/_variables" as *

.zx9Keyboard
  background-color: $mainColor
  max-width: 1100px
  height: fit-content
  @include prefixer(border-radius, 10px, (webkit moz ms o))
  margin-inline: auto
  @include flex-around
  flex-wrap: wrap

  @include breakPoints(mobile)
    text-align: center
    width: 350px
</style>

<script setup lang="ts">
import { onMounted, ref, reactive } from "vue";

import Img from "./zxNineKeyboard_Component/img.vue";
import Info from "./zxNineKeyboard_Component/info.vue";
</script>
