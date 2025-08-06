<template lang="pug">
  .info
    h2 ZX9 KEYBOARD
    p Upgrade to premium keys that are phenominally
      | built to deliver a truly remarkable typing feel. 
    router-link(
      class="theButton"
      to="/zxNineKeyboard"
    ).theButton SEE MORE
</template>

<style lang="sass" scoped>
@use "./../../../../sass/_functions" as *
@use "./../../../../sass/_component" as *
@use "./../../../../sass/_global-rules" as *
@use "./../../../../sass/_grid-system" as *
@use "./../../../../sass/_mixins" as *
@use "./../../../../sass/_variables" as *

.info
  width: 300px

  h2
    font-size: 60px

  @include breakPoints(mobile)
    width: 350px
    padding-bottom: 10px
    margin-top: 10px

    .theButton
      width: fit-content
      font-size: 14px
      width: 120px

    h2
      font-size: 40px

  .theButton
    display: inline-block
    background-color: black
    color: white
    text-align: center
</style>

<script setup lang="ts"></script>
