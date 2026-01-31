<script setup lang="ts">
definePageMeta({
  middleware: 'auth'
})

const { roles, loading: pending, fetchRoles } = useRole()

// Load data on mount
onMounted(async () => {
  await fetchRoles()
})
</script>

<template>
  <div>
    <div class="flex justify-between items-center mb-6">
      <h2 class="text-2xl font-bold text-gray-800 dark:text-white">Roles Management</h2>
      <!-- No Add Role button as roles are static Enums for now -->
    </div>

    <!-- Loading State -->
    <div v-if="pending" class="flex justify-center py-12">
      <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
    </div>

    <!-- Empty State -->
    <div v-else-if="roles.length === 0" class="text-center py-12 bg-white dark:bg-gray-800 rounded-lg shadow">
      <p class="text-gray-500 dark:text-gray-400">No roles found.</p>
    </div>

    <!-- Roles Table -->
    <div v-else class="bg-white dark:bg-gray-800 shadow overflow-hidden sm:rounded-lg">
      <table class="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
        <thead class="bg-gray-50 dark:bg-gray-700">
          <tr>
            <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Role Name</th>
            <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Description</th>
          </tr>
        </thead>
        <tbody class="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
          <tr v-for="role in roles" :key="role">
            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">{{ role }}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
              <span v-if="role === 'ROLE_ADMIN'">Administrator with full access</span>
              <span v-else-if="role === 'ROLE_USER'">Standard user access</span>
              <span v-else>System role</span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
