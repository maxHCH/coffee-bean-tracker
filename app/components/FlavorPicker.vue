<script setup lang="ts">
// Simple tag input bound via v-model (string[]).
const model = defineModel<string[] | null>({ default: () => [] })
const draft = ref('')

// Common 淺焙 flavour suggestions.
const presets = ['花香', '柑橘', '莓果', '茶感', '蜂蜜', '焦糖', '堅果', '巧克力', '熱帶水果']

function add(tag: string) {
  const t = tag.trim()
  if (!t) return
  const current = model.value ?? []
  if (!current.includes(t)) model.value = [...current, t]
  draft.value = ''
}

function remove(tag: string) {
  model.value = (model.value ?? []).filter((t) => t !== tag)
}
</script>

<template>
  <div class="grid gap-2">
    <span class="text-sm text-stone-500">風味標籤</span>

    <div v-if="model?.length" class="flex flex-wrap gap-1.5">
      <button
        v-for="tag in model"
        :key="tag"
        type="button"
        class="rounded-full bg-amber-100 px-2.5 py-1 text-sm text-amber-800"
        @click="remove(tag)"
      >
        {{ tag }} ✕
      </button>
    </div>

    <input
      v-model="draft"
      placeholder="輸入後按 Enter"
      class="rounded-xl border border-stone-300 px-3 py-2"
      @keydown.enter.prevent="add(draft)"
    />

    <div class="flex flex-wrap gap-1.5">
      <button
        v-for="p in presets"
        :key="p"
        type="button"
        class="rounded-full border border-stone-200 px-2.5 py-1 text-xs text-stone-500"
        @click="add(p)"
      >
        + {{ p }}
      </button>
    </div>
  </div>
</template>
