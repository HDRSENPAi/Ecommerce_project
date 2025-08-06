<template lang="pug">
  Header
  .overlay(v-show="show" @click="show = false")
  addToCart
  router-view
  Footer
</template>

<style lang="sass" scoped>
@use "./sass/_global-rules" as *
@use "./sass/_mixins" as *

.overlay
  @include popup-overlay
</style>

<script setup lang="ts">
import { defineProps } from "vue";
defineProps<{
  img: string;
  title: string;
  price: number;
}>();

import Header from "./views/Header/Header.vue";
import addToCart from "@/components/productPage_component/addToCartPopup.vue";
import { show } from "@/components/showPopup";
import Footer from "./views/Footer/Footer.vue";
</script>
