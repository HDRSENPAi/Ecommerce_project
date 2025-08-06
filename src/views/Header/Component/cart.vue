<template lang="pug">
  .cart(@click="show = !show")
    .prodNum(v-show="products.length >= 1" v-text="products.length")
    img(src="./../../../../public/icons/cart-icon.svg" alt="Cart Icon")
</template>

<style lang="sass" scoped>
@use "./../../../sass/_functions" as *
@use "./../../../sass/_global-rules" as *
@use "./../../../sass/_grid-system" as *
@use "./../../../sass/_variables" as *
@use "./../../../sass/_mixins" as *

.cart
  .prodNum
    position: absolute
    @include box(fit-content)
    color: white
    @include circle(16px , red, 0)
    z-index: 1
    text-align: center
    @include flex-center
    right: 20px
    top: 48px
    padding: 8px
    font-size: 11px
    font-weight: bold
    cursor: pointer
    user-select: none

  img
    cursor: pointer
    @include btnOpacity
    @include box(30px)
</style>

<script setup lang="ts">
import { ref } from "vue";
import { show } from "@/components/showPopup";
import { useCart } from "@/components/productPage_component/useCart";

const { products } = useCart();
</script>
