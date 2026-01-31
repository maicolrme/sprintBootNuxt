import axios from 'axios'

export default defineNuxtPlugin((nuxtApp) => {
  const config = useRuntimeConfig()
  
  const axiosInstance = axios.create({
    baseURL: config.public.apiBaseUrl,
    headers: {
      'Content-Type': 'application/json'
    }
  })

  // Request Interceptor: Añadir token
  axiosInstance.interceptors.request.use((config) => {
    // Usamos useCookie para obtener el token. 
    // Nota: useCookie solo funciona en setup/plugins.
    const token = useCookie('token')
    
    if (token.value) {
      config.headers.Authorization = `Bearer ${token.value}`
    }
    return config
  }, (error) => {
    return Promise.reject(error)
  })

  // Response Interceptor: Manejo de errores global
  axiosInstance.interceptors.response.use((response) => {
    return response
  }, (error) => {
    // Aquí podrías manejar el 401 para logout automático si quisieras
    // if (error.response?.status === 401) { ... }
    return Promise.reject(error)
  })

  return {
    provide: {
      axios: axiosInstance
    }
  }
})
