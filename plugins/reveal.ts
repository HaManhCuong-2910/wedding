import type { DirectiveBinding } from 'vue'

type RevealVariant = 'up' | 'left' | 'right' | 'scale' | 'curtain'

interface RevealOptions {
  variant?: RevealVariant
  delay?: number
  threshold?: number
}

const VALID_VARIANTS: RevealVariant[] = ['up', 'left', 'right', 'scale', 'curtain']

function resolveOptions(binding: DirectiveBinding<RevealOptions | RevealVariant | undefined>) {
  if (typeof binding.value === 'string' && VALID_VARIANTS.includes(binding.value)) {
    return { variant: binding.value, delay: 0, threshold: 0.1 }
  }
  const value = typeof binding.value === 'object' && binding.value ? binding.value : {}
  return {
    variant: value.variant && VALID_VARIANTS.includes(value.variant) ? value.variant : 'up',
    delay: typeof value.delay === 'number' ? value.delay : 0,
    threshold: typeof value.threshold === 'number' ? value.threshold : 0.1,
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
      const { variant, delay, threshold } = resolveOptions(binding)
      el.classList.add('reveal-item', `reveal-${variant}`)
      if (delay) {
        el.style.setProperty('--reveal-delay', `${delay}ms`)
      }

      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches

      if (prefersReduced || typeof IntersectionObserver === 'undefined') {
        el.classList.add('is-revealed')
        return
      }

      // Only hide elements that are currently below the viewport fold
      const rect = el.getBoundingClientRect()
      if (rect.top <= window.innerHeight * 0.94) {
        el.classList.add('is-revealed')
        return
      }

      el.classList.add('reveal-pending')

      const revealNow = () => {
        el.classList.remove('reveal-pending')
        el.classList.add('is-revealed')
        observer.unobserve(el)
        window.removeEventListener('scroll', onScrollFallback)
      }

      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
              revealNow()
              break
            }
          }
        },
        {
          threshold,
          rootMargin: '0px 0px 80px 0px',
        },
      )

      const onScrollFallback = () => {
        const currentTop = el.getBoundingClientRect().top
        if (currentTop <= window.innerHeight * 0.96) {
          revealNow()
        }
      }

      observer.observe(el)
      window.addEventListener('scroll', onScrollFallback, { passive: true })

      const target = el as HTMLElement & {
        __revealCleanup?: () => void
      }
      target.__revealCleanup = () => {
        observer.disconnect()
        window.removeEventListener('scroll', onScrollFallback)
      }
    },

    unmounted(el: HTMLElement) {
      const target = el as HTMLElement & { __revealCleanup?: () => void }
      target.__revealCleanup?.()
    },
  })
})
