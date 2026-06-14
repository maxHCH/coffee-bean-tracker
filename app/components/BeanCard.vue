<script setup lang="ts">
import type { Bean } from '~/types'

defineProps<{ bean: Bean }>()
</script>

<template>
  <NuxtLink
    :to="`/beans/${bean.id}`"
    class="flex gap-3 rounded-2xl border border-stone-200 bg-white p-3 shadow-sm dark:border-stone-800 dark:bg-stone-900"
  >
    <img
      v-if="bean.image_url"
      :src="bean.image_url"
      :alt="bean.name"
      class="h-16 w-16 shrink-0 rounded-xl object-cover"
    />
    <div
      v-else
      class="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-2xl dark:bg-amber-900/30"
    >
      ☕
    </div>

    <div class="min-w-0 flex-1">
      <p class="truncate font-semibold">{{ bean.name }}</p>
      <p class="truncate text-sm text-stone-500">{{ bean.brand }}</p>
      <p v-if="bean.origin" class="truncate text-xs text-stone-400">{{ bean.origin }}</p>
      <div v-if="bean.flavor_tags?.length" class="mt-1 flex flex-wrap gap-1">
        <span
          v-for="tag in bean.flavor_tags.slice(0, 3)"
          :key="tag"
          class="rounded-full bg-stone-100 px-2 py-0.5 text-xs text-stone-600 dark:bg-stone-800 dark:text-stone-300"
        >
          {{ tag }}
        </span>
      </div>
    </div>
  </NuxtLink>
</template>
