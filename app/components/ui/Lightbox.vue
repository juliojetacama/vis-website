<template>
  <teleport to="body">
    <transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="opacity-0 scale-95"
      enter-to-class="opacity-100 scale-100"
      leave-active-class="transition duration-200 ease-in"
      leave-from-class="opacity-100 scale-100"
      leave-to-class="opacity-0 scale-95"
    >
      <div 
        v-if="isOpen" 
        class="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black/95 backdrop-blur-md p-4 sm:p-6 select-none"
        @keydown.esc="close"
        @keydown.left="prev"
        @keydown.right="next"
        tabindex="0"
        ref="lightboxRef"
      >
        <!-- Top Toolbar -->
        <div class="absolute top-4 inset-x-0 px-6 flex items-center justify-between z-10">
          <div class="text-gray-400 text-xs sm:text-sm font-medium font-tech">
            {{ currentIndex + 1 }} / {{ images.length }}
          </div>
          <!-- Close button -->
          <button 
            @click="close" 
            class="p-2.5 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:bg-white/15 focus:outline-none transition-all duration-200"
            aria-label="Cerrar visor"
          >
            <XMarkIcon class="w-6 h-6" />
          </button>
        </div>

        <!-- Left Navigation Arrow -->
        <button 
          v-if="images.length > 1"
          @click="prev" 
          class="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:bg-white/15 focus:outline-none transition-all duration-200 z-10"
          aria-label="Imagen anterior"
        >
          <ChevronLeftIcon class="w-6 h-6" />
        </button>

        <!-- Main Image Container -->
        <div class="relative max-w-5xl max-h-[75vh] w-full flex items-center justify-center p-2">
          <transition 
            name="fade-slide" 
            mode="out-in"
          >
            <img 
              :key="currentIndex" 
              :src="currentImage.url" 
              :alt="currentImage.caption" 
              class="max-w-full max-h-[75vh] rounded-xl object-contain shadow-2xl border border-white/[0.05]"
            />
          </transition>
        </div>

        <!-- Info and Caption Footer -->
        <div class="mt-6 text-center max-w-2xl px-4">
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-xs font-semibold mb-2 uppercase tracking-wide">
            {{ currentImage.category }}
          </span>
          <h3 class="text-white text-base sm:text-lg font-medium leading-relaxed">
            {{ currentImage.caption }}
          </h3>
        </div>

        <!-- Right Navigation Arrow -->
        <button 
          v-if="images.length > 1"
          @click="next" 
          class="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:bg-white/15 focus:outline-none transition-all duration-200 z-10"
          aria-label="Imagen siguiente"
        >
          <ChevronRightIcon class="w-6 h-6" />
        </button>
      </div>
    </transition>
  </teleport>
</template>

<script setup lang="ts">
import { computed, watch, ref, onMounted, onUnmounted } from 'vue'
import { XMarkIcon, ChevronLeftIcon, ChevronRightIcon } from '@heroicons/vue/24/outline'

export interface LightboxImage {
  url: string
  caption: string
  category: string
}

const props = defineProps<{
  images: LightboxImage[]
  currentIndex: number
  isOpen: boolean
}>()

const emit = defineEmits<{
  (e: 'close'): void
  (e: 'update:currentIndex', val: number): void
}>()

const lightboxRef = ref<HTMLElement | null>(null)

const currentImage = computed(() => props.images[props.currentIndex] || { url: '', caption: '', category: '' })

const close = () => emit('close')

const prev = () => {
  const newIndex = (props.currentIndex - 1 + props.images.length) % props.images.length
  emit('update:currentIndex', newIndex)
}

const next = () => {
  const newIndex = (props.currentIndex + 1) % props.images.length
  emit('update:currentIndex', newIndex)
}

// Focus control for keyboard navigation
watch(() => props.isOpen, (newVal) => {
  if (newVal) {
    document.body.style.overflow = 'hidden'
    setTimeout(() => {
      lightboxRef.value?.focus()
    }, 50)
  } else {
    document.body.style.overflow = ''
  }
})

// Lifecycle hook to reset style if component is unmounted
onUnmounted(() => {
  document.body.style.overflow = ''
})
</script>

<style scoped>
.fade-slide-enter-active,
.fade-slide-leave-active {
  transition: all 0.25s ease;
}
.fade-slide-enter-from {
  opacity: 0;
  transform: scale(0.97);
}
.fade-slide-leave-to {
  opacity: 0;
  transform: scale(1.03);
}
</style>
