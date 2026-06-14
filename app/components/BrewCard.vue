<script setup lang="ts">
import type { Brew } from '~/types'

defineProps<{ brew: Brew }>()
</script>

<template>
  <div class="rounded-2xl border border-stone-200 bg-white p-3 shadow-sm dark:border-stone-800 dark:bg-stone-900">
    <div class="flex items-center justify-between">
      <span class="text-sm font-medium">{{ brew.method ?? '手沖' }}</span>
      <span v-if="brew.rating" class="text-amber-500">
        {{ '★'.repeat(Math.round(brew.rating)) }}
      </span>
    </div>
    <dl class="mt-2 grid grid-cols-2 gap-x-4 gap-y-1 text-xs text-stone-500">
      <div v-if="brew.water_temp"><dt class="inline">水溫</dt> {{ brew.water_temp }}°C</div>
      <div v-if="brew.ratio"><dt class="inline">水粉比</dt> {{ brew.ratio }}</div>
      <div v-if="brew.grind_size"><dt class="inline">研磨</dt> {{ brew.grind_size }}</div>
      <div v-if="brew.bloom_time"><dt class="inline">燜蒸</dt> {{ brew.bloom_time }}s</div>
    </dl>
    <p v-if="brew.flavor_notes" class="mt-2 text-sm text-stone-600 dark:text-stone-300">
      {{ brew.flavor_notes }}
    </p>
  </div>
</template>
