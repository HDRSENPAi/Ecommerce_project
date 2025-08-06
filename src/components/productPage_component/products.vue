<template lang="pug">
    .products.mt-5.text-center
      h2 YOU MAY ALSO LIKE
      .container.grid-3.mt-5
        .product(v-for="(product, i) in products")
          img(:src="product.img" alt="")
          h3.mt-3(v-text="product.title")
          h3(v-text="product.type")
          router-link(
            :to="product.path"
            class="router-link theButton"
          ) SEE PRODUCT
</template>

<style lang="sass" scoped>
@use "./../../sass/_functions" as *
@use "./../../sass/_component" as *
@use "./../../sass/_global-rules" as *
@use "./../../sass/_grid-system" as *
@use "./../../sass/_mixins" as *
@use "./../../sass/_variables" as *

.product
  margin-inline: auto

  .container
    max-width: 1100px

  img
    @include box(260px)
    @include prefixer(border-radius, 10px,(webkit moz ms o))

  .router-link
    background-color: $mainColor
    border: 0
</style>

<script setup lang="ts">
import { defineProps } from "vue";

const imgsContent = {
  product1: {
    img: "/products/deskmats/mat1-show.webp",
    title: "GRRR",
    type: "DESKMAT",
    path: "/grrDeskmat",
  },
  product2: {
    img: "/products/deskmats/mat2-show.webp",
    title: "KRAKEN",
    type: "DESKMAT",
    path: "/krakenDeskmat",
  },
  product3: {
    img: "/products/keyboards/pulsar-show.webp",
    title: "XX59",
    type: "KEYBOARD",
    path: "/XXFiveNineKeyboard",
  },
  product4: {
    img: "/products/keyboards/keeb1-show.webp",
    title: "XX99 MARK II",
    type: "KEYBOARD",
    path: "/xxNineNineMarkIIKeyboard",
  },
  product5: {
    img: "/products/keycaps/cap1-2.webp",
    title: "XX02 Metal",
    type: "KEYCAP",
    path: "/XXZeroTwoMetalKEYCAP",
  },
  product6: {
    img: "/products/keycaps/cap2-2.webp",
    title: "XX01 Metal",
    type: "KEYCAP",
    path: "/xxZeroOneMetalKeycap",
  },
  product7: {
    img: "/products/keyboards/keeb4-show.webp",
    title: "ZX9",
    type: "KEYBOARD",
    path: "/zxNineKeyboard",
  },
};

const productArray = Object.values(imgsContent);

const props = defineProps<{
  img: string;
  title: string;
  type: string;
  path: string;
}>();

type contentType = {
  img: string;
  title: string;
  type: string;
  path: string;
};
let products: contentType[] = [];

while (products.length < 3) {
  const randomProduct =
    productArray[Math.floor(Math.random() * productArray.length)];
  if (
    !products.some((p) => p.path === randomProduct.path) &&
    randomProduct.path !== props.path
  ) {
    products.push(randomProduct);
  }
}
</script>
