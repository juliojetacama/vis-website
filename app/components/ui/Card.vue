<template>
  <div 
    class="relative rounded-2xl bg-dark-lighter border border-white/[0.03] p-6 lg:p-8 overflow-hidden transition-all duration-300 card-glow hover:border-brand-500/30 hover:scale-[1.01] group"
    :class="[customClass]"
  >
    <!-- Subtle gradient background glow that expands on hover -->
    <div class="absolute -right-12 -top-12 w-32 h-32 bg-brand-500/5 rounded-full blur-[40px] pointer-events-none group-hover:bg-brand-500/10 group-hover:scale-120 transition-all duration-500"></div>
    
    <!-- Top indicator border on hover -->
    <div class="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-brand-500/0 to-transparent group-hover:via-brand-500/50 transition-all duration-500"></div>

    <slot />
  </div>
</template>

<script setup lang="ts">
withDefaults(defineProps<{
  customClass?: string
}>(), {
  customClass: ''
})
</script>
