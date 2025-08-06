<template lang="pug">
  transition(name="fade")
    .popup(v-show="show")
      button.btn.btn-secondary.close(@click="show = false") CLose 
      .cartsCount
        h3.mt-3 CART({{ prodNum }})
        button.mt-3.btn.btn-danger(@click="deleteAll") Delete All
      .hasNotProducts.text-center.p-3.mt-4(v-if="prodNum <= 0") No items in cart yet.
      .hasProducts.text-center.p-3(v-else)
        .product(
          v-for="(prod, i) in products" 
          :key="i" 
          v-show="prod.qty > 0"
        )
          .details.fw-bold
            img(:src="prod.img")
            .info
              span.d-block.title(v-text="prod.title")
              span.d-block.price(v-text="`$${prod.price}`")

          .addSubstituteProduct
            span.substitute(@click="updateQty(prod.title, -1)") -
            span.fw-bold(v-text="prod.qty")
            span.add(@click="updateQty(prod.title, 1)") +

      .checkOut
        router-link(
          v-show="prodNum >= 1"
          class="router-link theButton"
          to="/checkOut"
          @click="show = false"
        ) CHECKOUT

      .totalPrice
        span.total TOTAL
        span.price.fw-bold(v-text="`$${totalPrice}`")

</template>

<style lang="sass" scoped>
@use "./../../sass/_functions" as *
@use "./../../sass/_component" as *
@use "./../../sass/_global-rules" as *
@use "./../../sass/_grid-system" as *
@use "./../../sass/_mixins" as *
@use "./../../sass/_variables" as *

.router-link
  background-color: $mainColor
  border: 0

.popup
  position: fixed
  background-color: white
  @include box(400px, 450px)
  padding: 10px
  z-index: 100
  top: 10px
  right: 10px
  box-shadow: 2px 2px 2px 1px #afafaf
  @include prefixer(border-radius, 10px, (webkit moz ms o))

  @include breakPoints(mobile)
    right: 0
    width: 350px
    @include p-a-x-y-center

  .checkOut
    text-align: center
    @include p-a-x-center
    bottom: 20px

  .hasProducts
    height: 250px
    overflow-y: auto

    .product
      position: relative
      @include flex-between
      margin-bottom: 10px

      .details
        @include flex-center-vert

        img
          @include box(80px)
          margin-right: 10px
          @include prefixer(border-radius, 10px,(webkit moz ms o))

        .info
          width: 80px

          .title
            display: inline-block

          .title, .price
            font-size: 12px

      .addSubstituteProduct
        @include flex-center

        span
          padding-inline: 10px
          user-select: none

        .add, .substitute
          @include circle(20px, #aaa)
          color: white
          cursor: pointer
          @include flex-center
          font-size: 20px
          user-select: none

  .cartsCount, .totalPrice
    @include flex-between

    &.totalPrice
      position: absolute
      width: calc(100% - 10%)
      bottom: 10px
      @include flex-between

      span
        font-size: 20px
</style>

<script setup lang="ts">
import { show } from "@/components/showPopup";
import { useCart } from "@/components/productPage_component/useCart";

const { products, prodNum, updateQty, deleteAll, totalPrice } = useCart();
</script>
