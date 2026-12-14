<script setup lang="ts">
import { WEDDING_DATA } from '~/data/wedding'
</script>

<template>
  <section id="cau-chuyen" class="paper-grain relative overflow-x-clip bg-[#FBF8F3] py-20 sm:py-28">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div v-reveal="{ variant: 'up' }" class="mx-auto max-w-2xl text-center">
        <h2 class="font-display text-3xl font-medium tracking-tight text-[#1E1916] sm:text-4xl lg:text-5xl">
          Chuyện tình nhỏ viết bằng yêu thương
        </h2>
        <p class="mt-4 text-base leading-relaxed text-[#554A44]">
          Từng ánh nhìn, từng cái nắm tay và những tháng ngày bình yên đi qua — tất cả dịu dàng ghép
          lại thành lời hẹn ước ngày 01 tháng 01 năm 2027.
        </p>
      </div>

      <!-- Editorial alternating narrative chapters -->
      <div class="relative mt-16 space-y-16 lg:space-y-24">
        <!-- Vertical champagne hairline on desktop -->
        <div
          class="pointer-events-none absolute inset-y-4 left-1/2 hidden w-px -translate-x-1/2 bg-[#B38945]/35 lg:block"
          aria-hidden="true"
        />

        <article
          v-for="(chapter, idx) in WEDDING_DATA.stories"
          :key="chapter.id"
          class="grid items-center gap-8 lg:grid-cols-12 lg:gap-14"
        >
          <!-- Photo column -->
          <div
            v-reveal="{ variant: 'curtain', delay: 60 }"
            class="min-w-0 lg:col-span-5"
            :class="idx % 2 === 1 ? 'lg:order-2 lg:col-start-8' : 'lg:order-1'"
          >
            <figure
              class="overflow-hidden rounded-2xl border border-[#1E1916]/10 bg-[#F2EBE0] p-2.5 shadow-[var(--shadow-editorial)]"
            >
              <div class="overflow-hidden rounded-xl">
                <img
                  :src="chapter.photoThumbSrc"
                  :srcset="`${chapter.photoThumbSrc} 680w, ${chapter.photoSrc} 1280w`"
                  sizes="(max-width: 1024px) 92vw, 460px"
                  :alt="chapter.photoAlt"
                  width="680"
                  height="1020"
                  loading="lazy"
                  decoding="async"
                  :style="chapter.frameStyle"
                  class="aspect-[3/4] w-full object-cover"
                >
              </div>
            </figure>
          </div>

          <!-- Narrative column -->
          <div
            v-reveal="{ variant: idx % 2 === 1 ? 'left' : 'right', delay: 140 }"
            class="relative min-w-0 lg:col-span-5"
            :class="idx % 2 === 1 ? 'lg:order-1 lg:col-start-2 lg:text-right' : 'lg:order-2 lg:col-start-8'"
          >
            <h3 class="font-display text-2xl leading-snug font-medium text-[#1E1916] sm:text-3xl">
              {{ chapter.title }}
            </h3>

            <p class="mt-2 text-sm font-medium tracking-wide text-[#8A1525] tabular-nums">
              {{ chapter.period }}
            </p>

            <p class="mt-4 text-base leading-relaxed text-[#554A44]">
              {{ chapter.excerpt }}
            </p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
