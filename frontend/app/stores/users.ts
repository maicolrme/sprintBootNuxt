import { defineStore } from 'pinia'

export interface User {
  id: number
  username: string
  email: string
  role: string
  createdAt: string
}

export interface CreateUserRequest {
  username: string
  email: string
  role: string
  password?: string
}

export interface UpdateUserRequest {
  username: string
  email: string
  role: string
  password?: string
}

export const useUserStore = defineStore('users', () => {
  const users = ref<User[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  const fetchUsers = async () => {
    loading.value = true
    error.value = null
    try {
      const response = await $api.get<User[]>('/api/v1/users')
      users.value = response.data
    } catch (err: any) {
      console.error('Error fetching users:', err)
      error.value = err.message || 'Failed to fetch users'
    } finally {
      loading.value = false
    }
  }

  const createUser = async (user: CreateUserRequest) => {
    loading.value = true
    error.value = null
    try {
      await $api.post('/api/v1/users', user)
      await fetchUsers()
    } catch (err: any) {
      console.error('Error creating user:', err)
      error.value = err.message || 'Failed to create user'
      throw err
    } finally {
      loading.value = false
    }
  }

  const updateUser = async (id: number, user: UpdateUserRequest) => {
    loading.value = true
    error.value = null
    try {
      await $api.put(`/api/v1/users/${id}`, user)
      await fetchUsers()
    } catch (err: any) {
      console.error('Error updating user:', err)
      error.value = err.message || 'Failed to update user'
      throw err
    } finally {
      loading.value = false
    }
  }

  const deleteUser = async (id: number) => {
    loading.value = true
    error.value = null
    try {
      await $api.delete(`/api/v1/users/${id}`)
      await fetchUsers()
    } catch (err: any) {
      console.error('Error deleting user:', err)
      error.value = err.message || 'Failed to delete user'
      throw err
    } finally {
      loading.value = false
    }
  }

  return {
    users,
    loading,
    error,
    fetchUsers,
    createUser,
    updateUser,
    deleteUser
  }
})
