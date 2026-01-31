<script setup lang="ts">
definePageMeta({
  middleware: 'guest'
})
const { register } = useAuth()
const router = useRouter()
const toast = useToast()

const state = reactive({
  username: '',
  email: '',
  password: ''
})

const loading = ref(false)

async function onSubmit() {
  loading.value = true
  try {
    await register(state.username, state.email, state.password)
    toast.add({ title: 'Registration successful', color: 'green' })
    router.push('/dashboard')
  } catch (err: any) {
    toast.add({ title: 'Registration failed', description: err.message, color: 'red' })
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="flex items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900">
    <UCard class="w-full max-w-sm">
      <template #header>
        <h1 class="text-xl font-bold">Register</h1>
      </template>

      <UForm :state="state" class="space-y-4" @submit="onSubmit">
        <UFormGroup label="Username" name="username">
          <UInput v-model="state.username" />
        </UFormGroup>
        
        <UFormGroup label="Email" name="email">
          <UInput v-model="state.email" type="email" />
        </UFormGroup>

        <UFormGroup label="Password" name="password">
          <UInput v-model="state.password" type="password" />
        </UFormGroup>

        <UButton type="submit" block :loading="loading">
          Register
        </UButton>
      </UForm>

      <template #footer>
        <p class="text-sm text-center">
          Already have an account?
          <NuxtLink to="/login" class="text-primary-500 hover:underline">Login</NuxtLink>
        </p>
      </template>
    </UCard>
  </div>
</template>
