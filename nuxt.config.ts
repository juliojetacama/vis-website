// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  modules: ['@nuxtjs/tailwindcss'],
  
  css: ['~/assets/css/main.css'],

  nitro: {
    preset: 'cloudflare-pages',
    prerender: {
      routes: [
        '/',
        '/nosotros',
        '/soluciones',
        '/soporte',
        '/charik',
        '/blog',
        '/blog/seis-anos-digitalizando-campo-historia-trayectoria-vis-floricolas-ecuador',
        '/blog/como-proyectar-produccion-floricolas-inteligencia-artificial',
        '/blog/clave-trazabilidad-cumplimiento-certificaciones-exportacion-flores',
        '/blog/reduccion-costos-empaque-flores-control-inventario-materiales',
        '/contacto',
        '/politica-privacidad',
        '/terminos-condiciones',
        '/politica-cookies',
        '/eliminacion-datos'
      ]
    }
  },

  app: {
    head: {
      htmlAttrs: {
        lang: 'es'
      },
      title: 'VIS Tecnología & Desarrollo | Software para Florícolas de Exportación',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Desarrollo de software especializado para empresas florícolas de exportación en Ecuador. Soluciones tecnológicas con inteligencia artificial y automatización.' },
        { name: 'format-detection', content: 'telephone=no' },
        
        // Open Graph / Facebook
        { property: 'og:type', content: 'website' },
        { property: 'og:title', content: 'VIS Tecnología & Desarrollo | Software Florícola' },
        { property: 'og:description', content: 'Automatización, IA y análisis de información para optimizar los procesos de exportación de flores en Ecuador.' },
        { property: 'og:image', content: '/logo.png' },
        
        // Twitter
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: 'VIS Tecnología & Desarrollo' },
        { name: 'twitter:description', content: 'Software especializado en la optimización de procesos operativos y administrativos de florícolas.' },
        { name: 'twitter:image', content: '/logo.png' }
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'manifest', href: '/site.webmanifest' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { 
          rel: 'stylesheet', 
          href: 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Outfit:wght@300;400;500;600;700;800&display=swap' 
        }
      ]
    },
    pageTransition: { name: 'page', mode: 'out-in' }
  }
})