<script setup lang="ts">
import type { BrewInput } from '~/types'

const props = defineProps<{ beanId?: string }>()
const { createBrew } = useBrews()
const router = useRouter()
const saving = ref(false)
const error = ref('')

const methods = ['手沖', '義式', '愛樂壓', '法式濾壓', '摩卡壺', '冷萃']

const form = reactive<BrewInput>({
  bean_id: props.beanId ?? '',
  brewed_at: new Date().toISOString(),
  water_temp: 91,
  ratio: '1:15',
  grind_size: '',
  brew_time: null,
  coffee_dose: null,
  water_amount: null,
  method: '手沖',
  bloom_time: 30,
  rating: null,
  flavor_notes: '',
})

// 總沖煮時間以「分:秒」輸入，送出時組成 Postgres interval 字串。
const brewMin = ref<number | null>(null)
const brewSec = ref<number | null>(null)

async function submit() {
  if (!form.bean_id) return
  saving.value = true
  error.value = ''
  const total = (brewMin.value ?? 0) * 60 + (brewSec.value ?? 0)
  form.brew_time = total > 0 ? `${total} seconds` : null
  try {
    await createBrew(form)
    await router.push(`/beans/${form.bean_id}`)
  } catch (e: any) {
    error.value = e?.message ?? '儲存失敗'
    saving.value = false
  }
}
</script>

<template>
  <form class="grid gap-4" @submit.prevent="submit">
    <label class="grid gap-1">
      <span class="text-sm text-stone-500">沖煮手法</span>
      <select v-model="form.method" class="rounded-xl border border-stone-300 bg-white px-3 py-2 dark:bg-stone-900">
        <option v-for="m in methods" :key="m" :value="m">{{ m }}</option>
      </select>
    </label>

    <div class="grid grid-cols-2 gap-3">
      <label class="grid gap-1">
        <span class="text-sm text-stone-500">水溫 (°C)</span>
        <input v-model.number="form.water_temp" type="number" class="rounded-xl border border-stone-300 px-3 py-2" />
      </label>
      <label class="grid gap-1">
        <span class="text-sm text-stone-500">水粉比</span>
        <input v-model="form.ratio" class="rounded-xl border border-stone-300 px-3 py-2" />
      </label>
      <label class="grid gap-1">
        <span class="text-sm text-stone-500">粉量 (g)</span>
        <input v-model.number="form.coffee_dose" type="number" class="rounded-xl border border-stone-300 px-3 py-2" />
      </label>
      <label class="grid gap-1">
        <span class="text-sm text-stone-500">用水量 (ml)</span>
        <input v-model.number="form.water_amount" type="number" class="rounded-xl border border-stone-300 px-3 py-2" />
      </label>
      <label class="grid gap-1">
        <span class="text-sm text-stone-500">研磨度</span>
        <input v-model="form.grind_size" placeholder="中細 #18" class="rounded-xl border border-stone-300 px-3 py-2" />
      </label>
      <label class="grid gap-1">
        <span class="text-sm text-stone-500">燜蒸 (秒)</span>
        <input v-model.number="form.bloom_time" type="number" class="rounded-xl border border-stone-300 px-3 py-2" />
      </label>
    </div>

    <div class="grid gap-1">
      <span class="text-sm text-stone-500">總沖煮時間</span>
      <div class="flex items-center gap-2">
        <input v-model.number="brewMin" type="number" min="0" placeholder="分" class="w-full rounded-xl border border-stone-300 px-3 py-2" />
        <span class="text-stone-400">:</span>
        <input v-model.number="brewSec" type="number" min="0" max="59" placeholder="秒" class="w-full rounded-xl border border-stone-300 px-3 py-2" />
      </div>
    </div>

    <label class="grid gap-1">
      <span class="text-sm text-stone-500">評分 (1–5)</span>
      <input v-model.number="form.rating" type="number" min="1" max="5" step="0.5" class="rounded-xl border border-stone-300 px-3 py-2" />
    </label>

    <label class="grid gap-1">
      <span class="text-sm text-stone-500">風味感受</span>
      <textarea v-model="form.flavor_notes" rows="3" class="rounded-xl border border-stone-300 px-3 py-2" />
    </label>

    <p v-if="error" class="text-sm text-red-600">{{ error }}</p>

    <button
      type="submit"
      :disabled="saving || !form.bean_id"
      class="rounded-full bg-amber-700 px-4 py-3 font-medium text-white disabled:opacity-50"
    >
      {{ saving ? '儲存中…' : '儲存紀錄' }}
    </button>
  </form>
</template>
