<script setup lang="ts">
definePageMeta({
  middleware: 'auth'
})

const { users, loading: pending, fetchUsers, createUser, updateUser, deleteUser } = useUser()
const { roles, fetchRoles } = useRole()

const isOpen = ref(false)
const isEditing = ref(false)
const editingId = ref<number | null>(null)
const validationErrors = ref<Record<string, string>>({})
const newUser = reactive({
  username: '',
  email: '',
  role: '',
  password: ''
})

const openModal = (user?: any) => {
  validationErrors.value = {}
  if (user) {
    isEditing.value = true
    editingId.value = user.id
    newUser.username = user.username
    newUser.email = user.email
    newUser.role = user.role
    newUser.password = '' // Don't fill password
  } else {
    isEditing.value = false
    editingId.value = null
    newUser.username = ''
    newUser.email = ''
    newUser.role = roles.value.length > 0 ? roles.value[0] : 'ROLE_USER'
    newUser.password = ''
  }
  isOpen.value = true
}

const handleSaveUser = async () => {
  validationErrors.value = {}
  try {
    if (isEditing.value && editingId.value) {
      await updateUser(editingId.value, newUser)
    } else {
      await createUser(newUser)
    }
    isOpen.value = false
    // Reset form
    newUser.username = ''
    newUser.email = ''
    newUser.role = ''
    newUser.password = ''
    editingId.value = null
    isEditing.value = false
  } catch (error: any) {
    console.error('Error saving user:', error)
    if (error.response && error.response.status === 400 && error.response.data && error.response.data.errors) {
        validationErrors.value = error.response.data.errors
    } else if (error.response && error.response.data && error.response.data.message) {
        // Handle generic message as global error or map to field if possible
        alert(error.response.data.message)
    }
  }
}

const handleDeleteUser = async (id: number) => {
  if (!confirm('Are you sure you want to delete this user?')) return
  try {
    await deleteUser(id)
  } catch (error) {
    console.error('Error deleting user:', error)
  }
}

// Load data on mount
onMounted(async () => {
  await fetchRoles()
  await fetchUsers()
})
</script>

<template>
  <div>
    <div class="flex justify-between items-center mb-6">
      <h2 class="text-2xl font-bold text-gray-800 dark:text-white">Users Management</h2>
      <button 
        @click="openModal()"
        class="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
      >
        Add User
      </button>
    </div>

    <!-- Loading State -->
    <div v-if="pending" class="flex justify-center py-12">
      <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
    </div>

    <!-- Empty State -->
    <div v-else-if="users.length === 0" class="text-center py-12 bg-white dark:bg-gray-800 rounded-lg shadow">
      <p class="text-gray-500 dark:text-gray-400">No users found. Add your first user!</p>
    </div>

    <!-- Users Table -->
    <div v-else class="bg-white dark:bg-gray-800 shadow overflow-hidden sm:rounded-lg">
      <table class="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
        <thead class="bg-gray-50 dark:bg-gray-700">
          <tr>
            <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Username</th>
            <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Email</th>
            <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Role</th>
            <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Created At</th>
            <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Actions</th>
          </tr>
        </thead>
        <tbody class="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
          <tr v-for="user in users" :key="user.id">
            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">{{ user.username }}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{{ user.email }}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
              <span class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full" 
                :class="user.role === 'ROLE_ADMIN' ? 'bg-purple-100 text-purple-800' : 'bg-green-100 text-green-800'">
                {{ user.role }}
              </span>
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{{ new Date(user.createdAt).toLocaleDateString() }}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
              <div class="flex gap-2">
                <button @click="openModal(user)" class="text-blue-600 hover:text-blue-800 dark:text-blue-400">Edit</button>
                <button @click="handleDeleteUser(user.id)" class="text-red-600 hover:text-red-800 dark:text-red-400">Delete</button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Modal (Teleported to body) -->
    <Teleport to="body">
      <div v-if="isOpen" class="fixed inset-0 z-[9999] overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
        <!-- Overlay -->
        <div class="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
          <div 
            class="fixed inset-0 bg-black/50 transition-opacity" 
            aria-hidden="true"
            @click="isOpen = false"
          ></div>

          <span class="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

          <div class="relative z-50 inline-block align-bottom bg-white dark:bg-gray-800 rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
            <div class="bg-white dark:bg-gray-800 px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
              <div class="sm:flex sm:items-start">
                <div class="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left w-full">
                  <h3 class="text-lg leading-6 font-medium text-gray-900 dark:text-white" id="modal-title">
                    {{ isEditing ? 'Edit User' : 'Add New User' }}
                  </h3>
                  <div class="mt-4 space-y-4">
                    <div>
                      <label for="username" class="block text-sm font-medium text-gray-700 dark:text-gray-300">Username</label>
                      <input 
                        type="text" 
                        id="username" 
                        v-model="newUser.username"
                        class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white sm:text-sm p-2 border"
                      >
                    </div>
                    
                    <div>
                      <label for="email" class="block text-sm font-medium text-gray-700 dark:text-gray-300">Email</label>
                      <input 
                        type="email" 
                        id="email" 
                        v-model="newUser.email"
                        class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white sm:text-sm p-2 border"
                      >
                    </div>

                    <div>
                      <label for="role" class="block text-sm font-medium text-gray-700 dark:text-gray-300">Role</label>
                      <select 
                        id="role" 
                        v-model="newUser.role"
                        class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white sm:text-sm p-2 border"
                      >
                        <option v-for="role in roles" :key="role" :value="role">{{ role }}</option>
                      </select>
                    </div>

                    <div>
                      <label for="password" class="block text-sm font-medium text-gray-700 dark:text-gray-300">Password {{ isEditing ? '(Leave blank to keep current)' : '' }}</label>
                      <input 
                        type="password" 
                        id="password" 
                        v-model="newUser.password"
                        class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white sm:text-sm p-2 border"
                      >
                    </div>

                  </div>
                </div>
              </div>
            </div>
            <div class="bg-gray-50 dark:bg-gray-700 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
              <button 
                type="button" 
                @click="handleSaveUser"
                class="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-blue-600 text-base font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:ml-3 sm:w-auto sm:text-sm"
              >
                {{ isEditing ? 'Update' : 'Save' }}
              </button>
              <button 
                type="button" 
                @click="isOpen = false"
                class="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm dark:bg-gray-800 dark:text-gray-300 dark:border-gray-600 dark:hover:bg-gray-700"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>
