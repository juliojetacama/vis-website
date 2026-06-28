<template>
  <div>
    <!-- Hero Banner -->
    <section class="relative py-20 bg-dark-lighter/40 overflow-hidden border-b border-white/[0.03]">
      <div class="absolute inset-0 bg-gradient-to-b from-brand-500/5 to-transparent pointer-events-none"></div>
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
        <div class="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-xs font-semibold uppercase tracking-wider mb-2">
          <span>Centro de Ayuda</span>
        </div>
        <h1 class="text-4xl sm:text-5xl font-extrabold text-white tracking-tight font-tech">
          Soporte Técnico Especializado
        </h1>
        <p class="text-gray-400 text-base sm:text-lg max-w-3xl mx-auto leading-relaxed">
          Garantizamos la continuidad operativa de tu finca con asistencia 24/7, capacitaciones presenciales y monitoreo en sitio.
        </p>
      </div>
    </section>

    <!-- Support Systems Status and Photo -->
    <section class="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        <!-- Support Details & Status Grid -->
        <div class="lg:col-span-7 space-y-8">
          <div class="space-y-4">
            <span class="text-xs text-brand-400 font-bold uppercase tracking-widest font-tech block">Acompañamiento en el Campo</span>
            <h2 class="text-3xl font-bold text-white font-tech leading-tight">
              Monitoreo activo y capacitación en sitio
            </h2>
            <p class="text-gray-400 text-sm sm:text-base leading-relaxed">
              No nos limitamos a entregar un software. Nuestro equipo de soporte técnico realiza visitas periódicas a las fincas florícolas para revisar la calibración de básculas de postcosecha, configurar lectores de código de barras e instruir directamente a los operarios en los bloques de invernadero sobre el registro offline de labores.
            </p>
          </div>

          <!-- Live API & System Status (Linear-style) -->
          <div class="p-6 rounded-2xl bg-white/[0.01] border border-white/[0.04] space-y-4 glass">
            <h3 class="text-white font-semibold text-sm uppercase tracking-wider font-tech">Estado del Sistema en Vivo</h3>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div class="flex items-center space-x-3 p-3 rounded-xl bg-dark border border-white/5">
                <span class="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                <div class="flex flex-col">
                  <span class="text-white text-xs font-semibold leading-none">VIS Cloud</span>
                  <span class="text-[9px] text-gray-500 mt-1">99.98% SLA</span>
                </div>
              </div>
              <div class="flex items-center space-x-3 p-3 rounded-xl bg-dark border border-white/5">
                <span class="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                <div class="flex flex-col">
                  <span class="text-white text-xs font-semibold leading-none">Conexión SRI</span>
                  <span class="text-[9px] text-gray-500 mt-1">Estable (0.3s)</span>
                </div>
              </div>
              <div class="flex items-center space-x-3 p-3 rounded-xl bg-dark border border-white/5">
                <span class="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                <div class="flex flex-col">
                  <span class="text-white text-xs font-semibold leading-none">Modelos de IA</span>
                  <span class="text-[9px] text-gray-500 mt-1">Activos y Estables</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Real Image of Technical Setup/Training -->
        <div class="lg:col-span-5 relative">
          <div class="rounded-2xl border border-white/[0.04] bg-dark-lighter p-3 shadow-2xl glass-accent">
            <div class="aspect-[4/5] w-full rounded-xl overflow-hidden bg-dark relative">
              <img src="/capacitacion-laptops.jpg" alt="Capacitación técnica en finca" class="w-full h-full object-cover" />
              <!-- Banner overlay representing real field work -->
              <div class="absolute bottom-4 inset-x-4 p-4 rounded-xl bg-dark/90 backdrop-blur-sm border border-white/5">
                <span class="text-[9px] text-brand-400 uppercase font-bold tracking-widest font-tech block mb-1">Capacitación Técnica</span>
                <span class="text-xs text-white font-medium">Instalación del sistema y capacitación a supervisoras de postcosecha.</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>

    <!-- Support Tickets Form and Channels -->
    <section class="py-24 bg-dark-lighter/30 border-t border-b border-white/[0.03]">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          <!-- Channels Cards -->
          <div class="lg:col-span-5 space-y-6">
            <span class="text-xs text-brand-400 font-bold uppercase tracking-widest font-tech block">Canales de Atención</span>
            <h2 class="text-2xl font-bold text-white font-tech">Canales rápidos de reporte</h2>
            <p class="text-gray-400 text-sm leading-relaxed">
              Si tu florícola tiene un incidente de despacho o facturación en progreso, utiliza nuestros accesos prioritarios para comunicarte inmediatamente con un ingeniero de guardia.
            </p>

            <div class="space-y-4">
              <a :href="CONTACT_INFO.whatsappUrl" target="_blank" class="flex items-center space-x-4 p-4 rounded-xl bg-[#128C7E]/10 border border-[#128C7E]/20 hover:bg-[#128C7E]/20 transition-all duration-300">
                <div class="w-10 h-10 rounded-lg bg-[#128C7E]/25 text-white flex items-center justify-center shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" class="w-5 h-5">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.504-5.714-1.465L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.42 9.864-9.864.002-2.637-1.019-5.117-2.875-6.973C16.588 1.91 14.12 1.15 11.69 1.15c-5.442 0-9.865 4.422-9.87 9.867-.001 1.83.5 3.616 1.452 5.178L2.25 21.75l5.397-1.416-.95.57z" />
                  </svg>
                </div>
                <div class="flex flex-col">
                  <span class="text-white font-bold text-sm font-tech">Soporte WhatsApp</span>
                </div>
              </a>
              
            </div>
          </div>

          <!-- Ticket Form -->
          <div class="lg:col-span-7">
            <form @submit.prevent="handleTicketSubmit" class="space-y-6 bg-white/[0.01] border border-white/[0.03] p-6 sm:p-8 rounded-2xl glass">
              <h3 class="text-xl font-bold text-white font-tech mb-4">Abrir Ticket de Soporte</h3>
              
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label for="name" class="block text-sm font-semibold text-gray-300 mb-2">Tu nombre</label>
                  <input type="text" id="name" v-model="ticket.name" required class="w-full bg-dark/60 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-colors" placeholder="Ej. Ana Belén">
                </div>
                <div>
                  <label for="finca" class="block text-sm font-semibold text-gray-300 mb-2">Nombre de Finca</label>
                  <input type="text" id="finca" v-model="ticket.finca" required class="w-full bg-dark/60 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-colors" placeholder="Ej. Nycol Roses">
                </div>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label for="phone" class="block text-sm font-semibold text-gray-300 mb-2">Teléfono / WhatsApp</label>
                  <input type="tel" id="phone" v-model="ticket.phone" required class="w-full bg-dark/60 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-colors" placeholder="Ej. +593 99 999 9999">
                </div>
                <div>
                  <label for="priority" class="block text-sm font-semibold text-gray-300 mb-2">Gravedad del Incidente</label>
                  <select id="priority" v-model="ticket.priority" class="w-full bg-dark/60 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-colors">
                    <option value="baja">Baja - Consulta general de uso</option>
                    <option value="media">Media - Falla parcial de módulo</option>
                    <option value="alta">Alta - Bloqueo de facturación o despacho de carga</option>
                  </select>
                </div>
              </div>

              <div>
                <label for="description" class="block text-sm font-semibold text-gray-300 mb-2">Descripción detallada del error o duda</label>
                <textarea id="description" v-model="ticket.description" rows="4" required class="w-full bg-dark/60 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-colors" placeholder="Por favor escribe si se trata de un error de lectura de código de barras, facturación rechazada por el SRI, etc."></textarea>
              </div>

              <div v-if="ticketStatus" class="p-4 rounded-xl text-center font-medium bg-brand-500/10 border border-brand-500/30 text-brand-400">
                ¡Ticket registrado! Tu código de soporte es #VIS-{{ ticketCode }}. Un ingeniero de soporte de VIS se comunicará de inmediato.
              </div>

              <div class="text-center pt-2">
                <UiButton type="submit" variant="primary" class="w-full sm:w-auto">
                  Registrar Ticket
                  <template #iconRight>
                    <WrenchIcon class="w-4 h-4" />
                  </template>
                </UiButton>
              </div>
            </form>
          </div>

        </div>
      </div>
    </section>

    <!-- Support FAQ Accordion -->
    <section class="py-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <UiSectionHeader 
        tag="Preguntas Frecuentes" 
        title="Dudas Comunes de Operación"
        description="Encuentra respuestas rápidas a incidencias de uso diario en postcosecha e inventarios."
      />
      
      <UiAccordion :items="supportFaqs" />
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { CONTACT_INFO } from '~/utils/constants'
import { BookOpenIcon, WrenchIcon } from '@heroicons/vue/24/outline'

// SEO Optimization
useSeoMeta({
  title: 'Soporte Técnico y Acompañamiento Florícola | VIS',
  description: 'Centro de ayuda y soporte técnico para florícolas en Ecuador. Levantamiento de tickets de soporte 24/7 y asistencia técnica presencial.',
  ogTitle: 'Centro de Soporte Técnico VIS',
  ogDescription: 'Asistencia y mantenimiento preventivo para el software de gestión agroindustrial.',
  ogImage: '/capacitacion-laptops.jpg'
})

const ticket = reactive({
  name: '',
  finca: '',
  phone: '',
  priority: 'baja',
  description: ''
})

const ticketStatus = ref(false)
const ticketCode = ref(0)

const handleTicketSubmit = () => {
  ticketCode.value = Math.floor(1000 + Math.random() * 9000)
  setTimeout(() => {
    ticketStatus.value = true
    ticket.name = ''
    ticket.finca = ''
    ticket.phone = ''
    ticket.priority = 'baja'
    ticket.description = ''
    
    setTimeout(() => {
      ticketStatus.value = false
    }, 5000)
  }, 1000)
}

const supportFaqs = [
  {
    question: '¿Qué hago si la balanza de postcosecha no envía el peso al sistema?',
    answer: 'Primero, verifica que el cable USB o serial esté firmemente conectado a la terminal. Luego, reinicia el módulo de básculas desde el panel superior del software. Si persiste, nuestro soporte técnico puede calibrar el puerto COM de forma remota.'
  },
  {
    question: '¿Cómo agrego una nueva variedad de rosa o cambio el tamaño de las cajas?',
    answer: 'La creación de catálogos la realiza el administrador de la finca. Ve al módulo "Gestión de Usuarios y Permisos" -> "Catálogo de Cultivos" y haz clic en "Añadir Variedad". Todos los operarios recibirán la actualización automáticamente.'
  },
  {
    question: '¿El SRI rechazó una guía de remisión por firma inválida, qué hago?',
    answer: 'Este error suele deberse a la caducidad del certificado de firma electrónica (.p12) cargado en tu sistema. Ve a la sección de Configuración Fiscal, comprueba la fecha de vencimiento y carga el nuevo archivo emitido por el Banco Central o Registro Civil.'
  },
  {
    question: '¿Los registros guardados de manera offline en invernadero pueden borrarse?',
    answer: 'No. El software móvil utiliza almacenamiento cifrado local de alta redundancia. Aunque el dispositivo se apague o se quede sin batería, los registros de labores culturales se mantendrán intactos y se sincronizarán al detectar la red de la oficina.'
  }
]
</script>
