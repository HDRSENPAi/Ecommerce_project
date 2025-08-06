<template lang="pug">
  .zxNineKeyboard.theProduct.container.my-5.p-3
    Info
    Img
</template>

<style lang="sass" scoped>
@use "./../../../sass/_component" as *
@use "./../../../sass/_global-rules" as *
</style>

<script setup lang="ts">
import { onMounted, ref, reactive } from "vue";

import Img from "./mythic_component/img.vue";
import Info from "./mythic_component/info.vue";
</script>
