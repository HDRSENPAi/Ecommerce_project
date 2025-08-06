<template lang="pug">
    .deskmatsPage
      pageTitle
        h2 DESKMATS
      .container
        Grrr
        mythic
      products
      keyboardInfo
</template>

<style lang="sass" scoped>
@use "./../../sass/_functions" as *
@use "./../../sass/_global-rules" as *
@use "./../../sass/_grid-system" as *
@use "./../../sass/_mixins" as *
@use "./../../sass/_variables" as *
</style>

<script setup lang="ts">
import { onMounted, ref, reactive } from "vue";

import pageTitle from "./../../components/pagesTitle.vue";
import Grrr from "./Component/Grrr.vue";
import mythic from "./Component/mythic.vue";
import products from "./../../views/Products/products.vue";
import keyboardInfo from "@/views/Keyboard_Info/keyboardInfo.vue";
</script>
