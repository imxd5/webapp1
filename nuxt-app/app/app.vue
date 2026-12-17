
<script setup>
import { ref } from 'vue'

const title = 'เว็บรายรับ-รายจ่ายของฉัน'
const balance = ref(0)

function addIncome() {
  balance.value += 100
}

function addExpense() {
  balance.value -= 50
}
</script>

<template>
  <div>
    <NuxtRouteAnnouncer />

    <h1>{{ title }}</h1>

    <p>ยอดเงินคงเหลือ: {{ balance }} บาท</p>

    <button @click="addIncome">
      รับเงิน 100 บาท
    </button>
    <button @click="addExpense">
      จ่ายเงิน 50 บาท
    </button>
  </div>
</template>

//dream