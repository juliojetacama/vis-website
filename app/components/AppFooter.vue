<template>
  <footer class="bg-dark-lighter border-t border-white/[0.03] pt-16 pb-8 relative overflow-hidden">
    <!-- Subtle glow effects -->
    <div class="absolute bottom-0 right-0 w-80 h-80 bg-brand-500/5 rounded-full blur-[100px] pointer-events-none"></div>
    <div class="absolute top-0 left-0 w-80 h-80 bg-brand-600/3 rounded-full blur-[100px] pointer-events-none"></div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
        
        <!-- Company Info Column -->
        <div class="space-y-4">
          <NuxtLink to="/" class="flex items-center space-x-3 group">
            <div class="w-8 h-8 flex items-center justify-center rounded-lg bg-dark border border-white/5 overflow-hidden">
              <img src="/logo.png" alt="VIS Logo" class="w-full h-full object-cover" />
            </div>
            <span class="text-white font-bold text-base tracking-tight font-tech">VIS <span class="text-brand-500 text-xs">Tecnología</span></span>
          </NuxtLink>
          <p class="text-gray-400 text-sm leading-relaxed">
            Soluciones tecnológicas avanzadas diseñadas para optimizar y automatizar los procesos operativos y administrativos de las florícolas de exportación en Ecuador.
          </p>         
        </div>

        <!-- Sitemap Quick Links Column -->
        <div>
          <h3 class="text-white font-semibold text-sm tracking-wider uppercase mb-5 font-tech">Navegación</h3>
          <div class="grid grid-cols-2 gap-2">
            <ul class="space-y-3">
              <li v-for="link in navLinks.slice(0, 4)" :key="link.path">
                <NuxtLink :to="link.path" class="text-gray-400 hover:text-brand-400 text-xs sm:text-sm transition-colors duration-200 flex items-center group">
                  <span class="w-1.5 h-1.5 rounded-full bg-brand-500/40 mr-2 group-hover:bg-brand-400 group-hover:scale-120 transition-all duration-200"></span>
                  {{ link.name }}
                </NuxtLink>
              </li>
            </ul>
            <ul class="space-y-3">
              <li v-for="link in navLinks.slice(4)" :key="link.path">
                <NuxtLink :to="link.path" class="text-gray-400 hover:text-brand-400 text-xs sm:text-sm transition-colors duration-200 flex items-center group">
                  <span class="w-1.5 h-1.5 rounded-full bg-brand-500/40 mr-2 group-hover:bg-brand-400 group-hover:scale-120 transition-all duration-200"></span>
                  {{ link.name }}
                </NuxtLink>
              </li>
            </ul>
          </div>
        </div>

        <!-- Contact Column -->
        <div>
          <h3 class="text-white font-semibold text-sm tracking-wider uppercase mb-5 font-tech">Contacto</h3>
          <ul class="space-y-4">
            <li class="flex items-start space-x-3 text-sm">
              <MapPinIcon class="w-5 h-5 text-brand-500 shrink-0 mt-0.5" />
              <span class="text-gray-400 leading-normal">
                {{ CONTACT_INFO.address }}, {{ CONTACT_INFO.city }}
              </span>
            </li>
            <li class="flex items-center space-x-3 text-sm">
              <EnvelopeIcon class="w-5 h-5 text-brand-500 shrink-0" />
              <a :href="`mailto:${CONTACT_INFO.email}`" class="text-gray-400 hover:text-brand-400 transition-colors">
                {{ CONTACT_INFO.email }}
              </a>
            </li>
            <li class="flex items-center space-x-3 text-sm">
              <PhoneIcon class="w-5 h-5 text-brand-500 shrink-0" />
              <a :href="`tel:${CONTACT_INFO.phone}`" class="text-gray-400 hover:text-brand-400 transition-colors">
                {{ CONTACT_INFO.phoneFormatted }}
              </a>
            </li>
          </ul>
        </div>

        <!-- Trust & Meta Compliance Column -->
        <div>
          <h3 class="text-white font-semibold text-sm tracking-wider uppercase mb-5 font-tech">Soporte y Legal</h3>
          <ul class="space-y-3">
            <li v-for="link in legalLinks" :key="link.path">
              <NuxtLink :to="link.path" class="text-gray-400 hover:text-brand-400 text-sm transition-colors duration-200 block">
                {{ link.name }}
              </NuxtLink>
            </li>
          </ul>      
        </div>

      </div>

      <!-- Divider -->
      <div class="border-t border-white/[0.04] pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500">
        <p>&copy; {{ currentYear }} VIS Tecnología & Desarrollo. Todos los derechos reservados. Quito, Ecuador.</p>
        <p class="mt-2 sm:mt-0 flex items-center space-x-1">
          <span>Desarrollado con</span>
          <HeartIcon class="w-3.5 h-3.5 text-brand-500 animate-pulse" />
          <span>para el sector florícola de exportación.</span>
        </p>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { CONTACT_INFO } from '~/utils/constants'
import { ref, defineComponent, h } from 'vue'
import { 
  MapPinIcon, 
  EnvelopeIcon, 
  PhoneIcon,
  HeartIcon
} from '@heroicons/vue/24/outline'

const currentYear = new Date().getFullYear()

const navLinks = [
  { name: 'Inicio', path: '/' },
  { name: 'Nosotros', path: '/nosotros' },
  { name: 'Soluciones', path: '/soluciones' },
  { name: 'Charik IA', path: '/charik' },
  { name: 'Blog', path: '/blog' },
  { name: 'Soporte', path: '/soporte' },
  { name: 'Contacto', path: '/contacto' }
]

const legalLinks = [
  { name: 'Política de Privacidad', path: '/politica-privacidad' },
  { name: 'Términos y Condiciones', path: '/terminos-condiciones' },
  { name: 'Política de Cookies', path: '/politica-cookies' },
  { name: 'Eliminación de Datos', path: '/eliminacion-datos' }
]

// Simple inline custom svg components for social icons to look premium without loading heavy packages
const FacebookIcon = defineComponent({
  render() {
    return h('svg', { xmlns: 'http://www.w3.org/2000/svg', fill: 'currentColor', viewBox: '0 0 24 24', class: 'w-5 h-5' }, [
      h('path', { d: 'M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z' })
    ])
  }
})

const LinkedinIcon = defineComponent({
  render() {
    return h('svg', { xmlns: 'http://www.w3.org/2000/svg', fill: 'currentColor', viewBox: '0 0 24 24', class: 'w-5 h-5' }, [
      h('path', { d: 'M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z' })
    ])
  }
})

const TwitterIcon = defineComponent({
  render() {
    return h('svg', { xmlns: 'http://www.w3.org/2000/svg', fill: 'currentColor', viewBox: '0 0 24 24', class: 'w-5 h-5' }, [
      h('path', { d: 'M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z' })
    ])
  }
})

const InstagramIcon = defineComponent({
  render() {
    return h('svg', { xmlns: 'http://www.w3.org/2000/svg', fill: 'currentColor', viewBox: '0 0 24 24', class: 'w-5 h-5' }, [
      h('path', { d: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z' })
    ])
  }
})

const socialLinks = [
  { name: 'Facebook', url: CONTACT_INFO.facebook, icon: FacebookIcon },
  { name: 'LinkedIn', url: CONTACT_INFO.linkedin, icon: LinkedinIcon },
  { name: 'Twitter', url: CONTACT_INFO.twitter, icon: TwitterIcon },
  { name: 'Instagram', url: CONTACT_INFO.instagram, icon: InstagramIcon }
]
</script>
