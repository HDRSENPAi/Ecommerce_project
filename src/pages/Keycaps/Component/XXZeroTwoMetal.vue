<template lang="pug">
  .xx02Metal.theProduct.container.my-5.p-3
    Info
    Img
</template>

<style lang="sass" scoped>
@use "./../../../sass/_functions" as *
@use "./../../../sass/_component" as *
@use "./../../../sass/_global-rules" as *
@use "./../../../sass/_grid-system" as *
@use "./../../../sass/_mixins" as *
@use "./../../../sass/_variables" as *
</style>

<script setup lang="ts">
import { onMounted, ref, reactive } from "vue";

import Img from "./XXZeroTwoMetal_component/img.vue";
import Info from "./XXZeroTwoMetal_component/info.vue";
</script>
