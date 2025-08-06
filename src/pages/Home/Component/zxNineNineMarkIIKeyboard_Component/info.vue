<template lang="pug">
  .new-product.text-white
    span.newProd NEW PRODUCT
    span.prod XX99 MARK II KEYBOARD
    p Enjoy a natural, light typing experience
      | and exceptional build quality
      | made for the passionate coding enthusiast.
    router-link(
      class="theButton"
      to="/xxNineNineMarkIIKeyboard"
    ) SEE PRODUCT
</template>

<style lang="sass" scoped>
@use "./../../../../sass/_functions" as *
@use "./../../../../sass/_component" as *
@use "./../../../../sass/_global-rules" as *
@use "./../../../../sass/_grid-system" as *
@use "./../../../../sass/_mixins" as *
@use "./../../../../sass/_variables" as *

.new-product
  width: 50%

  @include breakPoints(mobile)
    text-align: center
    z-index: 1
    margin-inline: auto

  .newProd
    font-size: 14px
    display: block
    @include breakPoints(mobile)
      opacity: .8

  .theButton
    display: inline-block
    text-align: center
    color: black

  .prod
    font-size: 60px
    @include breakPoints(mobile)
      opacity: .8

    @include breakPoints(mobile)
      font-size: 48px

  p
    color: white
    font-size: 15px
    @include breakPoints(mobile)
      opacity: .8
</style>

<script setup lang="ts"></script>
