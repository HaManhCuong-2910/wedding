import type { DirectiveBinding } from 'vue'

type RevealVariant = 'up' | 'left' | 'right' | 'scale' | 'curtain'

interface RevealOptions {
  variant?: RevealVariant
  delay?: number
}

const VALID_VARIANTS: RevealVariant[] = ['up', 'left', 'right', 'scale', 'curtain']

let sharedObserver: IntersectionObserver | null = null

function revealElement(el: HTMLElement) {
  el.classList.remove('reveal-pending')
  el.classList.add('is-revealed')
  sharedObserver?.unobserve(el)
}

function getSharedObserver(): IntersectionObserver | null {
  if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
    return null
  }
  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            revealElement(entry.target as HTMLElement)
          }
        }
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px 60px 0px',
      },
    )
  }
  return sharedObserver
}

function resolveOptions(binding: DirectiveBinding<RevealOptions | RevealVariant | undefined>) {
  if (typeof binding.value === 'string' && VALID_VARIANTS.includes(binding.value)) {
    return { variant: binding.value, delay: 0 }
  }
  const value = typeof binding.value === 'object' && binding.value ? binding.value : {}
  return {
    variant: value.variant && VALID_VARIANTS.includes(value.variant) ? value.variant : 'up',
    delay: typeof value.delay === 'number' ? value.delay : 0,
  }
}

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.directive('reveal', {
    getSSRProps(binding) {
      const { variant, delay } = resolveOptions(binding)
      return {
        class: `reveal-item reveal-${variant}`,
        style: delay ? `--reveal-delay: ${delay}ms;` : undefined,
      }
    },

    mounted(el: HTMLElement, binding) {
      const { variant, delay } = resolveOptions(binding)
      el.classList.add('reveal-item', `reveal-${variant}`)
      if (delay) {
        el.style.setProperty('--reveal-delay', `${delay}ms`)
      }

      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches

      const observer = getSharedObserver()
      if (prefersReduced || !observer) {
        el.classList.add('is-revealed')
        return
      }

      const rect = el.getBoundingClientRect()
      if (rect.top <= window.innerHeight * 0.96) {
        el.classList.add('is-revealed')
        return
      }

      el.classList.add('reveal-pending')
      observer.observe(el)
    },

    unmounted(el: HTMLElement) {
      sharedObserver?.unobserve(el)
    },
  })
})
