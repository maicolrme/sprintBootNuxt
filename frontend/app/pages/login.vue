<script setup lang="ts">
definePageMeta({
  middleware: 'guest'
})
const { login } = useAuth()
const router = useRouter()
const toast = useToast()

const state = reactive({
  username: '',
  password: ''
})

const loading = ref(false)

async function onSubmit() {
  loading.value = true
  try {
    await login(state.username, state.password)
    toast.add({ title: 'Login successful', color: 'green' })
    router.push('/dashboard')
  } catch (err: any) {
    toast.add({ title: 'Login failed', description: err.message || 'Invalid credentials', color: 'red' })
  } finally {
    loading.value = false
  }
}

function fillCreds(u: string, p: string) {
  state.username = u
  state.password = p
  toast.add({ title: 'Credentials filled', color: 'gray', timeout: 1000 })
}
</script>

<template>
  <div class="flex items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900 py-12">
    <div class="w-full max-w-sm space-y-4">
      <UCard>
        <template #header>
          <h1 class="text-xl font-bold">Login</h1>
        </template>

        <UForm :state="state" class="space-y-4" @submit="onSubmit">
          <UFormGroup label="Username" name="username">
            <UInput v-model="state.username" />
          </UFormGroup>
          
          <UFormGroup label="Password" name="password">
            <UInput v-model="state.password" type="password" />
          </UFormGroup>

          <UButton type="submit" block :loading="loading">
            Login
          </UButton>
        </UForm>

        <template #footer>
          <p class="text-sm text-center">
            Don't have an account?
            <NuxtLink to="/register" class="text-primary-500 hover:underline">Register</NuxtLink>
          </p>
        </template>
      </UCard>

      <!-- Demo Users Section -->
      <UCard :ui="{ body: { padding: 'p-4 sm:p-4' } }">
        <h3 class="text-sm font-semibold mb-3 text-gray-700 dark:text-gray-300 flex items-center gap-2">
          <UIcon name="i-heroicons-users" />
          Demo Accounts
        </h3>
        
        <div class="space-y-2">
          <button 
            type="button"
            class="w-full flex items-center justify-between p-2 rounded-md border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors text-left group"
            @click="fillCreds('demo_user', 'password123')"
          >
            <div class="flex flex-col">
              <span class="text-sm font-medium text-gray-900 dark:text-white">User Role</span>
              <span class="text-xs text-gray-500 font-mono">demo_user / password123</span>
            </div>
            <UIcon name="i-heroicons-arrow-right-circle" class="w-5 h-5 text-gray-400 group-hover:text-primary-500 transition-colors" />
          </button>

          <button 
            type="button"
            class="w-full flex items-center justify-between p-2 rounded-md border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors text-left group"
            @click="fillCreds('demo_admin', 'password123')"
          >
            <div class="flex flex-col">
              <span class="text-sm font-medium text-gray-900 dark:text-white">Admin Role</span>
              <span class="text-xs text-gray-500 font-mono">demo_admin / password123</span>
            </div>
            <UIcon name="i-heroicons-arrow-right-circle" class="w-5 h-5 text-gray-400 group-hover:text-primary-500 transition-colors" />
          </button>
        </div>
        
        <p class="mt-3 text-xs text-center text-gray-400">
          Click any account to auto-fill credentials
        </p>
      </UCard>
    </div>
  </div>
</template>
