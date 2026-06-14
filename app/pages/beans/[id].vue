<script setup lang="ts">
const route = useRoute()
const router = useRouter()
const id = route.params.id as string

const { getBean, updateBean, deleteBean } = useBeans()
const { listBrewsForBean } = useBrews()
const { getBrewSuggestion } = useAI()

const { data: bean, refresh } = await useAsyncData(`bean-${id}`, () => getBean(id))
const { data: brews } = await useAsyncData(`brews-${id}`, () => listBrewsForBean(id))

// 烘焙後天數（養豆 / 賞味期參考）
const daysSinceRoast = computed(() => {
  if (!bean.value?.roast_date) return null
  const ms = Date.now() - new Date(bean.value.roast_date).getTime()
  return Math.floor(ms / 86_400_000)
})

const togglingFinished = ref(false)
async function toggleFinished() {
  if (!bean.value) return
  togglingFinished.value = true
  try {
    await updateBean(id, { is_finished: !bean.value.is_finished })
    await refresh()
  } finally {
    togglingFinished.value = false
  }
}

const deleting = ref(false)
async function removeBean() {
  if (!confirm('確定要刪除這包豆子？相關沖煮紀錄也會一併刪除。')) return
  deleting.value = true
  try {
    await deleteBean(id)
    await router.push('/')
  } finally {
    deleting.value = false
  }
}

// AI 沖煮建議
const suggestion = ref('')
const suggesting = ref(false)
const suggestError = ref('')
async function fetchSuggestion() {
  if (!bean.value) return
  suggesting.value = true
  suggestError.value = ''
  try {
    const res = await getBrewSuggestion(bean.value)
    suggestion.value = res.suggestion
  } catch (e: any) {
    suggestError.value = e?.data?.statusMessage ?? e?.message ?? '取得建議失敗'
  } finally {
    suggesting.value = false
  }
}
</script>

<template>
  <main class="mx-auto max-w-screen-sm px-4 pb-24 pt-6">
    <NuxtLink to="/" class="text-sm text-stone-500">← 返回</NuxtLink>

    <template v-if="bean">
      <div class="mt-2 flex gap-4">
        <img
          v-if="bean.image_url"
          :src="bean.image_url"
          :alt="bean.name"
          class="h-24 w-24 shrink-0 rounded-2xl object-cover"
        />
        <div
          v-else
          class="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl bg-amber-100 text-3xl dark:bg-amber-900/30"
        >
          ☕
        </div>
        <div class="min-w-0 flex-1">
          <h1 class="text-2xl font-bold">{{ bean.name }}</h1>
          <p class="text-stone-500">{{ bean.brand }}</p>
          <span
            v-if="bean.is_finished"
            class="mt-1 inline-block rounded-full bg-stone-200 px-2 py-0.5 text-xs text-stone-600 dark:bg-stone-800 dark:text-stone-300"
          >
            已喝完
          </span>
        </div>
      </div>

      <!-- 風味標籤 -->
      <div v-if="bean.flavor_tags?.length" class="mt-4 flex flex-wrap gap-1.5">
        <span
          v-for="tag in bean.flavor_tags"
          :key="tag"
          class="rounded-full bg-amber-100 px-2.5 py-1 text-sm text-amber-800 dark:bg-amber-900/30 dark:text-amber-200"
        >
          {{ tag }}
        </span>
      </div>

      <!-- 詳細資訊 -->
      <dl class="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 rounded-2xl bg-white p-4 text-sm shadow-sm dark:bg-stone-900">
        <div v-if="bean.origin">
          <dt class="text-stone-400">產區</dt>
          <dd>{{ bean.origin }}</dd>
        </div>
        <div v-if="bean.process">
          <dt class="text-stone-400">處理法</dt>
          <dd>{{ bean.process }}</dd>
        </div>
        <div v-if="bean.roast_level">
          <dt class="text-stone-400">烘焙度</dt>
          <dd>{{ bean.roast_level }}</dd>
        </div>
        <div v-if="bean.roast_date">
          <dt class="text-stone-400">烘焙日期</dt>
          <dd>
            {{ bean.roast_date }}
            <span v-if="daysSinceRoast !== null" class="text-stone-400">（{{ daysSinceRoast }} 天前）</span>
          </dd>
        </div>
        <div v-if="bean.buy_date">
          <dt class="text-stone-400">購買日期</dt>
          <dd>{{ bean.buy_date }}</dd>
        </div>
        <div v-if="bean.price != null">
          <dt class="text-stone-400">價格</dt>
          <dd>NT$ {{ bean.price }}</dd>
        </div>
        <div v-if="bean.source">
          <dt class="text-stone-400">來源</dt>
          <dd>{{ bean.source }}</dd>
        </div>
      </dl>

      <p v-if="bean.notes" class="mt-3 whitespace-pre-wrap rounded-2xl bg-white p-4 text-sm text-stone-600 shadow-sm dark:bg-stone-900 dark:text-stone-300">
        {{ bean.notes }}
      </p>

      <!-- 操作 -->
      <div class="mt-4 flex flex-wrap gap-2">
        <NuxtLink
          :to="`/beans/edit/${id}`"
          class="rounded-full border border-stone-300 px-4 py-2 text-sm font-medium"
        >
          編輯
        </NuxtLink>
        <button
          type="button"
          :disabled="togglingFinished"
          class="rounded-full border border-stone-300 px-4 py-2 text-sm font-medium disabled:opacity-50"
          @click="toggleFinished"
        >
          {{ bean.is_finished ? '標記為進行中' : '標記為已喝完' }}
        </button>
        <button
          type="button"
          :disabled="deleting"
          class="rounded-full border border-red-200 px-4 py-2 text-sm font-medium text-red-600 disabled:opacity-50"
          @click="removeBean"
        >
          刪除
        </button>
      </div>

      <!-- AI 沖煮建議 -->
      <section class="mt-6 rounded-2xl border border-amber-200 bg-amber-50/60 p-4 dark:border-amber-900/40 dark:bg-amber-900/10">
        <div class="flex items-center justify-between">
          <h2 class="text-sm font-semibold text-amber-800 dark:text-amber-200">🤖 AI 沖煮建議</h2>
          <button
            type="button"
            :disabled="suggesting"
            class="rounded-full bg-amber-700 px-3 py-1.5 text-xs font-medium text-white disabled:opacity-50"
            @click="fetchSuggestion"
          >
            {{ suggesting ? '思考中…' : suggestion ? '重新產生' : '取得建議' }}
          </button>
        </div>
        <p v-if="suggestError" class="mt-2 text-sm text-red-600">{{ suggestError }}</p>
        <p v-else-if="suggestion" class="mt-2 whitespace-pre-wrap text-sm text-stone-700 dark:text-stone-200">
          {{ suggestion }}
        </p>
        <p v-else class="mt-2 text-sm text-stone-500">
          根據產區、處理法與風味標籤，請 Claude 給你一組沖煮參數起點。
        </p>
      </section>

      <!-- 沖煮紀錄 -->
      <div class="mt-6 flex items-center justify-between">
        <h2 class="text-lg font-semibold">沖煮紀錄</h2>
        <NuxtLink
          :to="`/brews/new?bean=${id}`"
          class="rounded-full bg-amber-700 px-3 py-1.5 text-sm text-white"
        >
          + 紀錄
        </NuxtLink>
      </div>

      <p v-if="!brews?.length" class="mt-3 text-stone-400">尚無沖煮紀錄。</p>
      <div class="mt-3 grid gap-3">
        <BrewCard v-for="brew in brews" :key="brew.id" :brew="brew" />
      </div>
    </template>
  </main>
</template>
