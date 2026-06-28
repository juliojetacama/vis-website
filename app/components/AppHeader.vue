<template>
  <header class="sticky top-0 z-50 w-full transition-all duration-300 border-b border-white/[0.03] glass" :class="{ 'py-3 shadow-lg': isScrolled, 'py-5': !isScrolled }">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between">
        <!-- Logo -->
        <NuxtLink to="/" class="flex items-center space-x-3 group">
          <div class="relative w-10 h-10 flex items-center justify-center rounded-lg bg-dark border border-white/5 overflow-hidden group-hover:scale-105 transition-all duration-300">
            <!-- New official logo in image format -->
            <img src="/logo.png" alt="VIS Tecnología Logo" class="w-full h-full object-cover" />
          </div>
          <div class="flex flex-col">
            <span class="text-white font-bold text-lg tracking-tight font-tech leading-none">VIS</span>
            <span class="text-gray-400 text-[10px] tracking-wider uppercase font-semibold leading-none mt-1">Tecnología & Desarrollo</span>
          </div>
        </NuxtLink>

        <!-- Desktop Navigation -->
        <nav class="hidden lg:flex items-center space-x-1">
          <NuxtLink 
            v-for="item in navLinks" 
            :key="item.path" 
            :to="item.path" 
            class="px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-200"
            :class="isActiveRoute(item.path) ? 'text-brand-400 bg-white/[0.03]' : 'text-gray-300 hover:text-white hover:bg-white/[0.02]'"
          >
            {{ item.name }}
          </NuxtLink>
        </nav>

        <!-- Desktop Action Button -->
        <div class="hidden lg:flex items-center space-x-4">
          <NuxtLink 
            to="/contacto" 
            class="relative inline-flex items-center justify-center p-0.5 mb-2 me-2 overflow-hidden text-xs font-semibold rounded-lg group bg-gradient-to-br from-brand-400 to-brand-600 group-hover:from-brand-400 group-hover:to-brand-600 text-white focus:ring-2 focus:outline-none focus:ring-brand-800 transition-all duration-300 mt-2"
          >
            <span class="relative px-4 py-2 transition-all ease-in duration-75 bg-dark rounded-md group-hover:bg-opacity-0">
              Solicitar Demo
            </span>
          </NuxtLink>
        </div>

        <!-- Mobile Menu Button -->
        <div class="flex lg:hidden">
          <button 
            @click="isMobileMenuOpen = !isMobileMenuOpen" 
            class="inline-flex items-center justify-center p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/[0.05] focus:outline-none transition-colors duration-200"
            aria-label="Menú principal"
          >
            <Bars3Icon v-if="!isMobileMenuOpen" class="h-6 w-6" />
            <XMarkIcon v-else class="h-6 w-6" />
          </button>
        </div>
      </div>
    </div>

    <!-- Mobile Navigation Drawer -->
    <transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 translate-y-1"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 translate-y-1"
    >
      <div v-show="isMobileMenuOpen" class="lg:hidden border-t border-white/[0.05] bg-dark-lighter/95 backdrop-blur-lg px-4 py-4 space-y-2">
        <NuxtLink 
          v-for="item in navLinks" 
          :key="item.path" 
          :to="item.path" 
          @click="isMobileMenuOpen = false"
          class="block px-4 py-3 rounded-lg text-base font-medium transition-all"
          :class="isActiveRoute(item.path) ? 'text-brand-400 bg-brand-500/10 border-l-2 border-brand-500' : 'text-gray-300 hover:text-white hover:bg-white/[0.02]'"
        >
          {{ item.name }}
        </NuxtLink>
        
        <div class="pt-4 pb-2 px-4">
          <NuxtLink 
            to="/contacto" 
            @click="isMobileMenuOpen = false"
            class="w-full flex items-center justify-center py-3 px-4 rounded-lg bg-brand-500 text-white font-semibold text-sm hover:bg-brand-600 transition-all duration-200 shadow-md shadow-brand-500/15"
          >
            Solicitar Demo
          </NuxtLink>
        </div>
      </div>
    </transition>
  </header>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useRoute } from '#imports'
import { Bars3Icon, XMarkIcon } from '@heroicons/vue/24/outline'

const route = useRoute()
const isScrolled = ref(false)
const isMobileMenuOpen = ref(false)

const navLinks = [
  { name: 'Inicio', path: '/' },
  { name: 'Nosotros', path: '/nosotros' },
  { name: 'Soluciones', path: '/soluciones' },
  { name: 'Charik IA', path: '/charik' },
  { name: 'Blog', path: '/blog' },
  { name: 'Soporte', path: '/soporte' },
  { name: 'Contacto', path: '/contacto' }
]

const isActiveRoute = (path: string) => {
  if (path === '/') {
    return route.path === '/'
  }
  return route.path.startsWith(path)
}

const handleScroll = () => {
  isScrolled.value = window.scrollY > 20
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
  handleScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>
