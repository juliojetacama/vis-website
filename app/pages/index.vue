<template>
  <div>
    <!-- Hero Section -->
    <section class="relative min-h-[90vh] flex items-center justify-center pt-24 pb-16 overflow-hidden">
      <!-- Glow background circles -->
      <div class="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-brand-500/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div class="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-sky-600/5 rounded-full blur-[100px] pointer-events-none"></div>
      
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <!-- Hero Text -->
        <div class="lg:col-span-6 text-left space-y-6">
          <div class="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-xs font-semibold uppercase tracking-wider">
            <span>6 Años Digitalizando el Agro</span>
          </div>
          <h1 class="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.1] font-tech">
            Optimización Inteligente para <span class="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-sky-500">Florícolas</span> de Exportación
          </h1>
          <p class="text-gray-400 text-base sm:text-lg lg:text-xl leading-relaxed max-w-2xl">
            Optimizamos y automatizamos los procesos operativos y administrativos de las fincas en Ecuador. Toma decisiones inteligentes respaldadas por Inteligencia Artificial y trazabilidad total.
          </p>
          <div class="flex flex-col sm:flex-row items-center gap-4 pt-4">
            <UiButton to="/contacto" variant="primary" size="lg" class="w-full sm:w-auto">
              Solicitar demostración
              <template #iconRight>
                <ArrowRightIcon class="w-5 h-5" />
              </template>
            </UiButton>
            <UiButton :href="CONTACT_INFO.whatsappUrl" variant="whatsapp" size="lg" class="w-full sm:w-auto">
              <template #iconLeft>
                <!-- Simple inline WhatsApp icon -->
                <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" class="w-5 h-5">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.504-5.714-1.465L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.42 9.864-9.864.002-2.637-1.019-5.117-2.875-6.973C16.588 1.91 14.12 1.15 11.69 1.15c-5.442 0-9.865 4.422-9.87 9.867-.001 1.83.5 3.616 1.452 5.178L2.25 21.75l5.397-1.416-.95.57z" />
                </svg>
              </template>
              WhatsApp Directo
            </UiButton>
          </div>
        </div>

        <!-- Real Image Integration in Hero (Aerial view of sorting area) -->
        <div class="lg:col-span-6 relative mt-8 lg:mt-0">
          <div class="relative mx-auto max-w-[500px] lg:max-w-none rounded-2xl border border-white/[0.04] bg-dark-lighter/50 p-3 shadow-2xl glass-accent animate-float">
            <div class="aspect-[4/3] w-full rounded-xl overflow-hidden bg-dark border border-white/5 relative">
              <img src="/postcosecha-vista-aerea.jpg" alt="Centro de postcosecha florícola" class="w-full h-full object-cover" />
              <!-- Glass panel overlay simulating live dashboard -->
              <div class="absolute bottom-3 left-3 right-3 p-3.5 rounded-xl bg-dark/90 backdrop-blur-md border border-white/5 flex items-center justify-between">
                <div class="flex items-center space-x-2">
                  <span class="w-2.5 h-2.5 rounded-full bg-brand-500 animate-pulse"></span>
                  <span class="text-[10px] sm:text-xs text-white font-semibold font-tech uppercase tracking-wider">Postcosecha</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Metrics Section -->
    <section class="py-16 border-t border-b border-white/[0.03] bg-dark-lighter/20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <div v-for="metric in metrics" :key="metric.title" class="p-6 rounded-2xl bg-white/[0.01] border border-white/[0.02] text-center space-y-2">
            <span class="text-4xl sm:text-5xl font-black text-brand-400 font-tech block leading-none">{{ metric.value }}</span>
            <h3 class="text-white font-semibold text-base tracking-wide">{{ metric.title }}</h3>
            <p class="text-gray-400 text-sm">{{ metric.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Why Choose Us with Real Image Integration -->
    <section class="py-24 relative">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <UiSectionHeader 
          tag="Beneficios" 
          title="¿Por qué elegir VIS Tecnología & Desarrollo?"
          description="Nuestras soluciones tecnológicas están hechas a la medida de la realidad agrícola ecuatoriana, impulsando un crecimiento sostenible en exportación."
        />
        
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-16">
          <div class="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <UiCard v-for="value in COMPANY_VALUES" :key="value.title" class="space-y-3">
              <div class="w-10 h-10 rounded-lg bg-brand-500/10 border border-brand-500/20 text-brand-400 flex items-center justify-center">
                <component :is="resolvedIcons[value.iconName]" class="w-5 h-5" />
              </div>
              <h3 class="text-white font-bold text-base font-tech">{{ value.title }}</h3>
              <p class="text-gray-400 text-xs leading-relaxed">{{ value.description }}</p>
            </UiCard>
          </div>

          <!-- Real Image: Close-up of Red Roses -->
          <div class="lg:col-span-5">
            <div class="rounded-2xl border border-white/[0.04] bg-dark-lighter p-3 shadow-xl glass">
              <div class="aspect-[4/3] w-full rounded-xl overflow-hidden bg-dark">
                <img src="/rosas-rojas.jpg" alt="Rosas de exportación de Ecuador" class="w-full h-full object-cover" />
              </div>
              <p class="text-gray-500 text-[10px] text-center mt-2.5">Variedad Explorer cosechada y procesada mediante el sistema VIS.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Core Approach Section -->
    <section class="py-24 bg-dark-lighter/30 border-t border-white/[0.03]">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <UiSectionHeader 
          tag="Nuestro Enfoque" 
          title="El Proceso de Implementación en Fincas"
          description="Garantizamos el éxito de la digitalización mediante un plan estructurado paso a paso en el campo y oficina."
        />
        
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          <!-- Connect lines for desktop -->
          <div class="hidden lg:block absolute top-[45px] left-[10%] right-[10%] h-[2px] bg-gradient-to-r from-brand-500/10 via-brand-500/30 to-brand-500/10 z-0"></div>

          <div v-for="(step, idx) in steps" :key="step.title" class="relative z-10 text-center space-y-4">
            <!-- Counter Bubble -->
            <div class="w-14 h-14 rounded-full bg-dark border-2 border-brand-500 text-brand-400 font-bold font-tech text-lg flex items-center justify-center mx-auto shadow-lg shadow-brand-500/10">
              0{{ idx + 1 }}
            </div>
            <h3 class="text-white font-bold text-lg font-tech mt-3">{{ step.title }}</h3>
            <p class="text-gray-400 text-sm leading-relaxed px-4">{{ step.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Frequently Asked Questions -->
    <section class="py-24">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <UiSectionHeader 
          tag="Preguntas Frecuentes" 
          title="Resolver tus dudas sobre VIS"
          description="Encuentra respuestas a las preguntas comunes sobre nuestro software, integraciones y soporte."
        />
        
        <UiAccordion :items="FAQS" />
      </div>
    </section>

    <!-- Contact CTA Form Section -->
    <section class="py-24 bg-dark-lighter/40 border-t border-white/[0.03]">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <UiSectionHeader 
          tag="Contacto" 
          title="¿Listo para dar el siguiente paso?"
          description="Déjanos tus datos de contacto y un asesor especializado agendará una demostración del sistema en tu finca sin costo alguno."
        />
        
        <!-- Form -->
        <form @submit.prevent="handleSubmit" class="space-y-6 bg-white/[0.01] border border-white/[0.03] p-8 rounded-2xl glass">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label for="name" class="block text-sm font-semibold text-gray-300 mb-2">Nombre completo</label>
              <input type="text" id="name" v-model="form.name" required class="w-full bg-dark/60 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-colors" placeholder="Ej. Juan Pérez">
            </div>
            <div>
              <label for="company" class="block text-sm font-semibold text-gray-300 mb-2">Finca o Empresa</label>
              <input type="text" id="company" v-model="form.company" required class="w-full bg-dark/60 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-colors" placeholder="Ej. Florícola Rosas del Valle">
            </div>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label for="email" class="block text-sm font-semibold text-gray-300 mb-2">Correo electrónico</label>
              <input type="email" id="email" v-model="form.email" required class="w-full bg-dark/60 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-colors" placeholder="Ej. jperez@empresa.com">
            </div>
            <div>
              <label for="phone" class="block text-sm font-semibold text-gray-300 mb-2">Teléfono / WhatsApp</label>
              <input type="tel" id="phone" v-model="form.phone" required class="w-full bg-dark/60 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-colors" placeholder="Ej. +593 99 999 9999">
            </div>
          </div>
          <div>
            <label for="message" class="block text-sm font-semibold text-gray-300 mb-2">Mensaje o Comentarios adicionales</label>
            <textarea id="message" v-model="form.message" rows="4" class="w-full bg-dark/60 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-colors" placeholder="Cuéntanos un poco sobre tu finca, número de hectáreas y qué módulos te interesan."></textarea>
          </div>

          <div v-if="submitStatus" class="p-4 rounded-xl text-center font-medium" :class="submitStatus === 'success' ? 'bg-brand-500/10 border border-brand-500/30 text-brand-400' : 'bg-red-500/10 border border-red-500/30 text-red-400'">
            {{ submitStatus === 'success' ? '¡Mensaje enviado con éxito! Un asesor se pondrá en contacto pronto.' : 'Ocurrió un error. Por favor intenta de nuevo.' }}
          </div>

          <div class="text-center pt-2">
            <UiButton type="submit" variant="primary" size="lg" class="w-full sm:w-auto">
              Enviar solicitud
              <template #iconRight>
                <PaperAirplaneIcon class="w-4 h-4" />
              </template>
            </UiButton>
          </div>
        </form>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { CONTACT_INFO, COMPANY_VALUES, FAQS } from '~/utils/constants'
import { 
  ArrowRightIcon, 
  CpuChipIcon, 
  ShieldCheckIcon, 
  UserGroupIcon, 
  ArrowTrendingUpIcon,
  PaperAirplaneIcon
} from '@heroicons/vue/24/outline'

// SEO optimization metadata tags
useSeoMeta({
  title: 'VIS Tecnología & Desarrollo | Software para Florícolas en Ecuador',
  description: 'Optimizamos la producción, postcosecha, inventarios y trazabilidad de florícolas de exportación mediante inteligencia artificial y automatización.',
  ogTitle: 'VIS Tecnología & Desarrollo - Software Especializado Florícola',
  ogDescription: 'Sistemas a medida para el sector agrícola de exportación en Ecuador con IA e integración con el SRI.',
  ogImage: '/logo.png',
  twitterTitle: 'VIS Tecnología & Desarrollo',
  twitterDescription: 'Software a la medida para optimizar el empaque, proyecciones e inventarios florícolas.',
  twitterImage: '/logo.png'
})

const resolvedIcons = {
  CpuChipIcon,
  ShieldCheckIcon,
  UserGroupIcon,
  ArrowTrendingUpIcon
}

const metrics = [
  { value: '+30%', title: 'Eficiencia Operativa', desc: 'Reducción de tiempos de registro en postcosecha e invernadero.' },
  { value: '-12%', title: 'Pérdida en Postcosecha', desc: 'Identificación y corrección de mermas por bloque productivo.' },
  { value: '100%', title: 'Trazabilidad Asegurada', desc: 'Cumplimiento óptimo de auditorías' }
]

const steps = [
  { title: 'Relevamiento Inicial', desc: 'Visitamos tu finca para entender tu flujo operativo físico, desde cultivo hasta postcosecha.' },
  { title: 'Configuración a Medida', desc: 'Adaptamos parámetros del software, variedades de flores, cajas, capuchones e integraciones con el SRI.' },
  { title: 'Capacitación en Sitio', desc: 'Entrenamos al personal de oficina y operarios de campo directamente en terminales y dispositivos.' },
  { title: 'Acompañamiento en Vivo', desc: 'Establecemos soporte prioritario y visitas técnicas para garantizar la continuidad operativa.' }
]

const techList = [
  { name: 'Vue 3 & Nuxt 3', role: 'Frontend Reactivo' },
  { name: 'TypeScript', role: 'Código Seguro y Tipado' },
  { name: 'PostgreSQL', role: 'Base de datos Relacional' },
  { name: 'Python (IA)', role: 'Modelos Predictivos' },
  { name: 'Node.js', role: 'API Backend Robusta' },
  { name: 'Cloudflare', role: 'Seguridad y CDN Global' }
]

const form = reactive({
  name: '',
  company: '',
  email: '',
  phone: '',
  message: ''
})

const submitStatus = ref<'success' | 'error' | null>(null)

const handleSubmit = () => {
  // Simulate API post
  setTimeout(() => {
    submitStatus.value = 'success'
    form.name = ''
    form.company = ''
    form.email = ''
    form.phone = ''
    form.message = ''
    
    // Clear success banner after 5s
    setTimeout(() => {
      submitStatus.value = null
    }, 5000)
  }, 1000)
}
</script>
