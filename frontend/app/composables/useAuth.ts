import { storeToRefs } from 'pinia'

export const useAuth = () => {
  const authStore = useAuthStore()
  const { token, user } = storeToRefs(authStore)
  
  return {
    token,
    user,
    login: authStore.login,
    register: authStore.register,
    fetchUser: authStore.fetchUser,
    logout: authStore.logout
  }
}
