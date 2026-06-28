<template>
  <div 
    class="max-w-3xl mb-12 lg:mb-16"
    :class="[
      align === 'center' ? 'mx-auto text-center' : 'text-left'
    ]"
  >
    <!-- Tag / Subtitle Badge -->
    <span 
      v-if="tag" 
      class="inline-flex items-center px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-xs font-semibold uppercase tracking-wider mb-4 animate-pulse"
    >
      {{ tag }}
    </span>
    
    <!-- Title -->
    <h2 
      v-if="title" 
      class="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-tech mb-4"
    >
      <slot name="title">{{ title }}</slot>
    </h2>

    <!-- Description -->
    <p 
      v-if="description" 
      class="text-gray-400 text-base sm:text-lg leading-relaxed"
    >
      {{ description }}
    </p>
  </div>
</template>

<script setup lang="ts">
withDefaults(defineProps<{
  tag?: string
  title?: string
  description?: string
  align?: 'left' | 'center'
}>(), {
  align: 'center'
})
</script>
