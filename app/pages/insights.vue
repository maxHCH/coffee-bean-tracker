<script setup lang="ts">
const { listAllBrews } = useBrews()
const { listBeans } = useBeans()
const { getTasteAnalysis } = useAI()

const { data, pending } = await useAsyncData('insights-data', async () => {
  const [brews, beans] = await Promise.all([listAllBrews(), listBeans()])
  return { brews, beans }
})

const brewCount = computed(() => data.value?.brews.length ?? 0)

// 把豆子的產區/處理法等資訊併入每筆沖煮紀錄，讓分析更有依據。
const enrichedBrews = computed(() => {
  const beanById = new Map((data.value?.beans ?? []).map((b) => [b.id, b] as const))
  return (data.value?.brews ?? []).map((brew) => {
    const bean = beanById.get(brew.bean_id)
    return {
      bean_name: bean?.name ?? null,
      origin: bean?.origin ?? null,
      process: bean?.process ?? null,
      roast_level: bean?.roast_level ?? null,
      method: brew.method,
      water_temp: brew.water_temp,
      ratio: brew.ratio,
      grind_size: brew.grind_size,
      bloom_time: brew.bloom_time,
      rating: brew.rating,
      flavor_notes: brew.flavor_notes,
    }
  })
})

const analysis = ref<string | null>(null)
const analyzing = ref(false)
const error = ref('')

async function analyze() {
  analyzing.value = true
  error.value = ''
  try {
    const res = await getTasteAnalysis(enrichedBrews.value as any)
    analysis.value = res.analysis
  } catch (e: any) {
    error.value = e?.data?.statusMessage ?? e?.message ?? '分析失敗'
  } finally {
    analyzing.value = false
  }
}
</script>

<template>
  <main class="mx-auto max-w-screen-sm px-4 pb-24 pt-6">
    <NuxtLink to="/" class="text-sm text-stone-500">← 返回</NuxtLink>
    <h1 class="mb-6 mt-2 text-2xl font-bold">📊 口味洞察</h1>

    <p v-if="pending" class="text-stone-500">載入中…</p>

    <template v-else>
      <p class="mb-4 text-sm text-stone-500">目前累積 {{ brewCount }} 筆沖煮紀錄。</p>

      <p v-if="brewCount < 3" class="text-stone-400">
        累積至少 3 筆沖煮紀錄後，這裡會由 Claude 分析你的口味偏好。
      </p>

      <template v-else>
        <button
          type="button"
          :disabled="analyzing"
          class="rounded-full bg-amber-700 px-4 py-2.5 text-sm font-medium text-white disabled:opacity-50"
          @click="analyze"
        >
          {{ analyzing ? 'Claude 分析中…' : analysis ? '重新分析' : '開始分析我的口味' }}
        </button>

        <p v-if="error" class="mt-4 text-sm text-red-600">{{ error }}</p>

        <article
          v-else-if="analysis"
          class="mt-4 whitespace-pre-wrap rounded-2xl bg-white p-4 text-sm leading-relaxed shadow-sm dark:bg-stone-900"
        >
          {{ analysis }}
        </article>
      </template>
    </template>
  </main>
</template>
