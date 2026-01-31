<script setup lang="ts">
const { user, logout } = useAuth()
</script>

<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900">
    <nav class="bg-white dark:bg-gray-800 shadow p-4">
      <div class="container mx-auto flex justify-between items-center">
        <div class="flex items-center gap-8">
          <NuxtLink to="/" class="text-xl font-bold text-gray-800 dark:text-white">CrudDemo</NuxtLink>
          <div class="flex gap-4">
             <NuxtLink to="/dashboard" class="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400">Dashboard</NuxtLink>
             <NuxtLink to="/products" class="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400">Products</NuxtLink>
             <NuxtLink to="/users" class="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400">Users</NuxtLink>
             <NuxtLink to="/roles" class="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400">Roles</NuxtLink>
          </div>
        </div>
        <div class="flex items-center gap-4">
          <template v-if="user">
            <span class="text-sm text-gray-600 dark:text-gray-300">Welcome, {{ user.username }}</span>
            <button 
              @click="logout"
              class="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 dark:bg-gray-700 dark:text-white dark:border-gray-600 dark:hover:bg-gray-600"
            >
              Logout
            </button>
          </template>
          <template v-else>
            <NuxtLink to="/login" class="px-4 py-2 text-sm font-medium text-gray-700 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400">
              Login
            </NuxtLink>
            <NuxtLink to="/register" class="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
              Register
            </NuxtLink>
          </template>
        </div>
      </div>
    </nav>

    <main class="container mx-auto p-4 py-8">
      <slot />
    </main>
  </div>
</template>
