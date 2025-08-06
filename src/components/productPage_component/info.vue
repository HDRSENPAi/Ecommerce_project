<template lang="pug">
  .info
    h2.prodTitle(v-text="title")
    p(v-text="desc")
    span.price.d-block.fw-bold(v-font="25" v-text="`$${price}`")
    button.theButton(@click="addToCart({ img, title, price })") ADD TO CART
</template>

<style lang="sass" scoped>
@use "./../../sass/_functions" as *
@use "./../../sass/_component" as *
@use "./../../sass/_global-rules" as *
@use "./../../sass/_grid-system" as *
@use "./../../sass/_mixins" as *
@use "./../../sass/_variables" as *

.info
  width: 50%
</style>

<script setup lang="ts">
import { onMounted, ref, defineProps } from "vue";
import { useCart } from "@/components/productPage_component/useCart";

defineProps<{
  title: string;
  desc: string;
  price: number;
  img: string;
}>();

const { addToCart } = useCart();
</script>
