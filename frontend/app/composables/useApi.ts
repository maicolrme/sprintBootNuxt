import type { AxiosInstance } from 'axios'

// Este composable ahora simplemente devuelve la instancia de axios inyectada
// para mantener consistencia y facilidad de uso.
// Ya no usamos $fetch.

export const useApi = () => {
  const { $axios } = useNuxtApp()
  return $axios as AxiosInstance
}

// Exportamos $api como una función que accede a la instancia global
// Esto permite usar $api.get, $api.post, etc. o llamarlo directamente si configuramos axios así,
// pero Axios por defecto es un objeto con métodos.
// Para compatibilidad con el código existente que podría esperar una función,
// podemos exportar la instancia, pero ojo: $api('/url') en axios funciona (alias de request).

export const $api = new Proxy({}, {
  get: (_target, prop) => {
    const { $axios } = useNuxtApp()
    // Si acceden a $api.get, $api.post, etc.
    if (prop in $axios) {
      // @ts-ignore
      return $axios[prop]
    }
    return undefined
  },
  apply: (_target, _thisArg, args) => {
    const { $axios } = useNuxtApp()
    // @ts-ignore
    return $axios(...args)
  }
}) as AxiosInstance
