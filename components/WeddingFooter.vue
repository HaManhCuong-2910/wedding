<script setup lang="ts">
import { ArrowUp, Heart, Sparkles } from 'lucide-vue-next'
import { WEDDING_DATA } from '~/data/wedding'

const emit = defineEmits<{
  (e: 'replay-mist'): void
}>()
</script>

<template>
  <footer class="surface-dark relative overflow-hidden bg-[#16221C] py-20 text-[#FAF5ED]">
    <div
      class="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#DEC18A]/45 to-transparent"
      aria-hidden="true"
    />

    <div class="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
      <div v-reveal="{ variant: 'scale' }" class="mx-auto w-32 sm:w-36">
        <div class="overflow-hidden rounded-t-full rounded-b-xl border border-[#DEC18A]/45 p-1.5">
          <img
            :src="WEDDING_DATA.coupleAccentThumbs.footerVignette"
            alt="Phùng Quang Công và Nguyễn Thị Huyền tựa vào nhau giữa khu rừng xanh"
            width="680"
            height="1020"
            loading="lazy"
            decoding="async"
            class="aspect-[2/3] w-full rounded-t-full rounded-b-lg object-cover object-top"
          >
        </div>
      </div>

      <div v-reveal="{ variant: 'up', delay: 100 }" class="mt-8">
        <p class="font-script text-4xl text-[#DEC18A] sm:text-5xl">
          Xin chân thành cảm ơn
        </p>

        <h2 class="mt-3 font-display text-3xl font-medium text-[#FAF5ED] sm:text-4xl">
          {{ WEDDING_DATA.couple.groomFullName }} &amp; {{ WEDDING_DATA.couple.brideFullName }}
        </h2>

        <p class="mx-auto mt-4 max-w-xl text-justify text-sm leading-relaxed text-[#E2D5C5]">
          Cảm ơn Quý gia đình, người thân và bạn bè đã luôn yêu thương, đồng hành và gửi trao những
          lời chúc ấm áp nhất trong khoảnh khắc thiêng liêng mở đầu chặng đường trăm năm của Công
          &amp; Huyền.
        </p>

        <p class="mt-6 text-xs tracking-[0.26em] text-[#DEC18A] uppercase tabular-nums">
          {{ WEDDING_DATA.date.fullDisplay }} · Lễ Vu Quy &amp; Lễ Thành Hôn
        </p>

        <div class="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            class="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#FAF5ED]/22 px-5 py-2.5 text-xs font-medium text-[#FAF5ED] transition hover:border-[#DEC18A] hover:text-[#DEC18A]"
            @click="emit('replay-mist')"
          >
            <Sparkles class="h-3.5 w-3.5" aria-hidden="true" />
            <span>Xem lại hoạt cảnh cô dâu chú rể</span>
          </button>

          <a
            href="#top"
            class="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#FAF5ED]/22 px-5 py-2.5 text-xs font-medium text-[#FAF5ED] transition hover:border-[#DEC18A] hover:text-[#DEC18A]"
          >
            <ArrowUp class="h-3.5 w-3.5" aria-hidden="true" />
            <span>Lên đầu trang</span>
          </a>
        </div>

        <p class="mt-12 inline-flex items-center gap-1.5 text-xs text-[#E2D5C5]/75">
          <span>Trân trọng gửi tặng cùng yêu thương</span>
          <Heart class="h-3 w-3 fill-[#DEC18A] text-[#DEC18A]" aria-hidden="true" />
        </p>

        <div class="mx-auto mt-8 max-w-xs border-t border-[#FAF5ED]/10 pt-5">
          <p class="text-[11px] tracking-[0.14em] text-[#E2D5C5]/60">
            Made with
            <Heart
              class="mx-0.5 inline-block h-3 w-3 -translate-y-px fill-[#DEC18A] text-[#DEC18A]"
              aria-hidden="true"
            />
            by
            <a
              href="https://www.facebook.com/share/1CekggYSJE/?mibextid=wwXIfr"
              target="_blank"
              rel="noopener noreferrer"
              class="font-medium text-[#DEC18A]/90 transition hover:text-[#FAF5ED]"
            >
              chcode
            </a>
          </p>
        </div>
      </div>
    </div>
  </footer>
</template>
