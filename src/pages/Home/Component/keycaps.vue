<template lang="pug">
    .keycaps.my-5.p-4
      Img
      seeAll
</template>

<style lang="sass" scoped>
@use "./../../../sass/_functions" as *
@use "./../../../sass/_global-rules" as *
@use "./../../../sass/_grid-system" as *
@use "./../../../sass/_mixins" as *
@use "./../../../sass/_variables" as *

.keycaps
  max-width: 1100px
  @include flex-around
  flex-wrap: wrap
  margin-inline: auto
</style>

<script setup lang="ts">
import { onMounted, ref, reactive } from "vue";

import Img from "./Keycaps_Component/img.vue";
import seeAll from "./Keycaps_Component/seeAll.vue";
</script>
