<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900">
    <!-- Hero Section -->
    <div class="flex flex-col items-center justify-center py-20 px-4 text-center">
      <h1 class="text-5xl font-extrabold mb-6 bg-gradient-to-r from-primary-500 to-primary-700 bg-clip-text text-transparent">
        Spring Boot + Nuxt 4 CRUD
      </h1>
      <p class="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl">
        Una aplicación completa demostrando las mejores prácticas de desarrollo Full Stack.
      </p>
      <div class="flex gap-4">
        <UButton to="/login" size="xl" icon="i-heroicons-arrow-right-end-on-rectangle">Iniciar Sesión</UButton>
        <UButton to="/register" color="gray" variant="outline" size="xl" icon="i-heroicons-user-plus">Registrarse</UButton>
      </div>
    </div>

    <!-- Features Section -->
    <div class="container mx-auto px-4 py-12">
      <h2 class="text-3xl font-bold text-center mb-12 text-gray-800 dark:text-white">Funcionalidades del Backend</h2>
      
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <!-- Feature 1: Seguridad -->
        <UCard class="hover:shadow-lg transition-shadow">
          <template #header>
            <div class="flex items-center gap-3">
              <UIcon name="i-heroicons-shield-check" class="w-8 h-8 text-green-500" />
              <h3 class="text-xl font-semibold">Seguridad Avanzada</h3>
            </div>
          </template>
          <p class="text-gray-600 dark:text-gray-300">
            Implementación de <strong>Spring Security 6</strong> con autenticación Stateless mediante <strong>JWT</strong>. Contraseñas encriptadas con BCrypt.
          </p>
        </UCard>

        <!-- Feature 2: Arquitectura -->
        <UCard class="hover:shadow-lg transition-shadow">
          <template #header>
            <div class="flex items-center gap-3">
              <UIcon name="i-heroicons-server-stack" class="w-8 h-8 text-blue-500" />
              <h3 class="text-xl font-semibold">Arquitectura Robusta</h3>
            </div>
          </template>
          <p class="text-gray-600 dark:text-gray-300">
            Diseño en capas (Controller, Service, Repository) siguiendo principios SOLID. Uso de DTOs para transferencia de datos segura.
          </p>
        </UCard>

        <!-- Feature 3: Base de Datos -->
        <UCard class="hover:shadow-lg transition-shadow">
          <template #header>
            <div class="flex items-center gap-3">
              <UIcon name="i-heroicons-database" class="w-8 h-8 text-purple-500" />
              <h3 class="text-xl font-semibold">Gestión de Datos</h3>
            </div>
          </template>
          <p class="text-gray-600 dark:text-gray-300">
            Persistencia con <strong>JPA/Hibernate</strong> y migraciones de base de datos automatizadas mediante <strong>Flyway</strong>.
          </p>
        </UCard>

        <!-- Feature 4: API REST -->
        <UCard class="hover:shadow-lg transition-shadow">
          <template #header>
            <div class="flex items-center gap-3">
              <UIcon name="i-heroicons-globe-alt" class="w-8 h-8 text-indigo-500" />
              <h3 class="text-xl font-semibold">API RESTful</h3>
            </div>
          </template>
          <p class="text-gray-600 dark:text-gray-300">
            Endpoints estandarizados, manejo global de excepciones y respuestas JSON consistentes. Documentación interactiva con <strong>Swagger UI</strong>.
          </p>
        </UCard>

        <!-- Feature 5: Validaciones -->
        <UCard class="hover:shadow-lg transition-shadow">
          <template #header>
            <div class="flex items-center gap-3">
              <UIcon name="i-heroicons-check-badge" class="w-8 h-8 text-red-500" />
              <h3 class="text-xl font-semibold">Validaciones</h3>
            </div>
          </template>
          <p class="text-gray-600 dark:text-gray-300">
            Validación estricta de datos de entrada utilizando Jakarta Validation (Hibernate Validator) para garantizar la integridad.
          </p>
        </UCard>

        <!-- Feature 6: Frontend Moderno -->
        <UCard class="hover:shadow-lg transition-shadow">
          <template #header>
            <div class="flex items-center gap-3">
              <UIcon name="i-heroicons-computer-desktop" class="w-8 h-8 text-orange-500" />
              <h3 class="text-xl font-semibold">Cliente Nuxt 4</h3>
            </div>
          </template>
          <p class="text-gray-600 dark:text-gray-300">
            Interfaz reactiva construida con <strong>Nuxt 4</strong> y <strong>Nuxt UI</strong>. Consumo de API optimizado con composables personalizados.
          </p>
        </UCard>

        <!-- Feature 7: Documentación Swagger -->
        <UCard class="hover:shadow-lg transition-shadow">
          <template #header>
            <div class="flex items-center gap-3">
              <UIcon name="i-heroicons-document-text" class="w-8 h-8 text-teal-500" />
              <h3 class="text-xl font-semibold">Documentación Swagger</h3>
            </div>
          </template>
          <p class="text-gray-600 dark:text-gray-300">
            Documentación completa y explorable de la API disponible a través de <strong>Swagger UI</strong> para facilitar la integración y pruebas.
          </p>
        </UCard>
      </div>
    </div>
  </div>
</template>
