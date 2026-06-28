<template>
  <div>
    <!-- Hero Header -->
    <section class="relative py-20 bg-dark-lighter/40 overflow-hidden border-b border-white/[0.03]">
      <div class="absolute inset-0 bg-gradient-to-b from-brand-500/5 to-transparent pointer-events-none"></div>
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
        <div class="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-xs font-semibold uppercase tracking-wider mb-2">
          <span>Contacto Directo</span>
        </div>
        <h1 class="text-4xl sm:text-5xl font-extrabold text-white tracking-tight font-tech">
          Conéctate con Nuestro Equipo
        </h1>
        <p class="text-gray-400 text-base sm:text-lg max-w-3xl mx-auto leading-relaxed">
          Agenda una demostración guiada del sistema en tu finca, resuelve tus dudas técnicas o solicita información sobre planes corporativos.
        </p>
      </div>
    </section>

    <!-- Main contact section -->
    <section class="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        <!-- Contact Information Cards -->
        <div class="lg:col-span-5 space-y-6">
          <span class="text-xs text-brand-400 font-bold uppercase tracking-widest font-tech block">Información de Contacto</span>
          <h2 class="text-3xl font-bold text-white font-tech leading-tight">Canales oficiales de VIS</h2>
          
          <div class="space-y-4">
            <!-- WhatsApp Card -->
            <a 
              :href="CONTACT_INFO.whatsappUrl" 
              target="_blank" 
              rel="noopener noreferrer" 
              class="flex items-start space-x-4 p-5 rounded-2xl bg-white/[0.01] hover:bg-[#128C7E]/5 border border-white/[0.03] hover:border-[#128C7E]/30 transition-all duration-300 group"
            >
              <div class="w-12 h-12 rounded-xl bg-[#128C7E]/10 text-[#128C7E] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" class="w-6 h-6">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.504-5.714-1.465L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.42 9.864-9.864.002-2.637-1.019-5.117-2.875-6.973C16.588 1.91 14.12 1.15 11.69 1.15c-5.442 0-9.865 4.422-9.87 9.867-.001 1.83.5 3.616 1.452 5.178L2.25 21.75l5.397-1.416-.95.57z" />
                </svg>
              </div>
              <div>
                <h3 class="text-white font-bold text-base font-tech">WhatsApp</h3>
                <p class="text-gray-400 text-xs sm:text-sm mt-1">Atención comercial y técnica rápida.</p>
                <span class="text-xs text-[#128C7E] font-semibold mt-2 inline-flex items-center space-x-1">
                  <span>Contactar ahora</span>
                  <span>&rarr;</span>
                </span>
              </div>
            </a>

            <!-- Email Card -->
            <a 
              :href="`mailto:${CONTACT_INFO.email}`"
              class="flex items-start space-x-4 p-5 rounded-2xl bg-white/[0.01] hover:bg-brand-500/5 border border-white/[0.03] hover:border-brand-500/20 transition-all duration-300 group"
            >
              <div class="w-12 h-12 rounded-xl bg-brand-500/10 text-brand-400 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-300">
                <EnvelopeIcon class="w-6 h-6" />
              </div>
              <div>
                <h3 class="text-white font-bold text-base font-tech">Correo Corporativo</h3>
                <p class="text-gray-400 text-xs sm:text-sm mt-1">Para solicitudes de cotización formal y convenios.</p>
                <span class="text-gray-300 text-xs font-mono mt-2 block">{{ CONTACT_INFO.email }}</span>
              </div>
            </a>

            <!-- Address Card -->
            <div class="flex items-start space-x-4 p-5 rounded-2xl bg-white/[0.01] border border-white/[0.03]">
              <div class="w-12 h-12 rounded-xl bg-brand-500/10 text-brand-400 flex items-center justify-center shrink-0">
                <MapPinIcon class="w-6 h-6" />
              </div>
              <div>
                <h3 class="text-white font-bold text-base font-tech">Oficinas Principales</h3>
                <p class="text-gray-400 text-xs sm:text-sm mt-1">{{ CONTACT_INFO.address }}</p>
                <span class="text-gray-300 text-xs font-semibold mt-2 block">{{ CONTACT_INFO.city }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Contact Form Card -->
        <div class="lg:col-span-7">
          <form @submit.prevent="handleSubmit" class="space-y-6 bg-white/[0.01] border border-white/[0.03] p-6 sm:p-8 rounded-2xl glass">
            <h2 class="text-2xl font-bold text-white font-tech mb-4">Formulario de Contacto</h2>
            
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label for="name" class="block text-sm font-semibold text-gray-300 mb-2">Nombre completo</label>
                <input type="text" id="name" v-model="form.name" required class="w-full bg-dark/60 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-colors" placeholder="Ej. Juan Pérez">
              </div>
              <div>
                <label for="company" class="block text-sm font-semibold text-gray-300 mb-2">Finca o Florícola</label>
                <input type="text" id="company" v-model="form.company" required class="w-full bg-dark/60 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-colors" placeholder="Ej. AgroFlores S.A.">
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label for="email" class="block text-sm font-semibold text-gray-300 mb-2">Correo corporativo</label>
                <input type="email" id="email" v-model="form.email" required class="w-full bg-dark/60 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-colors" placeholder="Ej. jperez@agroflores.com">
              </div>
              <div>
                <label for="phone" class="block text-sm font-semibold text-gray-300 mb-2">Teléfono de contacto</label>
                <input type="tel" id="phone" v-model="form.phone" required class="w-full bg-dark/60 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-colors" placeholder="Ej. +593 99 999 9999">
              </div>
            </div>

            <!-- Prefilled modules dropdown selection -->
            <div>
              <label for="solution" class="block text-sm font-semibold text-gray-300 mb-2">Módulo o Solución de interés</label>
              <select id="solution" v-model="form.solution" class="w-full bg-dark/60 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-colors">
                <option value="">-- Selecciona una opción (Opcional) --</option>
                <option v-for="sol in SOLUTIONS" :key="sol.id" :value="sol.id">
                  {{ sol.title }}
                </option>
                <option value="otro">Desarrollo a medida / Otra consulta</option>
              </select>
            </div>

            <div>
              <label for="message" class="block text-sm font-semibold text-gray-300 mb-2">Mensaje o Detalle de solicitud</label>
              <textarea id="message" v-model="form.message" rows="4" class="w-full bg-dark/60 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-colors" placeholder="Por favor detalla las hectáreas de tu finca, cantidad de bloques productivos o requerimientos específicos."></textarea>
            </div>

            <div v-if="submitStatus" class="p-4 rounded-xl text-center font-medium bg-brand-500/10 border border-brand-500/30 text-brand-400">
              ¡Solicitud recibida! Un asesor de VIS agendará la demo con tu equipo en las próximas 24 horas.
            </div>

            <div class="text-center pt-2">
              <UiButton type="submit" variant="primary" size="lg" class="w-full sm:w-auto">
                Enviar Formulario
                <template #iconRight>
                  <PaperAirplaneIcon class="w-4 h-4" />
                </template>
              </UiButton>
            </div>
          </form>
        </div>

      </div>
    </section>

    <!-- Embedded Google Map -->
    <section class="py-12 border-t border-white/[0.03] bg-dark-lighter/10">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <span class="text-xs text-brand-400 font-bold uppercase tracking-widest font-tech block mb-4 text-center">Ubicación Geográfica</span>
        <h2 class="text-2xl font-bold text-white font-tech mb-8 text-center">Visítanos en Otavalo, Ecuador</h2>
        
        <div class="w-full h-[450px] rounded-2xl overflow-hidden border border-white/[0.05] shadow-2xl relative">
          <!-- Loading state overlay -->
          <div class="absolute inset-0 bg-dark flex items-center justify-center text-gray-500 font-mono text-sm z-0">
            Cargando Mapa del SRI/Ubicación...
          </div>
          <iframe 
            :src="CONTACT_INFO.googleMapsEmbed" 
            class="w-full h-full border-0 relative z-10 opacity-90 hover:opacity-100 transition-opacity duration-300"
            allowfullscreen="false" 
            loading="lazy" 
            referrerpolicy="no-referrer-when-downgrade"
            title="Ubicación oficinas VIS Tecnología & Desarrollo"
          ></iframe>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { useRoute } from '#imports'
import { CONTACT_INFO, SOLUTIONS } from '~/utils/constants'
import { EnvelopeIcon, MapPinIcon, PaperAirplaneIcon } from '@heroicons/vue/24/outline'

// SEO Optimization
useSeoMeta({
  title: 'Contacto | VIS Tecnología & Desarrollo',
  description: 'Contáctanos para programar una demo gratuita del sistema florícola en Ecuador. Dirección de oficina en Quito, correo y canal oficial de WhatsApp.',
  ogTitle: 'Contactar a VIS - Soporte y Demostraciones',
  ogDescription: 'Formulario de contacto oficial y canales de atención de WhatsApp para exportadores de flores.',
  ogImage: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=1200&h=630'
})

const route = useRoute()

const form = reactive({
  name: '',
  company: '',
  email: '',
  phone: '',
  solution: '',
  message: ''
})

const submitStatus = ref(false)

onMounted(() => {
  // Capture the query parameter 'solucion' to prefill dropdown
  if (route.query.solucion) {
    const solId = String(route.query.solucion)
    const exists = SOLUTIONS.some(s => s.id === solId)
    if (exists) {
      form.solution = solId
    }
  }
})

const handleSubmit = () => {
  // Simulate API post
  setTimeout(() => {
    submitStatus.value = true
    form.name = ''
    form.company = ''
    form.email = ''
    form.phone = ''
    form.solution = ''
    form.message = ''
    
    // Clear banner after 5s
    setTimeout(() => {
      submitStatus.value = false
    }, 5000)
  }, 1000)
}
</script>
