import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth', () => {
  const token = useCookie('token')
  const user = ref(null)
  const router = useRouter()

  const login = async (username: string, password: string) => {
    try {
      // Axios devuelve una respuesta completa, la data está en .data
      // Usamos post(url, data)
      const response = await $api.post<{ token: string }>('/api/v1/auth/login', { 
        username, 
        password 
      })
      
      const responseData = response.data
      
      // Actualizamos la cookie
      token.value = responseData.token
      
      // Pasamos el token explícitamente
      await fetchUser(responseData.token)
      
      return responseData
    } catch (err) {
      throw err
    }
  }

  const register = async (username: string, email: string, password: string) => {
    try {
      const response = await $api.post<{ token: string }>('/api/v1/auth/register', { 
        username, 
        email, 
        password 
      })
      
      const responseData = response.data
      
      token.value = responseData.token
      await fetchUser(responseData.token)
      return responseData
    } catch (err) {
      throw err
    }
  }

  const fetchUser = async (explicitToken?: string) => {
    if (!explicitToken && !token.value) return

    try {
      const headers: Record<string, string> = {}
      if (explicitToken) {
        headers.Authorization = `Bearer ${explicitToken}`
      }

      // Axios get(url, config)
      const response = await $api.get<any>('/api/v1/users/me', { headers })
      user.value = response.data
    } catch (error) {
       console.error('Error fetching user:', error)
       logout()
    }
  }

  const logout = () => {
    token.value = null
    user.value = null
    router.push('/login')
  }

  return {
    token,
    user,
    login,
    register,
    fetchUser,
    logout
  }
})
