<template lang="pug">
    .krakenDeskmat.container.my-5
      seeMore
      Img
</template>

<style lang="sass" scoped>
@use "./../../../sass/_functions" as *
@use "./../../../sass/_global-rules" as *
@use "./../../../sass/_grid-system" as *
@use "./../../../sass/_mixins" as *
@use "./../../../sass/_variables" as *

.krakenDeskmat
  @include flex-between
  flex-wrap: wrap
  max-width: 1000px
</style>

<script setup lang="ts">
import { onMounted, ref, reactive } from "vue";

import seeMore from "./Kraken_Deskmat_Component/seeMore.vue";
import Img from "./Kraken_Deskmat_Component/img.vue";
</script>
