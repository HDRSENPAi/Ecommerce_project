<template lang="pug">
  .info
    h3.title Bringing you
    h3.title the 
    h3.title #[span best] 
    h3.title keyboards
    p.info-1 Located at the heart of Berlin City, KIIIBS is 
      | the premier store for high end keyboards, keycaps,
      | desk mats and other KIIIBS accessories. We have a large
      | showroom and luxury demonstration rooms available for you
      | to browse and experience a wide range of our products. 
    p.info-2.mt-3  Stop by our store to meet some of the fantastic people who
      | make KIIIBS the best place to buy your PC setup equipment. 
</template>

<style lang="sass" scoped>
@use "./../../../sass/_functions" as *
@use "./../../../sass/_global-rules" as *
@use "./../../../sass/_grid-system" as *
@use "./../../../sass/_mixins" as *
@use "./../../../sass/_variables" as *

.info
  width: 500px

  @include breakPoints(mobile)
    text-align: center

  .title
    text-transform: uppercase
    font-size: 40px

    span
      color: $mainColor

  p
    font-size: 16px
</style>

<script setup lang="ts"></script>
