<template lang="pug">
  .title.text-center.p-5(v-bgc="'black'")
    h2.text-center.text-white 
      slot
</template>

<style lang="sass" scoped></style>

<script setup lang="ts">
import { onMounted, ref, reactive } from "vue";
</script>
