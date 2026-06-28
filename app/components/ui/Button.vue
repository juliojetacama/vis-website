<template>
  <component
    :is="componentType"
    v-bind="bindingProps"
    class="inline-flex items-center justify-center font-medium rounded-xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-dark focus:ring-brand-500 disabled:opacity-50 disabled:cursor-not-allowed group cursor-pointer"
    :class="[
      variantClasses[variant],
      sizeClasses[size],
      customClass
    ]"
  >
    <!-- Left Icon -->
    <span v-if="$slots.iconLeft" class="mr-2 -ml-1 transition-transform duration-300 group-hover:scale-110">
      <slot name="iconLeft" />
    </span>
    
    <!-- Text -->
    <span>
      <slot />
    </span>

    <!-- Right Icon -->
    <span v-if="$slots.iconRight" class="ml-2 -mr-1 transition-transform duration-300 group-hover:translate-x-0.5">
      <slot name="iconRight" />
    </span>
  </component>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { NuxtLink } from '#components'

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'whatsapp' | 'danger'
type ButtonSize = 'sm' | 'md' | 'lg'

const props = withDefaults(defineProps<{
  to?: string
  href?: string
  variant?: ButtonVariant
  size?: ButtonSize
  customClass?: string
  type?: 'button' | 'submit' | 'reset'
}>(), {
  variant: 'primary',
  size: 'md',
  type: 'button',
  customClass: ''
})

const componentType = computed(() => {
  if (props.to) return NuxtLink
  if (props.href) return 'a'
  return 'button'
})

const bindingProps = computed(() => {
  if (props.to) {
    return { to: props.to }
  }
  if (props.href) {
    return {
      href: props.href,
      target: '_blank',
      rel: 'noopener noreferrer'
    }
  }
  return { type: props.type }
})

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-brand-500 hover:bg-brand-600 text-white shadow-md shadow-brand-500/20 hover:shadow-brand-500/30 border border-brand-400/20 active:scale-98',
  secondary: 'bg-white/[0.04] hover:bg-white/[0.08] text-white border border-white/[0.06] hover:border-white/[0.1] active:scale-98',
  outline: 'bg-transparent border border-brand-500/40 hover:border-brand-500 text-brand-400 hover:text-white hover:bg-brand-500/10 active:scale-98',
  ghost: 'bg-transparent hover:bg-white/[0.04] text-gray-300 hover:text-white',
  whatsapp: 'bg-[#128C7E] hover:bg-[#075E54] text-white shadow-md shadow-emerald-800/20 active:scale-98',
  danger: 'bg-red-600 hover:bg-red-700 text-white shadow-md shadow-red-900/20 active:scale-98'
}

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-3.5 py-1.5 text-xs',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-7 py-3.5 text-base'
}
</script>
