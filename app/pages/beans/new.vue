<script setup lang="ts">
import type { BeanInput } from '~/types'

const { createBean } = useBeans()
const router = useRouter()
const saving = ref(false)
const error = ref('')

async function save(payload: BeanInput) {
  saving.value = true
  error.value = ''
  try {
    const bean = await createBean(payload)
    await router.push(`/beans/${bean.id}`)
  } catch (e: any) {
    error.value = e?.message ?? '儲存失敗'
    saving.value = false
  }
}
</script>

<template>
  <main class="mx-auto max-w-screen-sm px-4 pb-24 pt-6">
    <NuxtLink to="/" class="text-sm text-stone-500">← 返回</NuxtLink>
    <h1 class="mb-6 mt-2 text-xl font-bold">新增豆子</h1>

    <BeanForm :submitting="saving" @submit="save" />

    <p v-if="error" class="mt-4 text-center text-sm text-red-600">{{ error }}</p>
  </main>
</template>
