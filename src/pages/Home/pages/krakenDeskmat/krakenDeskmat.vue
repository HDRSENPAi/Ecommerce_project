<template lang="pug">
  productPage(
    img="products/deskmats/mat2-show.webp",
    title="KRAKEN DESKMAT",
    type="DESKMAT",
    path="/krakenDeskmat",
    :desc="'The new XX99 Mark II keyboard is the pinnacle of pristine typing. It redefines your premium keyboard experience by providing a balanced depth and precision to each press of a key.'",
    :price="599",
    :detailImages="detailImages",
  )
  keyboardInfo
</template>

<style lang="sass" scoped>
@use "./../../../../sass/_functions" as *
@use "./../../../../sass/_component" as *
@use "./../../../../sass/_global-rules" as *
@use "./../../../../sass/_grid-system" as *
@use "./../../../../sass/_mixins" as *
@use "./../../../../sass/_variables" as *
</style>

<script setup lang="ts">
import productPage from "@/components/productsPage.vue";
import keyboardInfo from "@/views/Keyboard_Info/keyboardInfo.vue";
import { imgsAndTitles, productArray } from "@/imgs";

const detailImages: string[] = [
  "products/deskmats/deskmat-chicken.webp",
  "products/deskmats/deskmat-ox.webp",
  "products/deskmats/deskmat-kraken.webp",
];
</script>
