<template>
  <NuxtLayout name="legal">
    <template #header>
      <h1 class="text-3xl sm:text-4xl font-extrabold text-white font-tech">Política de Cookies</h1>
      <p class="text-gray-400 text-sm mt-2">Última actualización: 28 de Junio, 2026</p>
    </template>

    <div class="space-y-6">
      <section class="space-y-3">
        <h2 class="text-xl font-bold text-white font-tech">1. ¿Qué son las Cookies?</h2>
        <p>
          Las cookies son pequeños archivos de texto que los sitios web almacenan en su navegador o dispositivo móvil al visitarlos. Permiten al sitio recordar información sobre su visita (como su preferencia de idioma y configuraciones de sesión) para mejorar su experiencia en futuras visitas.
        </p>
      </section>

      <section class="space-y-3">
        <h2 class="text-xl font-bold text-white font-tech">2. Tipos de Cookies que Utilizamos</h2>
        <p>
          En este sitio web corporativo utilizamos dos tipos de cookies esenciales:
        </p>
        <ul class="list-disc list-inside space-y-2 text-gray-300 ml-4">
          <li><strong>Cookies Técnicas (Estrictamente Necesarias):</strong> Son esenciales para el correcto funcionamiento de la página web. Permiten la navegación, el envío seguro de formularios de contacto y la precarga de datos del menú.</li>
          <li><strong>Cookies de Rendimiento y Analítica (Opcionales):</strong> Si usted lo acepta, recopilamos información estadística anónima mediante Google Analytics o Cloudflare Web Analytics sobre las páginas más visitadas y los flujos de clics, con el único fin de optimizar el rendimiento del sitio y mejorar el posicionamiento SEO.</li>
        </ul>
      </section>

      <section class="space-y-3">
        <h2 class="text-xl font-bold text-white font-tech">3. Desactivación de Cookies</h2>
        <p>
          Usted puede bloquear, desactivar o eliminar las cookies en cualquier momento configurando las preferencias de su navegador de internet (Chrome, Firefox, Safari o Microsoft Edge). Sin embargo, tenga en cuenta que si desactiva las cookies esenciales, algunas funciones o formularios del sitio web podrían no comportarse de forma óptima.
        </p>
      </section>
    </div>
  </NuxtLayout>
</template>

<script setup lang="ts">
// Page head and SEO setup
useHead({
  title: 'Política de Cookies | VIS Tecnología & Desarrollo',
  meta: [
    { name: 'description', content: 'Detalle sobre las cookies técnicas y analíticas utilizadas en el sitio web de VIS Tecnología & Desarrollo.' }
  ]
})
</script>
