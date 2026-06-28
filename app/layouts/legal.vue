<template>
  <div class="flex flex-col min-h-screen bg-dark text-gray-200 antialiased selection:bg-brand-500 selection:text-white">
    <!-- Sticky Header -->
    <AppHeader />

    <!-- Legal Header Hero Banner -->
    <div class="relative py-16 bg-dark-lighter border-b border-white/[0.03] overflow-hidden">
      <div class="absolute inset-0 bg-gradient-to-b from-brand-500/5 to-transparent pointer-events-none"></div>
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <div class="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-xs font-semibold uppercase tracking-wider mb-4">
          <span>Sección Legal</span>
        </div>
        <slot name="header"></slot>
      </div>
    </div>

    <!-- Legal Content Column -->
    <main class="flex-grow max-w-4xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-16">
      <div class="prose prose-invert max-w-none prose-green prose-headings:font-tech prose-p:text-gray-400 prose-p:leading-relaxed prose-a:text-brand-400 hover:prose-a:text-brand-300">
        <slot />
      </div>
    </main>

    <!-- Footer -->
    <AppFooter />
  </div>
</template>

<script setup lang="ts">
// Legal pages layout
</script>
