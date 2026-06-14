<script setup lang="ts">
import type { BeanInput } from '~/types'

const props = withDefaults(
  defineProps<{
    initial?: Partial<BeanInput>
    submitting?: boolean
    submitLabel?: string
  }>(),
  { submitLabel: '儲存' },
)

const emit = defineEmits<{ submit: [payload: BeanInput] }>()

const roastLevels = ['淺焙', '中淺焙', '中焙', '中深焙', '深焙']

const form = reactive<BeanInput>({
  brand: '',
  name: '',
  origin: '',
  process: '',
  roast_level: '淺焙',
  roast_date: null,
  buy_date: null,
  price: null,
  source: '',
  flavor_tags: [],
  image_url: null,
  is_finished: false,
  notes: '',
  ...props.initial,
})

const { uploadImage } = useUpload()
const uploading = ref(false)
const uploadError = ref('')

async function onFileChange(e: Event) {
  const file = (e.target as HTMLInputElement).files?.[0]
  if (!file) return
  uploading.value = true
  uploadError.value = ''
  try {
    form.image_url = await uploadImage(file)
  } catch (err: any) {
    uploadError.value = err?.data?.statusMessage ?? err?.message ?? '上傳失敗'
  } finally {
    uploading.value = false
  }
}

function submit() {
  // Empty <input type="date"|"number"> yields '' — normalise to null so
  // Postgres date/numeric columns don't choke on an empty string.
  const clean = <T>(v: T) => (v === '' || (typeof v === 'number' && Number.isNaN(v)) ? null : v)
  emit('submit', {
    ...form,
    roast_date: clean(form.roast_date),
    buy_date: clean(form.buy_date),
    price: clean(form.price),
  })
}
</script>

<template>
  <form class="grid gap-4" @submit.prevent="submit">
    <!-- 照片 -->
    <div class="grid gap-2">
      <span class="text-sm text-stone-500">豆袋照片</span>
      <div class="flex items-center gap-3">
        <img
          v-if="form.image_url"
          :src="form.image_url"
          alt="豆袋照片"
          class="h-20 w-20 rounded-xl object-cover"
        />
        <div
          v-else
          class="flex h-20 w-20 items-center justify-center rounded-xl bg-amber-100 text-2xl dark:bg-amber-900/30"
        >
          ☕
        </div>
        <div class="grid gap-1">
          <label
            class="cursor-pointer rounded-full border border-stone-300 px-3 py-1.5 text-sm"
          >
            {{ uploading ? '上傳中…' : form.image_url ? '更換照片' : '選擇照片' }}
            <input type="file" accept="image/*" class="hidden" :disabled="uploading" @change="onFileChange" />
          </label>
          <button
            v-if="form.image_url"
            type="button"
            class="text-left text-xs text-red-600"
            @click="form.image_url = null"
          >
            移除照片
          </button>
        </div>
      </div>
      <p v-if="uploadError" class="text-xs text-red-600">{{ uploadError }}</p>
    </div>

    <label class="grid gap-1">
      <span class="text-sm text-stone-500">品牌 *</span>
      <input v-model="form.brand" required class="rounded-xl border border-stone-300 px-3 py-2" />
    </label>
    <label class="grid gap-1">
      <span class="text-sm text-stone-500">豆名 *</span>
      <input v-model="form.name" required class="rounded-xl border border-stone-300 px-3 py-2" />
    </label>
    <label class="grid gap-1">
      <span class="text-sm text-stone-500">產區</span>
      <input v-model="form.origin" class="rounded-xl border border-stone-300 px-3 py-2" />
    </label>
    <label class="grid gap-1">
      <span class="text-sm text-stone-500">處理法</span>
      <input v-model="form.process" placeholder="水洗 / 日曬 / 蜜處理" class="rounded-xl border border-stone-300 px-3 py-2" />
    </label>
    <label class="grid gap-1">
      <span class="text-sm text-stone-500">烘焙度</span>
      <select v-model="form.roast_level" class="rounded-xl border border-stone-300 bg-white px-3 py-2 dark:bg-stone-900">
        <option v-for="level in roastLevels" :key="level" :value="level">{{ level }}</option>
      </select>
    </label>

    <div class="grid grid-cols-2 gap-3">
      <label class="grid gap-1">
        <span class="text-sm text-stone-500">烘焙日期</span>
        <input v-model="form.roast_date" type="date" class="rounded-xl border border-stone-300 px-3 py-2" />
      </label>
      <label class="grid gap-1">
        <span class="text-sm text-stone-500">購買日期</span>
        <input v-model="form.buy_date" type="date" class="rounded-xl border border-stone-300 px-3 py-2" />
      </label>
      <label class="grid gap-1">
        <span class="text-sm text-stone-500">價格</span>
        <input v-model.number="form.price" type="number" min="0" step="1" class="rounded-xl border border-stone-300 px-3 py-2" />
      </label>
      <label class="grid gap-1">
        <span class="text-sm text-stone-500">購買來源</span>
        <input v-model="form.source" class="rounded-xl border border-stone-300 px-3 py-2" />
      </label>
    </div>

    <FlavorPicker v-model="form.flavor_tags" />

    <label class="grid gap-1">
      <span class="text-sm text-stone-500">備註</span>
      <textarea v-model="form.notes" rows="3" class="rounded-xl border border-stone-300 px-3 py-2" />
    </label>

    <label class="flex items-center gap-2">
      <input v-model="form.is_finished" type="checkbox" class="h-4 w-4 rounded border-stone-300" />
      <span class="text-sm text-stone-600">已喝完</span>
    </label>

    <button
      type="submit"
      :disabled="submitting || uploading"
      class="mt-2 rounded-full bg-amber-700 px-4 py-3 font-medium text-white disabled:opacity-50"
    >
      {{ submitting ? '儲存中…' : submitLabel }}
    </button>
  </form>
</template>
