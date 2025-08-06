<template lang="pug">
    .home
      landing
      zxNineKeyboard
      krakenDeskmat
      keycaps
      products
      keyboardInfo
</template>

<style lang="sass" scoped>
@use "./../../sass/_functions" as *
@use "./../../sass/_global-rules" as *
@use "./../../sass/_grid-system" as *
@use "./../../sass/_mixins" as *
@use "./../../sass/_variables" as *

.Home#Home
  background-color: black

  .container
    @include flex-between
    flex-wrap: wrap
    max-width: 1000px
</style>

<script setup lang="ts">
import { onMounted, ref, reactive } from "vue";
import { useRouter } from "vue-router";

import Landing from "./Component/zxNineNineMarkIIKeyboard.vue";
import zxNineKeyboard from "./Component/zxNineKeyboard.vue";
import krakenDeskmat from "./Component/krakenDeskmat.vue";
import keycaps from "./Component/keycaps.vue";
import products from "./../../views/Products/products.vue";
import keyboardInfo from "@/views/Keyboard_Info/keyboardInfo.vue";
</script>
