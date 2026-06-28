<template>
  <NuxtLayout name="legal">
    <template #header>
      <h1 class="text-3xl sm:text-4xl font-extrabold text-white font-tech">Política de Privacidad</h1>
      <p class="text-gray-400 text-sm mt-2">Última actualización: 28 de Junio, 2026</p>
    </template>

    <div class="space-y-6">
      <section class="space-y-3">
        <h2 class="text-xl font-bold text-white font-tech">1. Introducción</h2>
        <p>
          En **VIS Tecnología & Desarrollo** (en adelante, "la Empresa"), nos tomamos muy en serio la privacidad y seguridad de sus datos personales. Esta Política de Privacidad describe cómo recopilamos, utilizamos, almacenamos y protegemos la información personal y operativa que usted proporciona al utilizar nuestro sitio web oficial, nuestro software de gestión florícola y nuestros canales de soporte asociados (incluida la API de WhatsApp Business).
        </p>
      </section>

      <section class="space-y-3">
        <h2 class="text-xl font-bold text-white font-tech">2. Información que Recopilamos</h2>
        <p>
          Recopilamos información personal básica únicamente cuando es proporcionada de forma voluntaria a través de nuestros formularios de contacto, solicitudes de demostración y canales de soporte directo:
        </p>
        <ul class="list-disc list-inside space-y-2 text-gray-300 ml-4">
          <li><strong>Datos de Identificación:</strong> Nombre completo, dirección de correo electrónico, número de teléfono y/o WhatsApp.</li>
          <li><strong>Datos de la Finca:</strong> Nombre de la empresa o florícola, ciudad de operación y número estimado de hectáreas (proporcionado voluntariamente).</li>
          <li><strong>Datos Operativos del Software:</strong> Información ingresada de forma privada por los clientes en sus bases de datos específicas para la gestión de la postcosecha, producción e inventarios (con estricto acuerdo de confidencialidad).</li>
        </ul>
      </section>

      <section class="space-y-3">
        <h2 class="text-xl font-bold text-white font-tech">3. Uso de la Información</h2>
        <p>
          Utilizamos la información recopilada para las siguientes finalidades legítimas:
        </p>
        <ul class="list-disc list-inside space-y-2 text-gray-300 ml-4">
          <li>Agendar, coordinar e implementar demostraciones presenciales u online del software en su finca florícola.</li>
          <li>Enviar cotizaciones formales de licenciamiento de software y servicios de acompañamiento técnico.</li>
          <li>Proveer soporte prioritario 24/7 y asistencia remota para resolver incidencias de exportación.</li>
          <li>Cumplir con las normativas locales vigentes de facturación electrónica en integración oficial con el SRI.</li>
        </ul>
      </section>

      <section class="space-y-3">
        <h2 class="text-xl font-bold text-white font-tech">4. Cumplimiento con la Plataforma de WhatsApp Business</h2>
        <p>
          Nuestras integraciones a través de la API oficial de WhatsApp Cloud cumplen plenamente con las políticas de uso y tratamiento de datos exigidas por Meta. La información enviada por los usuarios mediante el chat (consultas sobre inventarios, notificaciones automáticas) se procesa bajo estrictos parámetros de seguridad lógica y no se comparte con terceros con fines publicitarios.
        </p>
      </section>

      <section class="space-y-3">
        <h2 class="text-xl font-bold text-white font-tech">5. Derechos del Usuario (ARCO)</h2>
        <p>
          Usted tiene derecho a Acceder, Rectificar, Cancelar u Oponerse al tratamiento de sus datos personales. Si desea ejercer estos derechos o solicitar la eliminación total de su registro de nuestra base de datos comercial, puede visitar nuestra página de <NuxtLink to="/eliminacion-datos" class="text-brand-400 hover:text-brand-300 font-semibold underline">Solicitud de Eliminación de Datos</NuxtLink> o enviarnos un correo electrónico directo a <a :href="`mailto:${CONTACT_INFO.email}`" class="text-brand-400 hover:text-brand-300 underline">{{ CONTACT_INFO.email }}</a>.
        </p>
      </section>

      <section class="space-y-3">
        <h2 class="text-xl font-bold text-white font-tech">6. Cambios en la Política</h2>
        <p>
          Nos reservamos el derecho de modificar esta Política de Privacidad en cualquier momento para adaptarla a reformas legales o novedades técnicas de Meta/SRI. Le recomendamos revisar este enlace periódicamente.
        </p>
      </section>
    </div>
  </NuxtLayout>
</template>

<script setup lang="ts">
import { CONTACT_INFO } from '~/utils/constants'

// Page head and SEO setup
useHead({
  title: 'Política de Privacidad | VIS Tecnología & Desarrollo',
  meta: [
    { name: 'description', content: 'Detalle de la Política de Privacidad de VIS. Tratamiento y resguardo de datos en cumplimiento con Meta, SRI y legislación de Ecuador.' }
  ]
})
</script>
