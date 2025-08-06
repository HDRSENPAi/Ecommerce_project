<template lang="pug">
  .form
    button.btn.btn-secondary(@click="$router.back()") GO BACK
    .details.mt-4.p-4.rounded-3
      h2.mb-4 CHECKOUT
      h5 BILLING DETAILS
      .billing.mt-3
        div(
          v-for="input in inputs1" 
          :class="input"
        )
          label.mb-2.fw-bold(v-text="`${input} *`")
          input.rounded-3(:placeholder="input == 'Name' ? 'Alex Keebs' : input == 'Email' ? 'alex@main.com' :'+1000-555-0136'" required v-model="Data[input]")
      h5.mt-5 SHIPPING INFO
      input.rounded-3.address.d-block(type="text" placeholder="1134 Williams Avenue" v-model="address")
      .shipping.mt-3
        div(
          v-for="input in inputs2" 
          :class="input"
        )
          label.mb-2.fw-bold(v-text="`${input} *`")
          input.rounded-3(:placeholder="input == 'ZipCode' ? '10001' : input == 'City' ? 'New York' :'United States'" required v-model="Data[input]")
      h5.mt-5 PAYMENT DETAILS
      .payment
        label.mb-2.fw-bold Payment method
        .payment-container
          .e-money.rounded-3(
            @click="checked = 'e-money'"
            :class="{checked: checked == 'e-money'}"
          )
            input(v-if="checked == 'e-money'" type="radio" name="money" checked required)
            input(v-else type="radio" name="money" required)
            label.fw-bold.e-money-label e-money
          .cash.rounded-3(
            @click="checked = 'cash'"
            :class="{checked: checked == 'cash'}"
          )
            input(v-if="checked == 'cash'" type="radio" name="money" checked required)
            input(v-else type="radio" name="money" required)
            label.fw-bold.cash-label Cash on delivery
      .comment.mt-4
        label.mb-2 Add a comment
        textarea.rounded-3(placeholder="Your request" v-model="comment")
</template>

<style lang="sass" scoped>
@use "./../../sass/_functions" as *
@use "./../../sass/_component" as *
@use "./../../sass/_global-rules" as *
@use "./../../sass/_grid-system" as *
@use "./../../sass/_mixins" as *
@use "./../../sass/_variables" as *

.form
  width: 770px

  @include breakPoints(mobile)
    width: 100%

  .details
    background-color: #565e64
    color: white

    h5
      color: $mainColor
      letter-spacing: 1px

    .address
      display: block
      border: 2px solid #aaa
      width: 100%
      @include breakPoints(mobile)
        width: 100%

      &:focus
        border-color: $mainColor
        transition: .2s

    .billing, .shipping
      display: flex
      justify-content: space-between
      flex-wrap: wrap
      gap: 30px

      input
        display: block
        border: 2px solid #aaa
        width: 100%

        &:focus
          border-color: $mainColor
          transition: .2s

    .payment
      .payment-container
        display: flex
        gap: 30px

        @include breakPoints(mobile)
          display: block

        .e-money, .cash
          background-color: white
          width: 100%
          padding: 13px
          position: relative
          cursor: pointer
          transition: .3s
          height: fit-content
          display: flex
          margin-top: 10px

          &.checked
            background-color: $mainColor

          input[type="radio"]
            margin-right: 12px
            accent-color: black

          .e-money-label,
          .cash-label
            color: #777 !important

          label
            position: relative
            bottom: 2px

    .comment
      textarea
        display: block !important
        width: 100%
        border: 2px solid #aaa


        &:focus
          border-color: $mainColor
          transition: .2s
</style>

<script setup lang="ts">
import { ref, watch, defineExpose } from "vue";
import { continueAndPayPopupVar } from "./continueAndPayPopupVisibility";

const inputs1: string[] = ["Name", "Email", "Phone"];
const inputs2: string[] = ["ZipCode", "City", "Country"];

const savedCheck = localStorage.getItem("Checked");
const checked = ref<string>(savedCheck || "");

watch(
  checked,
  (newVal) => {
    localStorage.setItem("Checked", newVal);
  },
  { immediate: false }
);

const savedAddress = localStorage.getItem("address");
const address = ref<string>(savedAddress || "");

watch(
  address,
  (newVal) => {
    localStorage.setItem("address", newVal);
  },
  { immediate: false }
);

const savedComment = localStorage.getItem("comment");
const comment = ref<string>(savedComment || "");

watch(
  comment,
  (newVal) => {
    localStorage.setItem("comment", newVal);
  },
  { immediate: false }
);

const Data = ref({
  Name: "",
  Email: "",
  Phone: "",
  ZipCode: "",
  City: "",
  Country: "",
});

const savedData = localStorage.getItem("Data");
if (savedData) Data.value = JSON.parse(savedData);

watch(
  Data,
  (newVal) => {
    localStorage.setItem("Data", JSON.stringify(newVal));
  },
  { deep: true, immediate: false }
);

function submitForm() {
  const allFieldsFilled =
    Object.values(Data.value).every(Boolean) &&
    address.value &&
    comment.value &&
    checked.value;

  if (!allFieldsFilled) {
    alert("Please fill all fields before continuing.");
    return;
  }

  continueAndPayPopupVar.value = true;
}

function resetForm() {
  Data.value = {
    Name: "",
    Email: "",
    Phone: "",
    ZipCode: "",
    City: "",
    Country: "",
  };
  localStorage.removeItem("Data");
  address.value = "";
  localStorage.removeItem("address");
  comment.value = "";
  localStorage.removeItem("comment");
  checked.value = "";
  localStorage.removeItem("Check");
}

defineExpose({
  submitForm,
  resetForm,
});
</script>
