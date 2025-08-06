<template lang="pug">
  .product.my-5
    .imgAndInfo.my-5.theProduct
      Img(:img="img")
      .overlay(v-show="show" @click="show = false")
      addToCart(:img="img" :title="title" :price="price")
      info(:title="title" :img="img" :type="type" :path="path" :price="price" :desc="desc")
    .featuresAndBox.my-5.theProduct
      feature
      box
    .imgs(v-if="detailImages && detailImages.length >= 3")
      imgs(:detailImages="detailImages")
    products(:img="img" :title="title" :type="type" :path="path")

</template>

<style lang="sass" scoped>
@use "./../sass/_functions" as *
@use "./../sass/_component" as *
@use "./../sass/_global-rules" as *
@use "./../sass/_grid-system" as *
@use "./../sass/_mixins" as *
@use "./../sass/_variables" as *

.overlay
  @include popup-overlay

.imgAndInfo
  position: relative

.imgs
  max-width: 1100px
  margin-inline: auto
  @include flex-center
  flex-wrap: wrap
</style>

<script setup lang="ts">
import { onMounted, ref, defineProps } from "vue";
import { show } from "@/components/showPopup";

defineProps<{
  img: string;
  title: string;
  type: string;
  path: string;
  desc: string;
  price: number;
  detailImages: string[];
}>();

import Img from "./productPage_component/img.vue";
import info from "./productPage_component/info.vue";
import feature from "./productPage_component/feature.vue";
import box from "./productPage_component/box.vue";
import imgs from "./productPage_component/imgs.vue";
import products from "./productPage_component/products.vue";
import addToCart from "@/components/productPage_component/addToCartPopup.vue";
</script>
