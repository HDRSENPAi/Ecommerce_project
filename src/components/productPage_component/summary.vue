<template lang="pug">
  .summary.p-4.rounded-3
    .details
      h2 SUMMARY
      .products 
        .products-container
          .prod-content.d-flex.mb-2(v-for="product in products")
              img.rounded-3(:src="product.img")
              .box.d-flex
                .content
                  span(v-text="product.title")
                  span(v-text="`$${product.price}`")
                .quantity
                  span x{{product.qty}}
        .prices
          p.total.mt-3 Total: #[span(v-text="`$${totalPrice}`")]
          p.shipping Shipping: #[span(:class="{lineThrough: biggerThanOne}") $50]
          p.vat VAT(INCLUDED): #[span(v-text="`$${totalVat}`")]
          p.grandTotal Grand Total: #[span(v-text="hasQtyOne ? `$${totalPrice + 50}` : `$${totalPrice}`")]

      input(type="reset" class="theButton" @click="$emit('reset-form')")
      input(type="submit" class="theButton" value="CONTINUE & PAY" @click="$emit('submit-form')")
</template>

<style lang="sass" scoped>
@use "./../../sass/_functions" as *
@use "./../../sass/_component" as *
@use "./../../sass/_global-rules" as *
@use "./../../sass/_grid-system" as *
@use "./../../sass/_mixins" as *
@use "./../../sass/_variables" as *

.summary
  position: relative
  top: 60px
  @include box(250px, fit-content)
  background-color: #565e64
  color: white
  margin-bottom: 3rem

  .products-container
    height: 90px
    overflow-y: scroll

    .box
      width: 130px
      display: flex
      justify-content: space-between

      span
        font-size: 12px
        display: block

  .prices
    .shipping
      span.lineThrough
        text-decoration: line-through

  p
    color: white !important
    font-size: 18px

  img
    @include box(70px)
    margin-right: 10px
</style>

<script setup lang="ts">
import { computed } from "vue";
import { useCart } from "@/components/productPage_component/useCart";

const { products, prodNum, updateQty, deleteAll, totalPrice } = useCart();

const totalVat = computed(() =>
  products.reduce((total, p) => total + 129.8 * p.qty, 0).toFixed(2)
);

const biggerThanOne = computed(() => products.some((p) => p.qty > 1));
const hasQtyOne = computed(() => products.some((p) => p.qty === 1));
</script>
