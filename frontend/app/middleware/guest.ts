export default defineNuxtRouteMiddleware((to, from) => {
  const authStore = useAuthStore()
  
  // Si el usuario ya tiene token (está autenticado), lo redirigimos al dashboard
  if (authStore.token) {
    return navigateTo('/dashboard')
  }
})
