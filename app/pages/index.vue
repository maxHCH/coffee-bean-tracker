<script setup lang="ts">
import type { Bean } from '~/types'

const { listBeans } = useBeans()

// Group beans into 進行中 / 已喝完.
const { data: beans, pending, error } = await useAsyncData('beans', () => listBeans())

const active = computed(() => (beans.value ?? []).filter((b: Bean) => !b.is_finished))
const finished = computed(() => (beans.value ?? []).filter((b: Bean) => b.is_finished))

const supabase = useSupabaseClient()
const router = useRouter()
async function signOut() {
  await supabase.auth.signOut()
  await router.push('/login')
}
</script>

<template>
  <main class="mx-auto max-w-screen-sm px-4 pb-24 pt-6">
    <header class="mb-6 flex items-center justify-between">
      <h1 class="text-2xl font-bold">☕ 我的咖啡豆</h1>
      <NuxtLink
        to="/beans/new"
        class="rounded-full bg-amber-700 px-4 py-2 text-sm font-medium text-white active:scale-95"
      >
        + 新增豆子
      </NuxtLink>
    </header>

    <p v-if="pending" class="text-stone-500">載入中…</p>
    <p v-else-if="error" class="text-red-600">載入失敗：{{ error.message }}</p>

    <template v-else>
      <section class="mb-8">
        <h2 class="mb-3 text-sm font-semibold text-stone-500">進行中（{{ active.length }}）</h2>
        <p v-if="!active.length" class="text-stone-400">還沒有豆子，新增一包吧！</p>
        <div class="grid gap-3">
          <BeanCard v-for="bean in active" :key="bean.id" :bean="bean" />
        </div>
      </section>

      <section v-if="finished.length">
        <h2 class="mb-3 text-sm font-semibold text-stone-500">已喝完（{{ finished.length }}）</h2>
        <div class="grid gap-3 opacity-70">
          <BeanCard v-for="bean in finished" :key="bean.id" :bean="bean" />
        </div>
      </section>
    </template>

    <NuxtLink
      to="/insights"
      class="mt-8 block text-center text-sm text-amber-700 underline"
    >
      📊 查看口味洞察
    </NuxtLink>
  </main>
</template>
