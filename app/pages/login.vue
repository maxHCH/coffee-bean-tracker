<script setup lang="ts">
const supabase = useSupabaseClient()
const user = useSupabaseUser()
const router = useRouter()

// Already signed in? Bounce home.
watchEffect(() => {
  if (user.value) router.replace('/')
})

const mode = ref<'in' | 'up'>('in')
const email = ref('')
const password = ref('')
const loading = ref(false)
const message = ref('')
const error = ref('')

async function submitPassword() {
  loading.value = true
  error.value = ''
  message.value = ''
  try {
    if (mode.value === 'in') {
      const { error: e } = await supabase.auth.signInWithPassword({
        email: email.value,
        password: password.value,
      })
      if (e) throw e
      // Redirect handled by watchEffect once user is set.
    } else {
      const { error: e } = await supabase.auth.signUp({
        email: email.value,
        password: password.value,
      })
      if (e) throw e
      message.value = '註冊成功！請收信點擊確認連結。'
    }
  } catch (e: any) {
    error.value = e.message ?? '發生錯誤'
  } finally {
    loading.value = false
  }
}

// Google OAuth — 待 Supabase 後台設定好 Google provider 後再啟用。
// async function signInWithGoogle() {
//   error.value = ''
//   const { error: e } = await supabase.auth.signInWithOAuth({
//     provider: 'google',
//     options: { redirectTo: `${window.location.origin}/confirm` },
//   })
//   if (e) error.value = e.message
// }
</script>

<template>
  <main class="mx-auto flex min-h-dvh max-w-screen-sm flex-col justify-center px-6">
    <div class="mb-8 text-center">
      <h1 class="text-3xl font-bold">☕ Coffee Bean Tracker</h1>
      <p class="mt-2 text-stone-500">淺焙咖啡豆品飲筆記</p>
    </div>

    <form class="grid gap-3" @submit.prevent="submitPassword">
      <label class="grid gap-1">
        <span class="text-sm text-stone-500">Email</span>
        <input
          v-model="email"
          type="email"
          required
          autocomplete="email"
          class="rounded-xl border border-stone-300 px-3 py-2"
        />
      </label>
      <label class="grid gap-1">
        <span class="text-sm text-stone-500">密碼</span>
        <input
          v-model="password"
          type="password"
          required
          minlength="6"
          :autocomplete="mode === 'in' ? 'current-password' : 'new-password'"
          class="rounded-xl border border-stone-300 px-3 py-2"
        />
      </label>

      <button
        type="submit"
        :disabled="loading"
        class="mt-2 rounded-full bg-amber-700 px-4 py-3 font-medium text-white disabled:opacity-50"
      >
        {{ loading ? '處理中…' : mode === 'in' ? '登入' : '註冊' }}
      </button>
    </form>

    <!-- Google 登入 — 待 Supabase 後台設定好 Google provider 後再啟用
    <button
      type="button"
      class="mt-3 rounded-full border border-stone-300 px-4 py-3 font-medium"
      @click="signInWithGoogle"
    >
      使用 Google 登入
    </button>
    -->

    <p class="mt-4 text-center text-sm text-stone-500">
      {{ mode === 'in' ? '還沒有帳號？' : '已經有帳號？' }}
      <button
        type="button"
        class="text-amber-700 underline"
        @click="mode = mode === 'in' ? 'up' : 'in'"
      >
        {{ mode === 'in' ? '註冊' : '登入' }}
      </button>
    </p>

    <p v-if="message" class="mt-4 text-center text-sm text-green-600">{{ message }}</p>
    <p v-if="error" class="mt-4 text-center text-sm text-red-600">{{ error }}</p>
  </main>
</template>
