<template>
  <div class="space-y-4">
    <div 
      v-for="(item, index) in items" 
      :key="index"
      class="rounded-xl border border-white/[0.04] bg-white/[0.01] hover:bg-white/[0.02] overflow-hidden transition-all duration-300"
      :class="{ 'border-brand-500/20 bg-brand-500/[0.01]': activeIndex === index }"
    >
      <!-- Accordion Header Button -->
      <button
        @click="toggle(index)"
        class="w-full flex items-center justify-between text-left p-5 text-white hover:text-brand-400 transition-colors focus:outline-none focus:bg-white/[0.03]"
        :aria-expanded="activeIndex === index"
      >
        <span class="text-base sm:text-lg font-semibold font-tech pr-6">{{ item.question }}</span>
        <ChevronDownIcon 
          class="w-5 h-5 text-gray-400 shrink-0 transition-transform duration-300"
          :class="{ 'rotate-180 text-brand-400': activeIndex === index }"
        />
      </button>

      <!-- Accordion Content (Collapsible) -->
      <div
        v-show="activeIndex === index"
        class="transition-all duration-300 border-t border-white/[0.03]"
      >
        <div class="p-5 text-gray-400 text-sm sm:text-base leading-relaxed bg-dark-lighter/30">
          {{ item.answer }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { ChevronDownIcon } from '@heroicons/vue/24/outline'

export interface AccordionItem {
  question: string
  answer: string
}

defineProps<{
  items: AccordionItem[]
}>()

const activeIndex = ref<number | null>(null)

const toggle = (index: number) => {
  if (activeIndex.value === index) {
    activeIndex.value = null
  } else {
    activeIndex.value = index
  }
}
</script>
