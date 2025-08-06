<template lang="pug">
  .checkout.container.my-5
    Form(ref="formRef")
    Summary(@submit-form="handleSubmit" @reset-form="handleReset")
    .overlay(v-show="continueAndPayPopupVar" @click="continueAndPayPopupVar = false")
    continueAndPayPopup(v-show="continueAndPayPopupVar")
</template>

<style lang="sass" scoped>
@use "./../../sass/_functions" as *
@use "./../../sass/_component" as *
@use "./../../sass/_global-rules" as *
@use "./../../sass/_grid-system" as *
@use "./../../sass/_mixins" as *
@use "./../../sass/_variables" as *

.overlay
  @include popup-overlay

.checkout
  display: flex
  flex-wrap: wrap
  max-width: 1100px
  column-gap: 50px

  @include breakPoints(mobile)
    justify-content: center

  @include breakPoints(small)
    justify-content: center

  @include breakPoints(medium)
    justify-content: center
</style>

<script setup lang="ts">
import { ref } from "vue";

import Form from "./form.vue";
import Summary from "./summary.vue";
import continueAndPayPopup from "./continueAndPayPopup.vue";
import { continueAndPayPopupVar } from "./continueAndPayPopupVisibility";

const formRef = ref();

function handleSubmit() {
  if (formRef.value) {
    formRef.value.submitForm();
  }
}

function handleReset() {
  if (formRef.value) {
    formRef.value.resetForm();
  }
}
</script>
