<template>
  <div class="flex flex-col min-h-screen bg-dark text-gray-200 antialiased overflow-x-hidden selection:bg-brand-500 selection:text-white">
    <!-- Sticky Header -->
    <AppHeader />

    <!-- Page Content Slot with transition wrapper -->
    <main class="flex-grow">
      <slot />
    </main>

    <!-- Footer -->
    <AppFooter />
  </div>
</template>

<script setup lang="ts">
// Default layout
</script>
