<template>
  <div>
    <!-- Hero Banner -->
    <section class="relative py-20 bg-dark-lighter/40 overflow-hidden border-b border-white/[0.03]">
      <div class="absolute inset-0 bg-gradient-to-b from-brand-500/5 to-transparent pointer-events-none"></div>
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
        <div class="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-xs font-semibold uppercase tracking-wider mb-2 animate-pulse">
          <SparklesIcon class="w-3.5 h-3.5" />
          <span>Inteligencia Artificial Florícola</span>
        </div>
        <h1 class="text-4xl sm:text-5xl font-extrabold text-white tracking-tight font-tech">
          Conoce a Charik: Tu Asistente de IA
        </h1>
        <p class="text-gray-400 text-base sm:text-lg max-w-3xl mx-auto leading-relaxed">
          Charik es la Inteligencia Artificial de VIS diseñada para responder consultas operativas, guiar a operarios e informar sobre los procesos mediante lenguaje natural.
        </p>
      </div>
    </section>

    <!-- Features and Interactive Simulator -->
    <section class="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        <!-- Explanatory Information -->
        <div class="lg:col-span-5 space-y-6">
          <span class="text-xs text-brand-400 font-bold uppercase tracking-widest font-tech block">Asistente Operativo</span>
          <h2 class="text-3xl font-bold text-white font-tech leading-tight">El copiloto de tu equipo</h2>
          <p class="text-gray-400 text-sm sm:text-base leading-relaxed">
            Charik resuelve las dudas frecuentes sobre el uso del sistema directamente. Si un operario olvida cómo registrar un pedido de flor o necesita comprobar las existencias de flor, no necesita llamar a un supervisor: simplemente le pregunta a Charik.
          </p>
          
          <div class="space-y-4 pt-4 border-t border-white/[0.04]">
            <div class="flex items-start space-x-3">
              <div class="w-5 h-5 rounded-full bg-brand-500/10 text-brand-400 flex items-center justify-center shrink-0 mt-0.5">
                <CheckIcon class="w-3.5 h-3.5" />
              </div>
              <div>
                <h4 class="text-white text-xs sm:text-sm font-semibold font-tech">Integración con WhatsApp</h4>
                <p class="text-gray-400 text-xs mt-1">Disponible en el canal corporativo de WhatsApp de tu finca bajo autenticación segura.</p>
              </div>
            </div>
            <div class="flex items-start space-x-3">
              <div class="w-5 h-5 rounded-full bg-brand-500/10 text-brand-400 flex items-center justify-center shrink-0 mt-0.5">
                <CheckIcon class="w-3.5 h-3.5" />
              </div>
              <div>
                <h4 class="text-white text-xs sm:text-sm font-semibold font-tech">Entendimiento Agrícola</h4>
                <p class="text-gray-400 text-xs mt-1">Entiende términos locales como "tallos Explorer", "bonches", "mermas en mesa" y "guías de remisión del SRI".</p>
              </div>
            </div>
          </div>
        </div>

        <!-- High Fidelity Interactive Chat Simulator -->
        <div class="lg:col-span-7">
          <div class="rounded-2xl border border-white/[0.04] bg-dark-lighter/50 shadow-2xl glass overflow-hidden flex flex-col h-[520px]">
            
            <!-- Chat Header -->
            <div class="p-4 bg-dark/60 border-b border-white/[0.05] flex items-center justify-between">
              <div class="flex items-center space-x-3">
                <div class="w-9 h-9 rounded-lg bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center shadow-lg shadow-brand-500/10 shrink-0">
                  <CpuChipIcon class="w-5 h-5 text-white" />
                </div>
                <div class="flex flex-col">
                  <span class="text-white font-bold text-xs sm:text-sm font-tech leading-none">Charik IA</span>
                  <span class="text-[9px] text-brand-400 font-semibold mt-1 flex items-center">
                    <span class="w-1.5 h-1.5 rounded-full bg-brand-500 animate-pulse mr-1"></span>
                    Asistente en Línea
                  </span>
                </div>
              </div>
              <span class="text-[9px] text-gray-500 font-mono">Simulador VIS v1.4</span>
            </div>

            <!-- Messages Window -->
            <div class="flex-grow p-4 overflow-y-auto space-y-4 font-sans text-sm" ref="messagesContainer">
              <!-- Welcome message -->
              <div class="flex items-start space-x-3 max-w-[85%]">
                <div class="w-7 h-7 rounded-md bg-brand-500/10 border border-brand-500/20 text-brand-400 flex items-center justify-center shrink-0">
                  <CpuChipIcon class="w-4 h-4" />
                </div>
                <div class="p-3.5 rounded-2xl rounded-tl-none bg-white/[0.02] border border-white/[0.03] text-gray-300 leading-relaxed text-xs sm:text-sm">
                  Hola, soy **Charik**, tu asistente de Inteligencia Artificial para el sistema VIS. ¿En qué puedo ayudarte hoy en la finca? Puedes hacer clic en cualquiera de las consultas rápidas de abajo para ver cómo respondo.
                </div>
              </div>

              <!-- Message History (Dynamic) -->
              <div v-for="(msg, idx) in chatHistory" :key="idx" class="flex flex-col space-y-1">
                <!-- User Message -->
                <div v-if="msg.sender === 'user'" class="flex items-start space-x-3 justify-end max-w-[85%] ml-auto">
                  <div class="p-3.5 rounded-2xl rounded-tr-none bg-brand-500 text-white shadow-md shadow-brand-500/10 text-xs sm:text-sm leading-relaxed">
                    {{ msg.text }}
                  </div>
                </div>

                <!-- Charik Message -->
                <div v-else class="flex items-start space-x-3 max-w-[85%]">
                  <div class="w-7 h-7 rounded-md bg-brand-500/10 border border-brand-500/20 text-brand-400 flex items-center justify-center shrink-0">
                    <CpuChipIcon class="w-4 h-4" />
                  </div>
                  <div class="p-3.5 rounded-2xl rounded-tl-none bg-white/[0.02] border border-white/[0.03] text-gray-300 leading-relaxed text-xs sm:text-sm whitespace-pre-line">
                    {{ msg.text }}
                  </div>
                </div>
              </div>

              <!-- Typing Indicator -->
              <div v-if="isTyping" class="flex items-start space-x-3 max-w-[85%]">
                <div class="w-7 h-7 rounded-md bg-brand-500/10 border border-brand-500/20 text-brand-400 flex items-center justify-center shrink-0">
                  <CpuChipIcon class="w-4 h-4" />
                </div>
                <div class="p-3 rounded-2xl rounded-tl-none bg-white/[0.02] border border-white/[0.03] flex items-center space-x-1.5 py-3">
                  <span class="w-1.5 h-1.5 rounded-full bg-gray-500 animate-bounce" style="animation-delay: 0ms"></span>
                  <span class="w-1.5 h-1.5 rounded-full bg-gray-500 animate-bounce" style="animation-delay: 150ms"></span>
                  <span class="w-1.5 h-1.5 rounded-full bg-gray-500 animate-bounce" style="animation-delay: 300ms"></span>
                </div>
              </div>
            </div>

            <!-- Predefined Questions Suggestions Drawer -->
            <div class="p-4 bg-dark/40 border-t border-white/[0.05]">
              <span class="text-[10px] text-gray-500 uppercase tracking-widest font-semibold block mb-2">Preguntas Sugeridas:</span>
              <div class="flex flex-wrap gap-2">
                <button
                  v-for="(q, index) in suggestedQueries"
                  :key="index"
                  @click="askQuestion(q)"
                  :disabled="isTyping"
                  class="text-[11px] text-brand-400 hover:text-white bg-brand-500/5 hover:bg-brand-500/20 border border-brand-500/20 rounded-lg px-3 py-1.5 transition-all text-left disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {{ q.short }}
                </button>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>

    <!-- AI Security and Compliance Statement -->
    <section class="py-24 bg-dark-lighter/20 border-t border-white/[0.03]">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <span class="text-xs text-brand-400 font-bold uppercase tracking-widest font-tech block">Seguridad del Sistema</span>
        <h2 class="text-3xl font-bold text-white font-tech leading-tight">Privacidad y resguardo absoluto de tus datos</h2>
        <p class="text-gray-400 text-base sm:text-lg leading-relaxed">
          Los modelos de Charik IA se ejecutan de forma privada y encapsulada dentro de la infraestructura en la nube de tu propia florícola. Bajo ninguna circunstancia los datos de inventario, volúmenes de exportación o precios especiales por cliente son utilizados para entrenar modelos públicos externos, garantizando una confidencialidad del 100%.
        </p>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, nextTick } from 'vue'
import { SparklesIcon, CpuChipIcon, CheckIcon } from '@heroicons/vue/24/outline'

// SEO Meta
useSeoMeta({
  title: 'Charik IA Asistente Florícola | VIS',
  description: 'Conoce a Charik, el asistente de Inteligencia Artificial para el sistema florícola VIS. Simulación interactiva de consultas operativas de campo en vivo.',
  ogTitle: 'Charik IA - Inteligencia Artificial Agrícola',
  ogDescription: 'Asistencia en lenguaje natural para la administración y operación de florícolas.',
  ogImage: '/logo.png'
})

interface Message {
  sender: 'user' | 'charik'
  text: string
}

const isTyping = ref(false)
const chatHistory = reactive<Message[]>([])
const messagesContainer = ref<HTMLElement | null>(null)

const suggestedQueries = [
  {
    short: '¿Cómo registro merma?',
    full: '¿Cómo registro una merma de rosas Explorer en la mesa de clasificación?',
    response: `Para registrar una merma en postcosecha:
1. Ve a la pantalla táctil de **Postcosecha**.
2. Presiona el botón rojo **Registrar Merma**.
3. Selecciona la variedad (**Explorer**) y la causa (ej. Tallo Corto, Cabeza Rota).
4. Digita el número de tallos mermados y confirma con tu código de operario.`
  },
  {
    short: '¿Existencias de cartón Full?',
    full: '¿Cuánto cartón tipo Full tenemos disponible en bodega de empaque?',
    response: `Consultando base de datos de inventario...
Quedan **145 unidades** de cartón tipo Full en la Bodega Central. Esto cubre la proyección de despachos de las próximas 48 horas. Se ha generado una sugerencia de compra pre-aprobada por el sistema.`
  },
  {
    short: '¿Autorizar factura SRI?',
    full: '¿Cómo autorizo una factura proforma electrónica rechazada por el SRI?',
    response: `Si el SRI rechazó la factura electrónica:
1. Ve al módulo **Ventas de Exportación** -> **Comprobantes Electrónicos**.
2. Identifica la factura rechazada y verifica el código de error (ej. Firma Caducada, Error de Conexión).
3. Si el error es temporal, presiona el botón **Re-emitir Comprobante** para enviar nuevamente la firma XML.
4. Si persiste, comprueba la vigencia de tu archivo de firma electrónica (.p12) en Configuración.`
  },
  {
    short: '¿Proyección de San Valentín?',
    full: '¿Cuál es la proyección de cosecha calculada por la IA para San Valentín?',
    response: `Analizando curvas de temperatura de invernadero e histórico de floración...
Proyección estimada para el período del 15 de enero al 5 de febrero:
- **Total tallos proyectados:** 1.2M tallos (+6.8% vs año anterior).
- **Variedad Explorer (Roja):** 620,000 tallos (Pico estimado: 22 de enero).
- **Margen de error actual:** 7.4% (Conexión meteorológica activa y estable).`
  }
]

const scrollToBottom = async () => {
  await nextTick()
  if (messagesContainer.value) {
    messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight
  }
}

const askQuestion = (q: typeof suggestedQueries[0]) => {
  if (isTyping.value) return

  // 1. Add user query to chat history
  chatHistory.push({
    sender: 'user',
    text: q.full
  })
  scrollToBottom()

  // 2. Set typing state
  isTyping.value = true
  scrollToBottom()

  // 3. Simulate delay for AI thinking
  setTimeout(() => {
    isTyping.value = false
    chatHistory.push({
      sender: 'charik',
      text: q.response
    })
    scrollToBottom()
  }, 1800)
}
</script>
