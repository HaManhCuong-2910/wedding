<script setup lang="ts">
import { ArrowDown, CalendarHeart } from 'lucide-vue-next'
import { WEDDING_DATA } from '~/data/wedding'

const route = useRoute()

const guestName = computed(() => {
  const raw = route.query.guest ?? route.query.khach ?? route.query.to
  if (typeof raw === 'string' && raw.trim().length > 0) {
    return raw.trim().slice(0, 60)
  }
  return ''
})
</script>

<template>
  <section
    id="top"
    class="paper-grain relative min-h-[100svh] overflow-hidden bg-[#FBF8F3] pt-16 pb-12 sm:pt-22 lg:flex lg:items-center lg:pt-24 lg:pb-16"
  >
    <!-- Soft winter morning ambient glow (pure radial gradients, zero blur-3xl filter) -->
    <div
      class="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(215,227,236,0.45)_0%,transparent_70%)]"
      aria-hidden="true"
    />
    <div
      class="pointer-events-none absolute right-0 bottom-0 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,rgba(222,193,138,0.22)_0%,transparent_70%)]"
      aria-hidden="true"
    />

    <div class="relative mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
      <div class="grid items-center gap-6 lg:grid-cols-12 lg:gap-12">
        <!-- Editorial typography & invitation details -->
        <div class="order-2 flex min-w-0 flex-col items-center text-center lg:order-1 lg:col-span-6 lg:items-start lg:text-left">
          <!-- Bespoke Vietnamese Song Hy heritage mark (no kicker text) -->
          <div class="mb-3 flex items-center gap-3 text-[#8A1525] lg:mb-6 lg:gap-3.5" aria-hidden="true">
            <svg
              viewBox="0 0 40 40"
              class="h-9 w-9 shrink-0 lg:h-11 lg:w-11"
              fill="none"
            >
              <rect
                x="1.5"
                y="1.5"
                width="37"
                height="37"
                rx="18.5"
                stroke="currentColor"
                stroke-width="1.2"
                stroke-opacity="0.5"
              />
              <path
                d="M11 13h6v3h-6zm12 0h6v3h-6zM14 9v11m12-11v11M9.5 18.5h21M11.5 22.5h5v4.5h-5zm12 0h5v4.5h-5zM9.5 29.5h21M14 27v4.5m12-4.5v4.5"
                stroke="currentColor"
                stroke-width="1.55"
                stroke-linecap="square"
              />
            </svg>
            <div class="h-px w-16 bg-[#B38945]/55 lg:w-20" />
          </div>

          <!-- Optional personalized guest greeting (?guest=...) -->
          <p
            v-if="guestName"
            class="mb-3 rounded-full border border-[#8A1525]/25 bg-[#F2EBE0] px-4 py-1 text-xs font-medium text-[#6E111E] sm:text-sm lg:mb-4 lg:py-1.5"
          >
            Trân trọng kính mời {{ guestName }}
          </p>

          <h1
            class="font-display text-[2rem] leading-[1.08] font-medium tracking-[-0.02em] text-[#1E1916] sm:text-5xl lg:text-[3.75rem] lg:leading-[1.12]"
          >
            <span class="block">{{ WEDDING_DATA.couple.groomFullName }}</span>
            <span class="font-script my-0.5 block text-4xl font-normal text-[#8A1525] sm:text-5xl lg:my-1 lg:text-6xl">
              &amp;
            </span>
            <span class="block">{{ WEDDING_DATA.couple.brideFullName }}</span>
          </h1>

          <p class="mt-3.5 max-w-lg text-sm leading-relaxed text-[#554A44] sm:text-base lg:mt-6">
            Giữa khoảnh khắc dịu dàng của ngày đầu năm mới, chúng tôi cùng hai bên gia đình trân
            trọng kính mời Quý khách tới chung vui và chứng giám cho lời hẹn ước trăm năm của hai
            đứa.
          </p>

          <!-- Date banner -->
          <div class="mt-4 w-full max-w-lg border-y border-[#1E1916]/14 py-3.5 lg:mt-8 lg:py-5">
            <div class="flex flex-col items-center justify-center gap-1 lg:items-start">
              <p class="font-display text-xl font-semibold tracking-[0.12em] text-[#6E111E] tabular-nums sm:text-2xl lg:text-[1.65rem]">
                {{ WEDDING_DATA.date.fullDisplay }}
              </p>
              <p class="mt-0.5 text-xs text-[#554A44] sm:text-sm lg:mt-1">
                {{ WEDDING_DATA.date.weekday }} · 24/11 âm lịch (Bính Ngọ)
              </p>
            </div>
          </div>

          <!-- Primary actions -->
          <div class="mt-5 flex w-full max-w-lg flex-col gap-2.5 sm:flex-row sm:gap-3 lg:mt-8">
            <a
              href="#xac-nhan"
              class="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#8A1525] px-6 py-3 text-sm font-medium text-[#FAF5ED] shadow-[0_14px_28px_-14px_rgba(110,17,30,0.65)] transition duration-200 hover:bg-[#6E111E] lg:py-3.5"
            >
              <CalendarHeart class="h-4 w-4" aria-hidden="true" />
              <span>Xác nhận tham dự</span>
            </a>
            <a
              href="#hon-le"
              class="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full border border-[#1E1916]/22 bg-[#FBF8F3] px-6 py-3 text-sm font-medium text-[#1E1916] transition duration-200 hover:border-[#8A1525] hover:text-[#8A1525] lg:py-3.5"
            >
              <span>Xem thông tin hôn lễ</span>
            </a>
          </div>
        </div>

        <!-- Arch-framed golden backlit portrait -->
        <div class="order-1 min-w-0 lg:order-2 lg:col-span-6">
          <div class="relative mx-auto max-w-[248px] sm:max-w-[360px] lg:max-w-[500px]">
            <!-- Brass hairline offset frame -->
            <div
              class="pointer-events-none absolute -inset-2 rounded-t-[16rem] rounded-b-2xl border border-[#B38945]/45 sm:-inset-3.5"
              aria-hidden="true"
            />

            <figure
              class="relative overflow-hidden rounded-t-[15.5rem] rounded-b-2xl bg-[#16221C] shadow-[0_28px_60px_-24px_rgba(30,25,22,0.38)]"
            >
              <div class="overflow-hidden rounded-t-[15.5rem]">
                <img
                  :src="WEDDING_DATA.heroPhotoThumb"
                  :srcset="`${WEDDING_DATA.heroPhotoThumb} 680w, ${WEDDING_DATA.heroPhoto} 1280w`"
                  sizes="(max-width: 640px) 260px, (max-width: 1024px) 360px, 500px"
                  :alt="WEDDING_DATA.heroPhotoAlt"
                  width="680"
                  height="1020"
                  fetchpriority="high"
                  decoding="async"
                  class="aspect-[4/4.3] max-h-[34vh] w-full scale-[1.22] object-cover object-[50%_36%] origin-[0%_35%] sm:aspect-[4/4.8] sm:max-h-[44vh] sm:object-[50%_46%] sm:origin-[0%_48%] lg:aspect-[2/3] lg:max-h-[76vh] lg:object-[50%_48%] lg:origin-[0%_64%]"
                >
              </div>
              <figcaption
                class="flex items-center justify-between gap-2 bg-[#16221C] px-3.5 py-2 text-[10px] tracking-[0.1em] text-[#E2D5C5] uppercase tabular-nums sm:px-5 sm:py-3 sm:text-xs sm:tracking-[0.14em]"
              >
                <span class="truncate">Quang Công &amp; Nguyễn Huyền</span>
                <span class="shrink-0 whitespace-nowrap text-[#DEC18A]">01 · 01 · 2027</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>

      <!-- Subtle scroll cue -->
      <div class="mt-10 hidden justify-center lg:flex">
        <a
          href="#cap-doi"
          class="group inline-flex items-center gap-2 text-xs font-medium tracking-[0.2em] text-[#554A44] uppercase transition hover:text-[#8A1525]"
        >
          <span>Khám phá thiệp mời</span>
          <ArrowDown class="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-1" aria-hidden="true" />
        </a>
      </div>
    </div>
  </section>
</template>
