<template lang="pug">
    .zxNineNineMarkIIKeyboard
      .container.mb-5.p-3
        newProduct
        Img
</template>

<style lang="sass" scoped>
@use "./../../../sass/_functions" as *
@use "./../../../sass/_global-rules" as *
@use "./../../../sass/_grid-system" as *
@use "./../../../sass/_mixins" as *
@use "./../../../sass/_variables" as *

.zxNineNineMarkIIKeyboard
  background-color: black

  .container
    @include flex-between
    flex-wrap: wrap
    max-width: 1000px
</style>

<script setup lang="ts">
import { onMounted, ref, reactive } from "vue";

import Img from "./zxNineNineMarkIIKeyboard_Component/img.vue";
import newProduct from "./zxNineNineMarkIIKeyboard_Component/info.vue";
</script>
