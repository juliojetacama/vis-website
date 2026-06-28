<template>
  <div>
    <!-- Hero Banner -->
    <section class="relative py-20 bg-dark-lighter/40 overflow-hidden border-b border-white/[0.03]">
      <div class="absolute inset-0 bg-gradient-to-b from-brand-500/5 to-transparent pointer-events-none"></div>
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
        <div class="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-xs font-semibold uppercase tracking-wider mb-2">
          <span>Nuestras Soluciones</span>
        </div>
        <h1 class="text-4xl sm:text-5xl font-extrabold text-white tracking-tight font-tech">
          Módulos Especializados para el Sector Florícola
        </h1>
        <p class="text-gray-400 text-base sm:text-lg max-w-3xl mx-auto leading-relaxed">
          Explora los 16 módulos desarrollados específicamente para resolver los retos operativos, de empaque y comerciales de las fincas florícolas de exportación.
        </p>
      </div>
    </section>

    <!-- Solutions Listing -->
    <section class="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
        <UiCard 
          v-for="sol in SOLUTIONS" 
          :key="sol.id" 
          class="flex flex-col justify-between h-full space-y-6"
          :id="sol.id"
        >
          <!-- Header and Main Info -->
          <div class="space-y-4">
            <div class="flex items-center space-x-4">
              <div class="w-12 h-12 rounded-xl bg-brand-500/10 border border-brand-500/20 text-brand-400 flex items-center justify-center shrink-0">
                <component :is="Icons[sol.iconName] || Icons.CpuChipIcon" class="w-6 h-6" />
              </div>
              <h2 class="text-xl sm:text-2xl font-bold text-white font-tech leading-tight">{{ sol.title }}</h2>
            </div>
            
            <p class="text-gray-400 text-sm sm:text-base leading-relaxed">
              {{ sol.description }}
            </p>

            <!-- Benefits List -->
            <div class="space-y-2 pt-2">
              <h3 class="text-white text-xs uppercase tracking-widest font-semibold font-tech">Beneficios Clave:</h3>
              <ul class="space-y-2">
                <li 
                  v-for="(benefit, index) in sol.benefits" 
                  :key="index"
                  class="flex items-start text-xs sm:text-sm text-gray-400"
                >
                  <CheckCircleIcon class="w-4 h-4 text-brand-500 shrink-0 mr-2 mt-0.5" />
                  <span>{{ benefit }}</span>
                </li>
              </ul>
            </div>
          </div>

          <!-- Mockup or Real Image Integration -->
          <div class="space-y-4 pt-4 border-t border-white/[0.04]">
            
            <!-- Real Image if available -->
            <div v-if="sol.image" class="aspect-[16/9] w-full rounded-xl overflow-hidden bg-dark border border-white/[0.04] relative">
              <img :src="sol.image" :alt="sol.title" class="w-full h-full object-cover relative z-10" />
              <!-- Label Overlay -->
              <div class="absolute bottom-2 left-2 right-2 p-2 rounded-lg bg-dark/90 backdrop-blur-sm border border-white/5 z-20">
                <span class="text-[9px] text-gray-300 leading-normal block">{{ sol.screenshotPlaceholder }}</span>
              </div>
            </div>
            
            <!-- Otherwise show Simulated screen/layout -->
            <div v-else class="p-3 rounded-lg bg-dark border border-white/[0.04] text-[10px] text-gray-500 font-mono space-y-1">
              <div class="flex items-center space-x-1 border-b border-white/[0.04] pb-1.5 mb-1.5">
                <span class="w-1.5 h-1.5 rounded-full bg-red-500"></span>
                <span class="w-1.5 h-1.5 rounded-full bg-yellow-500"></span>
                <span class="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                <span class="text-[9px] text-gray-400 ml-1.5">mockup_{{ sol.id }}.png</span>
              </div>
              <span class="text-gray-400 block font-sans">{{ sol.screenshotPlaceholder }}</span>
            </div>

            <div class="flex items-center justify-between">
              <span class="text-[10px] text-brand-400 bg-brand-500/10 border border-brand-500/20 px-2 py-0.5 rounded-full uppercase tracking-wider font-semibold font-tech">Módulo Activo</span>
              <UiButton :to="`/contacto?solucion=${sol.id}`" variant="outline" size="sm">
                Solicitar Info
              </UiButton>
            </div>
          </div>
        </UiCard>
      </div>
    </section>

    <!-- Upcoming Section ("Próximamente") -->
    <section class="py-24 bg-dark-lighter/30 border-t border-b border-white/[0.03]">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <UiSectionHeader 
          tag="Próximamente" 
          title="Nuevos Módulos en Desarrollo"
          description="Seguimos innovando y expandiendo nuestra suite de software para cubrir el 100% de las necesidades del sector agroindustrial."
        />
        
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div 
            v-for="feat in UPCOMING_FEATURES" 
            :key="feat.id" 
            class="p-6 rounded-2xl border border-dashed border-white/10 bg-white/[0.005] hover:bg-white/[0.01] hover:border-brand-500/20 transition-all duration-300 relative group overflow-hidden"
          >
            <!-- Badge "En Desarrollo" -->
            <div class="absolute top-3 right-3 text-[9px] font-semibold text-yellow-400 bg-yellow-400/10 border border-yellow-400/20 px-2 py-0.5 rounded-full uppercase">
              Desarrollo
            </div>

            <div class="space-y-4">
              <div class="w-10 h-10 rounded-lg bg-yellow-400/5 border border-yellow-400/10 text-yellow-400 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                <component :is="Icons[feat.iconName] || Icons.CpuChipIcon" class="w-5 h-5" />
              </div>
              <h3 class="text-white font-bold text-base font-tech">{{ feat.title }}</h3>
              <p class="text-gray-400 text-xs leading-relaxed">{{ feat.description }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Custom Integration Request CTA -->
    <section class="py-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
      <span class="text-xs text-brand-400 font-bold uppercase tracking-widest font-tech block">Desarrollo a Medida</span>
      <h2 class="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-tech">
        ¿Tu finca tiene requerimientos específicos?
      </h2>
      <p class="text-gray-400 text-base sm:text-lg leading-relaxed">
        Nuestro equipo cuenta con amplia experiencia adaptando flujos de trabajo específicos para fincas de tamaño masivo, integrando básculas industriales personalizadas, cintas transportadoras o exportaciones de datos contables a sistemas legados.
      </p>
      <div class="inline-flex items-center space-x-3 pt-4">
        <UiButton to="/contacto" variant="primary" size="lg">
          Consultar requerimientos
        </UiButton>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { SOLUTIONS, UPCOMING_FEATURES } from '~/utils/constants'
import { CheckCircleIcon } from '@heroicons/vue/24/outline'
import * as Icons from '@heroicons/vue/24/outline'

// SEO optimization
useSeoMeta({
  title: 'Soluciones y Módulos de Software | VIS Tecnología',
  description: 'Conoce los 16 módulos de software especializados en ventas de exportación, producción, clasificación en postcosecha e inventarios florícolas en Ecuador.',
  ogTitle: 'Soluciones Tecnológicas Florícolas - VIS',
  ogDescription: 'Suite completa de optimización para el agro: trazabilidad, automatización e integración con SRI.',
  ogImage: '/logo.png'
})
</script>
