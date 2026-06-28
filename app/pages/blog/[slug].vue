<template>
  <div class="py-12 sm:py-16">
    <div v-if="post" class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      
      <!-- Back to blog button -->
      <div class="mb-8">
        <NuxtLink to="/blog" class="inline-flex items-center space-x-2 text-sm text-brand-400 hover:text-brand-300 font-semibold transition-colors duration-200">
          <ArrowLeftIcon class="w-4 h-4" />
          <span>Volver al blog</span>
        </NuxtLink>
      </div>

      <!-- Article Header -->
      <header class="space-y-4 mb-8">
        <div class="flex items-center space-x-3 text-xs sm:text-sm text-gray-400 font-medium">
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-xs font-semibold uppercase tracking-wider">
            {{ post.category }}
          </span>
          <span>•</span>
          <span>{{ post.date }}</span>
          <span>•</span>
          <span>{{ post.readTime }}</span>
        </div>
        <h1 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight font-tech">
          {{ post.title }}
        </h1>
      </header>

      <!-- Featured Image -->
      <div class="aspect-[21/9] w-full rounded-2xl overflow-hidden border border-white/[0.04] bg-dark-lighter mb-12 shadow-xl">
        <img :src="post.image" :alt="post.title" class="w-full h-full object-cover" />
      </div>

      <!-- Article Body Content -->
      <div class="prose prose-invert prose-green max-w-none prose-p:text-gray-300 prose-p:text-base prose-p:leading-relaxed space-y-6">
        <p v-for="(pText, idx) in post.content" :key="idx" class="text-gray-300 leading-relaxed text-base sm:text-lg">
          {{ pText }}
        </p>
      </div>

      <!-- Author Box Details -->
      <div class="mt-16 p-6 sm:p-8 rounded-2xl bg-dark-lighter/50 border border-white/[0.03] flex flex-col sm:flex-row items-center sm:items-start gap-6 glass">
        <img :src="post.author.avatar" :alt="post.author.name" class="w-16 h-16 rounded-full object-cover border border-white/10 shrink-0" />
        <div class="space-y-2 text-center sm:text-left">
          <div class="flex flex-col">
            <span class="text-white font-bold text-base sm:text-lg font-tech leading-none">{{ post.author.name }}</span>
            <span class="text-xs text-brand-400 mt-1 font-semibold">{{ post.author.role }}</span>
          </div>
          <p class="text-gray-400 text-sm leading-relaxed">
            Especialista con amplia trayectoria asesorando a florícolas ecuatorianas en la digitalización de procesos de exportación y la implementación de modelos de trazabilidad y analítica predictiva.
          </p>
        </div>
      </div>

      <!-- Dynamic Structured Data (JSON-LD) injection in head -->
      <Head>
        <Script type="application/ld+json">
          {{ JSON.stringify(jsonLd) }}
        </Script>
      </Head>

    </div>

    <!-- Article Not Found 404 State -->
    <div v-else class="max-w-md mx-auto text-center px-4 py-24 space-y-6">
      <h2 class="text-2xl font-bold text-white font-tech">Artículo no encontrado</h2>
      <p class="text-gray-400">El artículo que estás buscando no existe o fue retirado del sistema.</p>
      <UiButton to="/blog" variant="primary">
        Ver otros artículos
      </UiButton>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from '#imports'
import { BLOG_POSTS } from '~/utils/constants'
import { ArrowLeftIcon } from '@heroicons/vue/24/outline'

const route = useRoute()
const slug = String(route.params.slug)

// Find article matching slug
const post = computed(() => BLOG_POSTS.find(p => p.slug === slug))

// Dynamic SEO setup based on loaded article
if (post.value) {
  useSeoMeta({
    title: `${post.value.title} | Blog VIS`,
    description: post.value.excerpt,
    ogTitle: post.value.title,
    ogDescription: post.value.excerpt,
    ogImage: post.value.image,
    twitterTitle: post.value.title,
    twitterDescription: post.value.excerpt,
    twitterImage: post.value.image
  })
}

// Generate JSON-LD matching Google Search Article Guidelines
const jsonLd = computed(() => {
  if (!post.value) return {}
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://vistecnologia.com.ec/blog/${post.value.slug}`
    },
    "headline": post.value.title,
    "description": post.value.excerpt,
    "image": post.value.image,
    "datePublished": "2026-06-01T00:00:00+00:00", // Representative published date
    "author": {
      "@type": "Person",
      "name": post.value.author.name,
      "jobTitle": post.value.author.role
    },
    "publisher": {
      "@type": "Organization",
      "name": "VIS Tecnología & Desarrollo",
      "logo": {
        "@type": "ImageObject",
        "url": "https://vistecnologia.com.ec/logo-square.png"
      }
    }
  }
})
</script>
