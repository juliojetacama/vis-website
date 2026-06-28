<template>
  <div>
    <!-- Hero Header -->
    <section class="relative py-20 bg-dark-lighter/40 overflow-hidden border-b border-white/[0.03]">
      <div class="absolute inset-0 bg-gradient-to-b from-brand-500/5 to-transparent pointer-events-none"></div>
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
        <div class="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-xs font-semibold uppercase tracking-wider mb-2">
          <span>Sobre Nosotros</span>
        </div>
        <h1 class="text-4xl sm:text-5xl font-extrabold text-white tracking-tight font-tech">
          Impulsando la Floricultura con Tecnología
        </h1>
        <p class="text-gray-400 text-base sm:text-lg max-w-3xl mx-auto leading-relaxed">
          Conoce la historia, los valores y el compromiso de VIS Tecnología & Desarrollo con el sector agroexportador de flores en Ecuador.
        </p>
      </div>
    </section>

    <!-- Mission & Vision -->
    <section class="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
        <!-- Mission -->
        <UiCard class="flex flex-col justify-between space-y-6">
          <div class="space-y-4">
            <div class="w-12 h-12 rounded-xl bg-brand-500/10 border border-brand-500/20 text-brand-400 flex items-center justify-center">
              <SparklesIcon class="w-6 h-6" />
            </div>
            <h2 class="text-2xl font-bold text-white font-tech">Nuestra Misión</h2>
            <p class="text-gray-400 text-base leading-relaxed">
              Ayudar a las empresas florícolas a tomar mejores decisiones y aumentar su productividad mediante tecnología moderna. Transformamos la experiencia de fincas en datos de alta precisión para consolidar operaciones eficientes y rentables.
            </p>
          </div>
          <div class="pt-4 border-t border-white/[0.03]">
            <span class="text-xs text-brand-400 font-bold uppercase tracking-wider font-tech">Productividad • Inteligencia • Crecimiento</span>
          </div>
        </UiCard>

        <!-- Vision -->
        <UiCard class="flex flex-col justify-between space-y-6">
          <div class="space-y-4">
            <div class="w-12 h-12 rounded-xl bg-sky-500/10 border border-sky-500/20 text-sky-400 flex items-center justify-center">
              <EyeIcon class="w-6 h-6" />
            </div>
            <h2 class="text-2xl font-bold text-white font-tech">Nuestra Visión</h2>
            <p class="text-gray-400 text-base leading-relaxed">
              Ser el aliado tecnológico referente y líder del sector florícola de exportación en Ecuador, impulsando la transformación digital de las fincas y aportando competitividad a las flores ecuatorianas en el mercado global.
            </p>
          </div>
          <div class="pt-4 border-t border-white/[0.03]">
            <span class="text-xs text-sky-400 font-bold uppercase tracking-wider font-tech">Innovación • Liderazgo • Competitividad</span>
          </div>
        </UiCard>
      </div>
    </section>

    <!-- History / Origin with Real Family Greenhouse Image -->
    <section class="py-24 bg-dark-lighter/20 border-t border-b border-white/[0.03]">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <!-- History content -->
          <div class="lg:col-span-7 space-y-6">
            <span class="text-xs text-brand-400 font-bold uppercase tracking-widest font-tech block">Nuestra Trayectoria</span>
            <h2 class="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-tech">
              Nacidos en el corazón de la producción agrícola
            </h2>
            <p class="text-gray-400 text-sm sm:text-base leading-relaxed">
              VIS Tecnología & Desarrollo nació al identificar las brechas operativas en las fincas de Cayambe, Tabacundo y Cotopaxi. Tradicionalmente, la administración de la floricultura dependía de registros manuales en papel expuestos a pérdida de información y retrasos críticos que impedían reaccionar ante reclamos de calidad o mermas inesperadas.
            </p>
            <p class="text-gray-400 text-sm sm:text-base leading-relaxed">
              Decidimos crear una solución nativa, robusta y accesible que entienda de verdad el lenguaje florícola: variedades, grados de longitud, armado de bonches, mermas de clasificación y las rigurosas exigencias de los vuelos de carga internacionales. Hoy en día, ayudamos a múltiples fincas en Ecuador a digitalizar su cadena completa, desde la cosecha hasta la facturación electrónica oficial del SRI.
            </p>
          </div>

          <!-- Real Image: Family in Greenhouse -->
          <div class="lg:col-span-5">
            <div class="relative p-3 rounded-2xl bg-white/[0.01] border border-white/[0.04] shadow-xl glass overflow-hidden">
              <div class="aspect-[3/4] w-full rounded-xl overflow-hidden bg-dark">
                <img src="/familia-invernadero.jpg" alt="Familia floricultora en invernadero de Ecuador" class="w-full h-full object-cover" />
              </div>
              <p class="text-gray-500 text-[10px] text-center mt-2.5">Familias productoras de rosas en invernadero, el motor de la exportación ecuatoriana.</p>
            </div>
          </div>

        </div>
      </div>
    </section>

    <!-- Company Values -->
    <section class="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <UiSectionHeader 
        tag="Valores Corporativos" 
        title="Los pilares de nuestro trabajo diario"
        description="Nos guían principios éticos y operativos sólidos para asegurar la máxima calidad del software y una excelente relación comercial con cada florícola."
      />
      
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div v-for="val in values" :key="val.title" class="p-6 rounded-2xl bg-white/[0.01] border border-white/[0.03] space-y-3">
          <div class="w-10 h-10 rounded-lg bg-brand-500/10 border border-brand-500/20 text-brand-400 flex items-center justify-center">
            <component :is="val.icon" class="w-5 h-5" />
          </div>
          <h3 class="text-white font-bold text-lg font-tech">{{ val.title }}</h3>
          <p class="text-gray-400 text-sm leading-relaxed">{{ val.desc }}</p>
        </div>
      </div>
    </section>

    <!-- Commitment to the Flower Sector with Real Team/Nycol Roses Photo -->
    <section class="py-24 bg-dark-lighter/40 border-t border-white/[0.03]">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <!-- Real Image: Group Photo at Nycol Roses -->
          <div class="lg:col-span-5 order-2 lg:order-1">
            <div class="rounded-2xl border border-white/[0.04] bg-dark-lighter p-3 shadow-xl glass">
              <div class="aspect-[3/4] w-full rounded-xl overflow-hidden bg-dark">
                <img src="/finca-equipo-nycol.jpg" alt="Visita técnica de soporte al equipo de Nycol Roses" class="w-full h-full object-cover" />
              </div>
              <p class="text-gray-500 text-[10px] text-center mt-2.5">Visita de asistencia de VIS al equipo técnico de Nycol Roses.</p>
            </div>
          </div>

          <!-- Text Commitment -->
          <div class="lg:col-span-7 space-y-6 order-1 lg:order-2">
            <span class="text-xs text-brand-400 font-bold uppercase tracking-widest font-tech block">Nuestro Compromiso</span>
            <h2 class="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-tech">
              Apoyando al floricultor ecuatoriano en el campo
            </h2>
            <p class="text-gray-400 text-sm sm:text-base leading-relaxed">
              No somos un equipo de software de oficina. Creemos firmemente que el mejor código se escribe entendiendo el frío de la postcosecha, la humedad del invernadero y la velocidad requerida en el empaque. Por eso nos comprometemos a realizar visitas técnicas y a brindar una capacitación empática y paciente a todo el personal operativo de tu finca.
            </p>
            <div class="pt-2">
              <UiButton to="/contacto" variant="primary" size="md">
                Hablar con un asesor
              </UiButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { 
  SparklesIcon, 
  EyeIcon, 
  CpuChipIcon, 
  ShieldCheckIcon, 
  UserGroupIcon, 
  AcademicCapIcon 
} from '@heroicons/vue/24/outline'

// SEO Meta configuration
useSeoMeta({
  title: 'Nosotros | VIS Tecnología & Desarrollo',
  description: 'Conoce la historia, misión, visión y los valores de VIS. Tecnología enfocada en el éxito y la optimización del sector florícola de exportación en Ecuador.',
  ogTitle: 'Sobre Nosotros - VIS Tecnología & Desarrollo',
  ogDescription: 'Aliados tecnológicos en la transformación digital agrícola en Cayambe, Tabacundo y Cotopaxi.',
  ogImage: '/logo.png'
})

const values = [
  { title: 'Innovación Práctica', desc: 'Creamos soluciones basadas en problemas reales de las fincas agrícolas, no en teorías abstractas.', icon: CpuChipIcon },
  { title: 'Confiabilidad', desc: 'Resguardamos la información comercial e inventarios con altos estándares de seguridad física y lógica.', icon: ShieldCheckIcon },
  { title: 'Soporte Cercano', desc: 'Acompañamos a tu equipo en el campo con visitas técnicas periódicas e inducción constante.', icon: UserGroupIcon },
  { title: 'Excelencia Educativa', desc: 'Creemos que empoderar al operario mediante herramientas fáciles de usar es el motor del cambio.', icon: AcademicCapIcon }
]
</script>
