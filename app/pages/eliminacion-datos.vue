<template>
  <NuxtLayout name="legal">
    <template #header>
      <h1 class="text-3xl sm:text-4xl font-extrabold text-white font-tech">Solicitud de Eliminación de Datos del Usuario</h1>
      <p class="text-gray-400 text-sm mt-2">Última actualización: 28 de Junio, 2026</p>
    </template>

    <div class="space-y-6">
      <section class="space-y-3">
        <h2 class="text-xl font-bold text-white font-tech">Cumplimiento con Meta y WhatsApp Cloud API</h2>
        <p>
          En **VIS Tecnología & Desarrollo**, de conformidad con las políticas oficiales de Meta Platform para desarrolladores y las leyes locales de protección de datos personales de Ecuador, facilitamos a todos los usuarios del canal oficial de WhatsApp y de nuestro sitio web la capacidad de solicitar la eliminación definitiva y permanente de toda su información de contacto y registros de chat de nuestras bases de datos activas.
        </p>
      </section>

      <section class="space-y-3">
        <h2 class="text-xl font-bold text-white font-tech">Cómo Solicitar la Eliminación de sus Datos</h2>
        <p>
          Usted puede ejercer su derecho de supresión y eliminación de datos a través de dos mecanismos sencillos:
        </p>
        
        <div class="my-6 p-6 rounded-2xl bg-white/[0.01] border border-white/[0.04] space-y-4">
          <h3 class="text-white font-bold text-base font-tech">Método 1: Solicitud por Correo Electrónico (Recomendado)</h3>
          <p class="text-gray-400 text-sm">
            Envíe un correo electrónico formal a nuestra área de seguridad de datos:
          </p>
          <div class="p-3 bg-dark rounded-lg text-xs sm:text-sm font-mono text-brand-400 select-all inline-block">
            {{ CONTACT_INFO.email }}
          </div>
          <p class="text-gray-400 text-xs mt-1">
            <strong>Asunto requerido:</strong> Solicitud de Eliminación de Datos Personales
          </p>
          <p class="text-gray-400 text-xs">
            <strong>Detalles a incluir:</strong> Nombre completo, número de WhatsApp/teléfono registrado y el motivo de su solicitud (ej. "Retiro de consentimiento comercial").
          </p>
        </div>

        <div class="my-6 p-6 rounded-2xl bg-white/[0.01] border border-white/[0.04] space-y-2">
          <h3 class="text-white font-bold text-base font-tech">Método 2: Mensaje de Chat Directo</h3>
          <p class="text-gray-400 text-sm">
            Puede enviar la palabra clave <code class="text-brand-400 bg-white/5 px-2 py-0.5 rounded font-mono font-bold">#ELIMINARDATOS</code> directamente a nuestro canal verificado de WhatsApp de VIS. El asistente automatizado detendrá los envíos de reportes y transferirá su ticket a un agente de seguridad para procesar el borrado manual inmediato.
          </p>
        </div>
      </section>

      <section class="space-y-3">
        <h2 class="text-xl font-bold text-white font-tech">Plazos y Procedimiento de Eliminación</h2>
        <p>
          Una vez recibida y confirmada su solicitud a través de cualquiera de los canales autorizados:
        </p>
        <ul class="list-disc list-inside space-y-2 text-gray-300 ml-4">
          <li><strong>Procesamiento:</strong> Procederemos a dar de baja definitiva sus datos de todos los registros comerciales, listas de correo electrónico de marketing y registros de conversación en un plazo no mayor a **5 días laborables**.</li>
          <li><strong>Confirmación:</strong> Le enviaremos un correo de confirmación de eliminación exitosa una vez completado el proceso.</li>
          <li><strong>Excepciones legales:</strong> Tenga en cuenta que no podremos eliminar registros asociados a transacciones y facturas electrónicas ya emitidas y validadas con el SRI, debido a obligaciones legales de retención contable tributaria vigentes en Ecuador.</li>
        </ul>
      </section>
    </div>
  </NuxtLayout>
</template>

<script setup lang="ts">
import { CONTACT_INFO } from '~/utils/constants'

// Page head and SEO setup
useHead({
  title: 'Eliminación de Datos | VIS Tecnología & Desarrollo',
  meta: [
    { name: 'description', content: 'Formulario e instrucciones oficiales para solicitar la eliminación de datos de usuario de acuerdo con las políticas de Meta y WhatsApp Cloud API.' }
  ]
})
</script>
