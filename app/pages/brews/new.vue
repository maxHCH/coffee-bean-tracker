<script setup lang="ts">
const route = useRoute()
const beanId = route.query.bean as string | undefined

// TODO: 完整沖煮參數表單透過 <BrewParamForm /> 收集，
// 呼叫 useBrews().createBrew() 後導回豆子詳情頁。
</script>

<template>
  <main class="mx-auto max-w-screen-sm px-4 pb-24 pt-6">
    <h1 class="mb-6 text-xl font-bold">新增沖煮紀錄</h1>
    <BrewParamForm :bean-id="beanId" />
  </main>
</template>
