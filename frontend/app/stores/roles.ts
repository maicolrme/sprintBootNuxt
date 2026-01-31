import { defineStore } from 'pinia'

export const useRoleStore = defineStore('roles', () => {
  const roles = ref<string[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  const fetchRoles = async () => {
    loading.value = true
    error.value = null
    try {
      const response = await $api.get<string[]>('/api/v1/roles')
      roles.value = response.data
    } catch (err: any) {
      console.error('Error fetching roles:', err)
      error.value = err.message || 'Failed to fetch roles'
    } finally {
      loading.value = false
    }
  }

  return {
    roles,
    loading,
    error,
    fetchRoles
  }
})
