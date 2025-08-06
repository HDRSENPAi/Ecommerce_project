<template lang="pug">
  .continueAndPayPopup.rounded-3.text-center
    svg.rounded-3(xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="black" class="h-8 w-8 lg:h-14 lg:w-14")
      path(stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5")
    span.d-block.mt-3 THANK YOU 
    span FOR YOUR ORDER
    p.mt-3 You will receive an email 
    p confirmation shortly. 
    .boughtProducts-container.mt-3
      .boughtProducts.mb-3(v-for="prod in products")
        .details.fw-bold
          img(:src="prod.img")
          .info
            span.d-block.title(v-text="prod.title")
            span.d-block.price(v-text="`$${prod.price}`")
          span.quantity(v-text="`x${prod.qty}`")
    router-link.router-link.theButton(to="/Home" @click="clearProducts") BACK TO HOME
</template>

<style lang="sass" scoped>
@use "./../../sass/_functions" as *
@use "./../../sass/_component" as *
@use "./../../sass/_global-rules" as *
@use "./../../sass/_grid-system" as *
@use "./../../sass/_mixins" as *
@use "./../../sass/_variables" as *

.continueAndPayPopup
  z-index: 100
  @include p-f-x-y-center
  @include box(fit-content)
  background-color: white
  padding: 20px

  .boughtProducts-container
    height: 90px
    overflow-y: scroll

  .boughtProducts
    .details
      @include flex-evenly
      width: 250px
      margin-inline: auto

      img
        @include box(60px)

  p
    width: 300px
    font-weight: bold
    color: black !important
    margin-inline: auto

  svg
    background-color: $mainColor
    @include box(50px)
    margin-right: 10px
    margin-bottom: 10px

  .theButton
    background-color: $mainColor
    border: 0
</style>

<script setup lang="ts">
import { ref } from "vue";
import { useCart } from "./useCart";
import { continueAndPayPopupVar } from "./continueAndPayPopupVisibility";

const { products } = useCart();

const clearProducts = () => {
  products.splice(0);
  continueAndPayPopupVar.value = false;
};
</script>
