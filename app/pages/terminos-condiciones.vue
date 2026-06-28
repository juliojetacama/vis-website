<template>
  <NuxtLayout name="legal">
    <template #header>
      <h1 class="text-3xl sm:text-4xl font-extrabold text-white font-tech">Términos y Condiciones de Uso</h1>
      <p class="text-gray-400 text-sm mt-2">Última actualización: 28 de Junio, 2026</p>
    </template>

    <div class="space-y-6">
      <section class="space-y-3">
        <h2 class="text-xl font-bold text-white font-tech">1. Aceptación de los Términos</h2>
        <p>
          Al acceder y utilizar este sitio web, sus formularios de contacto, sus asistentes virtuales o el software bajo licencia provisto por **VIS Tecnología & Desarrollo**, usted acepta regirse por los presentes Términos y Condiciones de Uso. Si no está de acuerdo con alguno de estos términos, debe abstenerse de utilizar nuestros canales digitales y servicios.
        </p>
      </section>

      <section class="space-y-3">
        <h2 class="text-xl font-bold text-white font-tech">2. Licenciamiento de Software y Uso Aceptable</h2>
        <p>
          El software desarrollado por la Empresa se distribuye bajo un modelo de Software como Servicio (SaaS) mediante un contrato comercial privado firmado individualmente con cada empresa florícola.
        </p>
        <ul class="list-disc list-inside space-y-2 text-gray-300 ml-4">
          <li><strong>Uso Autorizado:</strong> Las credenciales de acceso al sistema (usuarios y contraseñas) son de carácter personal e intransferible. El cliente es enteramente responsable de la confidencialidad de sus accesos y de definir las políticas internas de permisos.</li>
          <li><strong>Restricciones de Uso:</strong> Queda estrictamente prohibido intentar realizar ingeniería inversa, hackear, comprometer la integridad de la base de datos o utilizar el sistema de forma maliciosa para desviar información comercial de la finca hacia competidores.</li>
        </ul>
      </section>

      <section class="space-y-3">
        <h2 class="text-xl font-bold text-white font-tech">3. Responsabilidad sobre la Integración del SRI</h2>
        <p>
          El módulo de integración con el Servicio de Rentas Internas (SRI) de Ecuador procesa facturas y retenciones electrónicas utilizando la clave de firma digital del propio cliente.
        </p>
        <p>
          La Empresa garantiza la conectividad técnica del canal y la actualización ante cambios tributarios del SRI. Sin embargo, la veracidad de la información fiscal transmitida, el correcto cálculo de retenciones y la validez legal del emisor son responsabilidad exclusiva del cliente.
        </p>
      </section>

      <section class="space-y-3">
        <h2 class="text-xl font-bold text-white font-tech">4. Garantía y Disponibilidad</h2>
        <p>
          La Empresa implementa esquemas de respaldo (backups) diarios y arquitecturas multinube (con CDNs en Cloudflare) para garantizar una disponibilidad del sistema del **99.9% (SLA)**. No nos hacemos responsables por caídas prolongadas de la red de internet física interna del cliente dentro del invernadero o campo, aunque el software cuente con capacidades offline de sincronización diferida.
        </p>
      </section>

      <section class="space-y-3">
        <h2 class="text-xl font-bold text-white font-tech">5. Jurisdicción Local</h2>
        <p>
          Cualquier controversia relacionada con los presentes términos se regirá por las leyes vigentes de la República del Ecuador, sometiéndose a la competencia de los tribunales de la ciudad de Quito.
        </p>
      </section>
    </div>
  </NuxtLayout>
</template>

<script setup lang="ts">
// Page head and SEO setup
useHead({
  title: 'Términos y Condiciones | VIS Tecnología & Desarrollo',
  meta: [
    { name: 'description', content: 'Términos y Condiciones de Uso del software y los servicios corporativos de VIS para empresas agrícolas florícolas.' }
  ]
})
</script>
