<template lang="pug">
  productPage(
    img="products/keycaps/cap2-2.webp",
    title="XX01 Metal KEYCAP",
    type="KEYCAP",
    path="/xxZeroOneMetalKeycap",
    :desc="'The new XX99 Mark II keyboard is the pinnacle of pristine typing. It redefines your premium keyboard experience by providing a balanced depth and precision to each press of a key.'",
    :price="599",
    :detailImages="detailImages"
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
  "products/keycaps/cap2-3.webp",
  "products/keycaps/cap2.webp",
  "products/keycaps/caps1-show.webp",
];
</script>
