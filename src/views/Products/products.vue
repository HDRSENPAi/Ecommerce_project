<template lang="pug">
  .products.container.grid-3
    .product(
      v-for="(product, i) in products" 
      :key="i" 
    )
      .shop
        h4.name.mb-4 {{ product }}s
        a.name(v-font="18") shop #[span >]
      router-link(
        :to="`/${product}`"
      )
        img(:src="paths[i]" alt="")
</template>

<style lang="sass" scoped>
@use "./../../sass/_functions" as *
@use "./../../sass/_global-rules" as *
@use "./../../sass/_grid-system" as *
@use "./../../sass/_mixins" as *
@use "./../../sass/_variables" as *

.products
  margin-top: 80px
  margin-inline: auto
  text-align: center
  max-width: 1100px

  .product
    position: relative
    cursor: pointer
    @include box(300px, 140px)
    padding: 0
    margin-block: 5rem
    margin-inline: auto
    @include breakPoints(mobile)
      width: 350px

    &:hover
      .shop
        transition: .3s
        margin-top: 5px

      img
        transition: .3s
        bottom: 160px

    .shop
      background-color: rgb(241 241 241 / 1)
      @include box(300px, 140px)
      @include prefixer(border-radius, 10px, (webkit moz ms o))
      @include p-a-x-y-center

      @include breakPoints(mobile)
        width: 350px

      h4, a
        @include p-a-x-center
        bottom: 10px
        color: black

        span
          color: $mainColor

    img
      @include box(280px)
      color: white
      position: relative
      bottom: 150px
</style>

<script setup lang="ts">
const products: string[] = ["Keyboard", "Keycaps", "Deskmats"];
const paths: string[] = [
  "products/categories/category-keyboards.webp",
  "products/categories/category-keycaps.webp",
  "products/categories/category-deskmats.webp",
];
</script>
