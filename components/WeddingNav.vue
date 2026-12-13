<script setup lang="ts">
import { Disc3, Heart, Menu, Sparkles, VolumeX, X } from 'lucide-vue-next'
import { WEDDING_DATA } from '~/data/wedding'

defineProps<{
  heartsEnabled: boolean
  musicPlaying: boolean
}>()

const emit = defineEmits<{
  (e: 'toggle-hearts'): void
  (e: 'toggle-music'): void
  (e: 'replay-mist'): void
}>()

const isScrolled = ref(false)
const mobileOpen = ref(false)

const navLinks = [
  { href: '#cap-doi', label: 'Cặp đôi' },
  { href: '#cau-chuyen', label: 'Câu chuyện' },
  { href: '#hon-le', label: 'Hôn lễ' },
  { href: '#album', label: 'Album' },
  { href: '#xac-nhan', label: 'Xác nhận' },
  { href: '#mung-cuoi', label: 'Mừng cưới' },
]

function onScroll() {
  isScrolled.value = window.scrollY > 36
}

function closeMobile() {
  mobileOpen.value = false
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
})
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-30 w-full max-w-full overflow-x-clip transition-all duration-500"
    :class="
      isScrolled
        ? 'border-b border-[#1E1916]/10 bg-[#FBF8F3]/92 shadow-[0_8px_30px_-18px_rgba(30,25,22,0.2)] backdrop-blur-md'
        : 'bg-transparent'
    "
  >
    <div class="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
      <!-- Monogram brand -->
      <a
        href="#top"
        class="group inline-flex items-center gap-2.5 text-[#1E1916] transition hover:text-[#8A1525]"
      >
        <span
          class="flex h-9 w-9 items-center justify-center rounded-full border border-[#8A1525]/35 bg-[#6E111E] font-display text-sm font-medium text-[#FAF5ED] transition group-hover:scale-105"
        >
          C&amp;H
        </span>
        <span class="hidden font-display text-base font-medium tracking-wide sm:inline">
          {{ WEDDING_DATA.couple.groomShortName }} &amp; {{ WEDDING_DATA.couple.brideShortName }}
        </span>
      </a>

      <!-- Desktop nav links -->
      <nav aria-label="Điều hướng chính" class="hidden items-center gap-7 lg:flex">
        <a
          v-for="item in navLinks"
          :key="item.href"
          :href="item.href"
          class="text-sm font-medium text-[#554A44] transition-colors duration-200 hover:text-[#8A1525]"
        >
          {{ item.label }}
        </a>
      </nav>

      <!-- Atmosphere controls & mobile toggle -->
      <div class="flex items-center gap-2">
        <button
          type="button"
          data-music-control
          class="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border transition-colors duration-200 sm:hidden"
          :class="
            musicPlaying
              ? 'border-[#8A1525]/35 bg-[#6E111E] text-[#DEC18A]'
              : 'border-[#1E1916]/15 bg-[#FBF8F3]/85 text-[#554A44] hover:border-[#1E1916]/30'
          "
          :aria-pressed="musicPlaying"
          :title="
            musicPlaying
              ? 'Tắt nhạc nền: Để dành cho em'
              : 'Phát nhạc nền: Để dành cho em'
          "
          :aria-label="
            musicPlaying
              ? 'Tắt nhạc nền: Để dành cho em'
              : 'Phát nhạc nền: Để dành cho em'
          "
          @click.stop="emit('toggle-music')"
        >
          <Disc3 v-if="musicPlaying" class="nav-disc-spin h-4 w-4" aria-hidden="true" />
          <VolumeX v-else class="h-4 w-4" aria-hidden="true" />
        </button>

        <button
          type="button"
          class="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border transition-colors duration-200"
          :class="
            heartsEnabled
              ? 'border-[#8A1525]/30 bg-[#8A1525]/10 text-[#6E111E] hover:bg-[#8A1525]/18'
              : 'border-[#1E1916]/15 bg-[#FBF8F3]/80 text-[#554A44] hover:border-[#1E1916]/30'
          "
          :aria-pressed="heartsEnabled"
          :title="heartsEnabled ? 'Tắt hiệu ứng trái tim rơi' : 'Bật hiệu ứng trái tim rơi'"
          :aria-label="heartsEnabled ? 'Tắt hiệu ứng trái tim rơi' : 'Bật hiệu ứng trái tim rơi'"
          @click="emit('toggle-hearts')"
        >
          <Heart class="h-4 w-4" :class="heartsEnabled ? 'fill-current' : ''" aria-hidden="true" />
        </button>

        <button
          type="button"
          class="hidden h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#1E1916]/15 bg-[#FBF8F3]/80 text-[#554A44] transition-colors duration-200 hover:border-[#8A1525]/40 hover:text-[#6E111E] sm:inline-flex"
          title="Xem lại hoạt cảnh mở màn cô dâu chú rể"
          aria-label="Xem lại hoạt cảnh mở màn cô dâu chú rể"
          @click="emit('replay-mist')"
        >
          <Sparkles class="h-4 w-4" aria-hidden="true" />
        </button>

        <a
          href="#xac-nhan"
          class="hidden cursor-pointer items-center rounded-full bg-[#8A1525] px-4 py-2 text-xs font-medium tracking-wide text-[#FAF5ED] transition hover:bg-[#6E111E] sm:inline-flex"
        >
          Xác nhận tham dự
        </a>

        <button
          type="button"
          class="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#1E1916]/15 bg-[#FBF8F3]/90 text-[#1E1916] lg:hidden"
          :aria-expanded="mobileOpen"
          aria-label="Mở thực đơn điều hướng"
          @click="mobileOpen = !mobileOpen"
        >
          <X v-if="mobileOpen" class="h-5 w-5" aria-hidden="true" />
          <Menu v-else class="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
    </div>

    <!-- Mobile slide-down drawer -->
    <Transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="-translate-y-2 opacity-0"
      enter-to-class="translate-y-0 opacity-100"
      leave-active-class="transition duration-200 ease-in"
      leave-from-class="translate-y-0 opacity-100"
      leave-to-class="-translate-y-2 opacity-0"
    >
      <div
        v-if="mobileOpen"
        class="border-b border-[#1E1916]/12 bg-[#FBF8F3]/98 px-5 pb-6 pt-3 shadow-lg backdrop-blur-md lg:hidden"
      >
        <nav aria-label="Điều hướng di động" class="flex flex-col gap-1">
          <a
            v-for="item in navLinks"
            :key="item.href"
            :href="item.href"
            class="rounded-xl px-3 py-2.5 text-base font-medium text-[#1E1916] transition hover:bg-[#F2EBE0] hover:text-[#8A1525]"
            @click="closeMobile"
          >
            {{ item.label }}
          </a>
        </nav>

        <div class="mt-4 flex items-center gap-3 border-t border-[#1E1916]/10 pt-4">
          <button
            type="button"
            class="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full border border-[#1E1916]/15 px-4 py-2.5 text-xs font-medium text-[#554A44]"
            @click="
              emit('replay-mist');
              closeMobile()
            "
          >
            <Sparkles class="h-4 w-4" aria-hidden="true" />
            <span>Xem lại hoạt cảnh</span>
          </button>
          <a
            href="#xac-nhan"
            class="inline-flex flex-1 cursor-pointer items-center justify-center rounded-full bg-[#8A1525] px-4 py-2.5 text-xs font-medium text-[#FAF5ED]"
            @click="closeMobile"
          >
            Xác nhận đi cưới
          </a>
        </div>
      </div>
    </Transition>
  </header>
</template>

<style scoped>
@keyframes navDiscRotate {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

.nav-disc-spin {
  animation: navDiscRotate 6s linear infinite;
}

@media (prefers-reduced-motion: reduce) {
  .nav-disc-spin {
    animation: none;
  }
}
</style>
