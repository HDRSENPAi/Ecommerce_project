<template lang="pug">
    .details.mb-3
      h3 Kraken Deskmat
      router-link(
      class="theButton router-link"
      to="/krakenDeskmat"
    ) SEE MORE
</template>

<style lang="sass" scoped>
@use "./../../../../sass/_functions" as *
@use "./../../../../sass/_component" as *
@use "./../../../../sass/_global-rules" as *
@use "./../../../../sass/_grid-system" as *
@use "./../../../../sass/_mixins" as *
@use "./../../../../sass/_variables" as *

.details
  @include breakPoints(mobile)
    margin-inline: auto
    text-align: center
</style>

<script setup lang="ts"></script>
