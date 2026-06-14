<script setup lang="ts">
// OAuth / magic-link callback landing page.
// @nuxtjs/supabase processes the session from the URL; once the user
// is populated we forward to the home page.
const user = useSupabaseUser()
const router = useRouter()

watchEffect(() => {
  if (user.value) router.replace('/')
})
</script>

<template>
  <main class="flex min-h-dvh items-center justify-center">
    <p class="text-stone-500">登入中…</p>
  </main>
</template>
