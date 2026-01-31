<script setup lang="ts">
definePageMeta({
  middleware: 'auth'
})
</script>

<template>
  <div>
    <h2 class="text-2xl font-bold text-gray-800 dark:text-white mb-6">Welcome to Dashboard</h2>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <NuxtLink to="/products" class="block p-6 bg-white dark:bg-gray-800 rounded-lg shadow hover:shadow-md transition-shadow">
        <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">Products</h3>
        <p class="text-gray-600 dark:text-gray-400">Manage your product catalog.</p>
      </NuxtLink>
      
      <NuxtLink to="/users" class="block p-6 bg-white dark:bg-gray-800 rounded-lg shadow hover:shadow-md transition-shadow">
        <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">Users</h3>
        <p class="text-gray-600 dark:text-gray-400">Manage system users.</p>
      </NuxtLink>
      
      <NuxtLink to="/roles" class="block p-6 bg-white dark:bg-gray-800 rounded-lg shadow hover:shadow-md transition-shadow">
        <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">Roles</h3>
        <p class="text-gray-600 dark:text-gray-400">Manage user roles and permissions.</p>
      </NuxtLink>
    </div>
  </div>
</template>
