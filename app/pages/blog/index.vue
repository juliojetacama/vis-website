<template>
  <div>
    <!-- Hero Banner -->
    <section class="relative py-20 bg-dark-lighter/40 overflow-hidden border-b border-white/[0.03]">
      <div class="absolute inset-0 bg-gradient-to-b from-brand-500/5 to-transparent pointer-events-none"></div>
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
        <div class="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-xs font-semibold uppercase tracking-wider mb-2">
          <span>Blog & Recursos</span>
        </div>
        <h1 class="text-4xl sm:text-5xl font-extrabold text-white tracking-tight font-tech">
          Artículos Técnicos del Sector Florícola
        </h1>
        <p class="text-gray-400 text-base sm:text-lg max-w-3xl mx-auto leading-relaxed">
          Explora análisis de mercado, guías de trazabilidad y cómo la inteligencia artificial transforma la exportación de flores.
        </p>
      </div>
    </section>

    <!-- Blog grid listing -->
    <section class="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      <!-- Search & Filters -->
      <div class="flex flex-col sm:flex-row items-center justify-between gap-6 mb-16 pb-8 border-b border-white/[0.03]">
        <!-- Categories tabs -->
        <div class="flex flex-wrap gap-2 order-2 sm:order-1">
          <button 
            v-for="cat in categories" 
            :key="cat"
            @click="selectedCategory = cat"
            class="px-4 py-1.5 rounded-full text-xs font-semibold border transition-all duration-300 focus:outline-none"
            :class="[
              selectedCategory === cat 
                ? 'bg-brand-500 text-white border-brand-500' 
                : 'bg-white/[0.01] text-gray-400 border-white/[0.04] hover:text-white hover:border-white/[0.08]'
            ]"
          >
            {{ cat }}
          </button>
        </div>

        <!-- Search Input -->
        <div class="relative w-full sm:max-w-xs order-1 sm:order-2">
          <input 
            type="text" 
            v-model="searchQuery" 
            placeholder="Buscar artículos..."
            class="w-full bg-dark-lighter/50 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-colors"
          />
          <MagnifyingGlassIcon class="w-4 h-4 text-gray-500 absolute left-3.5 top-3.5" />
        </div>
      </div>

      <!-- Articles Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <article 
          v-for="post in filteredPosts" 
          :key="post.slug"
          class="flex flex-col justify-between rounded-2xl border border-white/[0.03] bg-dark-lighter/30 overflow-hidden hover:border-brand-500/20 hover:scale-[1.01] transition-all duration-300 group"
        >
          <!-- Thumbnail -->
          <NuxtLink :to="`/blog/${post.slug}`" class="block aspect-[16/9] w-full overflow-hidden bg-dark relative border-b border-white/[0.03]">
            <div class="absolute inset-0 bg-gradient-to-t from-dark/40 to-transparent z-10"></div>
            <img 
              :src="post.image" 
              :alt="post.title" 
              class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-103"
              loading="lazy"
            />
          </NuxtLink>

          <!-- Body -->
          <div class="p-6 flex-grow flex flex-col justify-between space-y-4">
            <div class="space-y-2">
              <div class="flex items-center justify-between text-[10px] text-gray-500 uppercase tracking-wider font-semibold">
                <span class="text-brand-400">{{ post.category }}</span>
                <span>{{ post.date }}</span>
              </div>
              <h2 class="text-white font-bold text-lg font-tech group-hover:text-brand-400 transition-colors leading-snug">
                <NuxtLink :to="`/blog/${post.slug}`">
                  {{ post.title }}
                </NuxtLink>
              </h2>
              <p class="text-gray-400 text-xs sm:text-sm leading-relaxed line-clamp-3">
                {{ post.excerpt }}
              </p>
            </div>

            <!-- Footer Details -->
            <div class="pt-4 border-t border-white/[0.04] flex items-center justify-between">
              <!-- Author -->
              <div class="flex items-center space-x-2">
                <img :src="post.author.avatar" :alt="post.author.name" class="w-8 h-8 rounded-full object-cover border border-white/10" />
                <div class="flex flex-col">
                  <span class="text-white font-medium text-[11px] leading-tight">{{ post.author.name }}</span>
                  <span class="text-[9px] text-gray-500 leading-none mt-0.5">{{ post.author.role }}</span>
                </div>
              </div>
              
              <span class="text-[10px] text-gray-500 font-medium font-tech shrink-0">{{ post.readTime }}</span>
            </div>
          </div>
        </article>
      </div>

      <!-- Empty state -->
      <div v-if="filteredPosts.length === 0" class="text-center py-16 text-gray-500 text-sm">
        No se encontraron artículos que coincidan con tu búsqueda.
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { BLOG_POSTS } from '~/utils/constants'
import { MagnifyingGlassIcon } from '@heroicons/vue/24/outline'

// SEO Optimization
useSeoMeta({
  title: 'Blog Florícola | VIS Tecnología & Desarrollo',
  description: 'Aprende sobre proyecciones agrícolas con IA, trazabilidad de exportación para certificaciones y optimizaciones de costos en postcosechas en Ecuador.',
  ogTitle: 'Recursos y Blog Técnico - VIS',
  ogDescription: 'Artículos especializados de tecnología aplicados a la floricultura de exportación.',
  ogImage: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=1200&h=630'
})

const categories = ['Todas', 'Tecnología y Agro', 'Certificaciones', 'Finanzas y Gestión']
const selectedCategory = ref('Todas')
const searchQuery = ref('')

const filteredPosts = computed(() => {
  let posts = BLOG_POSTS

  if (selectedCategory.value !== 'Todas') {
    posts = posts.filter(p => p.category === selectedCategory.value)
  }

  if (searchQuery.value.trim() !== '') {
    const query = searchQuery.value.toLowerCase()
    posts = posts.filter(p => 
      p.title.toLowerCase().includes(query) || 
      p.excerpt.toLowerCase().includes(query) ||
      p.category.toLowerCase().includes(query)
    )
  }

  return posts
})
</script>
