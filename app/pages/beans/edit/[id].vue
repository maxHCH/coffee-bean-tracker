<script setup lang="ts">
import type { BeanInput } from '~/types'

const route = useRoute()
const id = route.params.id as string

const { getBean, updateBean } = useBeans()
const router = useRouter()

const { data: bean } = await useAsyncData(`bean-${id}`, () => getBean(id))

// Only feed BeanInput-shaped fields into the form (drop id/user_id/created_at).
const initial = computed<Partial<BeanInput> | undefined>(() => {
  if (!bean.value) return undefined
  const { id: _id, user_id: _user, created_at: _created, ...rest } = bean.value
  return rest
})

const saving = ref(false)
const error = ref('')

async function save(payload: BeanInput) {
  saving.value = true
  error.value = ''
  try {
    await updateBean(id, payload)
    await router.push(`/beans/${id}`)
  } catch (e: any) {
    error.value = e?.message ?? '儲存失敗'
    saving.value = false
  }
}
</script>

<template>
  <main class="mx-auto max-w-screen-sm px-4 pb-24 pt-6">
    <NuxtLink :to="`/beans/${id}`" class="text-sm text-stone-500">← 返回</NuxtLink>
    <h1 class="mb-6 mt-2 text-xl font-bold">編輯豆子</h1>

    <BeanForm
      v-if="initial"
      :initial="initial"
      :submitting="saving"
      submit-label="更新"
      @submit="save"
    />

    <p v-if="error" class="mt-4 text-center text-sm text-red-600">{{ error }}</p>
  </main>
</template>
