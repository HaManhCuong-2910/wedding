<script setup lang="ts">
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-vue-next'
import { WEDDING_DATA, type WeddingPhoto } from '~/data/wedding'

type ChapterFilter = 'all' | 'woodland' | 'studio' | 'aodai'

const activeFilter = ref<ChapterFilter>('all')
const lightboxIndex = ref<number | null>(null)

const trackRef = ref<HTMLElement | null>(null)
const canScrollLeft = ref(false)
const canScrollRight = ref(true)
const scrollProgress = ref(0)
const activeCardIndex = ref(0)

// Mouse drag-to-scroll state (touch swipes use native momentum scroll-snap)
let isMouseDragging = false
let dragStartX = 0
let dragStartScrollLeft = 0
let suppressCardClick = false

const filters: { key: ChapterFilter; label: string; count: number }[] = [
  { key: 'all', label: 'Tất cả', count: WEDDING_DATA.gallery.length },
  {
    key: 'woodland',
    label: 'Rừng Hoàng Hôn',
    count: WEDDING_DATA.gallery.filter((p) => p.chapter === 'woodland').length,
  },
  {
    key: 'studio',
    label: 'Studio Trắng',
    count: WEDDING_DATA.gallery.filter((p) => p.chapter === 'studio').length,
  },
  {
    key: 'aodai',
    label: 'Áo Dài Đỏ',
    count: WEDDING_DATA.gallery.filter((p) => p.chapter === 'aodai').length,
  },
]

const filteredPhotos = computed<readonly WeddingPhoto[]>(() => {
  if (activeFilter.value === 'all') return WEDDING_DATA.gallery
  return WEDDING_DATA.gallery.filter((p) => p.chapter === activeFilter.value)
})

const currentPhoto = computed<WeddingPhoto | null>(() => {
  if (lightboxIndex.value === null) return null
  return filteredPhotos.value[lightboxIndex.value] ?? null
})

function updateScrollState() {
  const el = trackRef.value
  const total = filteredPhotos.value.length
  if (!el || total === 0) {
    canScrollLeft.value = false
    canScrollRight.value = false
    scrollProgress.value = 100
    activeCardIndex.value = 0
    return
  }

  const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth)
  const left = Math.max(0, el.scrollLeft)

  canScrollLeft.value = left > 8
  canScrollRight.value = maxScroll > 8 && left < maxScroll - 8
  scrollProgress.value = maxScroll > 0 ? Math.min(100, Math.round((left / maxScroll) * 100)) : 100

  if (maxScroll <= 0 || total === 1) {
    activeCardIndex.value = 0
  } else {
    activeCardIndex.value = Math.min(total - 1, Math.round((left / maxScroll) * (total - 1)))
  }
}

function scrollByStep(direction: -1 | 1) {
  const el = trackRef.value
  if (!el) return
  const firstCard = el.querySelector<HTMLElement>('[data-album-card]')
  const step = firstCard ? firstCard.offsetWidth + 20 : Math.max(280, el.clientWidth * 0.75)
  el.scrollBy({
    left: direction * step,
    behavior: 'smooth',
  })
}

function onTrackPointerDown(event: PointerEvent) {
  if (event.pointerType !== 'mouse' || event.button !== 0) return
  const el = trackRef.value
  if (!el) return

  isMouseDragging = true
  suppressCardClick = false
  dragStartX = event.clientX
  dragStartScrollLeft = el.scrollLeft

  window.addEventListener('pointermove', onWindowPointerMove)
  window.addEventListener('pointerup', onWindowPointerUp)
  window.addEventListener('pointercancel', onWindowPointerUp)
}

function onWindowPointerMove(event: PointerEvent) {
  if (!isMouseDragging) return
  const el = trackRef.value
  if (!el) return

  const deltaX = event.clientX - dragStartX
  if (Math.abs(deltaX) > 6) {
    suppressCardClick = true
    el.scrollLeft = dragStartScrollLeft - deltaX
  }
}

function onWindowPointerUp() {
  if (!isMouseDragging) return
  isMouseDragging = false
  window.removeEventListener('pointermove', onWindowPointerMove)
  window.removeEventListener('pointerup', onWindowPointerUp)
  window.removeEventListener('pointercancel', onWindowPointerUp)

  if (suppressCardClick) {
    setTimeout(() => {
      suppressCardClick = false
    }, 0)
  }
}

function handleCardClick(index: number) {
  if (suppressCardClick) return
  openLightbox(index)
}

function openLightbox(index: number) {
  lightboxIndex.value = index
  if (typeof document !== 'undefined') {
    document.body.style.overflow = 'hidden'
  }
}

function closeLightbox() {
  lightboxIndex.value = null
  if (typeof document !== 'undefined') {
    document.body.style.overflow = ''
  }
}

function prevPhoto() {
  if (lightboxIndex.value === null) return
  const total = filteredPhotos.value.length
  lightboxIndex.value = (lightboxIndex.value - 1 + total) % total
}

function nextPhoto() {
  if (lightboxIndex.value === null) return
  const total = filteredPhotos.value.length
  lightboxIndex.value = (lightboxIndex.value + 1) % total
}

function onKeydown(event: KeyboardEvent) {
  if (lightboxIndex.value === null) return
  if (event.key === 'Escape') closeLightbox()
  else if (event.key === 'ArrowLeft') prevPhoto()
  else if (event.key === 'ArrowRight') nextPhoto()
}

watch(activeFilter, async () => {
  if (lightboxIndex.value !== null) closeLightbox()
  await nextTick()
  if (trackRef.value) {
    trackRef.value.scrollLeft = 0
  }
  updateScrollState()
})

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
  window.addEventListener('resize', updateScrollState, { passive: true })
  updateScrollState()
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  window.removeEventListener('resize', updateScrollState)
  window.removeEventListener('pointermove', onWindowPointerMove)
  window.removeEventListener('pointerup', onWindowPointerUp)
  window.removeEventListener('pointercancel', onWindowPointerUp)
  if (typeof document !== 'undefined') {
    document.body.style.overflow = ''
  }
})
</script>

<template>
  <section id="album" class="paper-grain relative overflow-x-clip bg-[#FBF8F3] py-20 sm:py-28">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div v-reveal="{ variant: 'up' }" class="mx-auto max-w-2xl text-center">
        <h2 class="font-display text-3xl font-medium tracking-tight text-[#1E1916] sm:text-4xl lg:text-5xl">
          Album Ảnh Cưới
        </h2>
        <p class="mt-4 text-base leading-relaxed text-[#554A44]">
          Mỗi khung hình là một mảnh ký ức ngọt ngào — nơi ánh nắng chiều, sắc đỏ truyền thống và nụ
          cười rạng rỡ cùng lưu giữ trọn vẹn thanh xuân của hai đứa.
        </p>
      </div>

      <!-- Chapter filter pills -->
      <div
        v-reveal="{ variant: 'up', delay: 80 }"
        role="tablist"
        aria-label="Lọc album ảnh theo chủ đề"
        class="mt-10 flex flex-wrap items-center justify-center gap-2.5"
      >
        <button
          v-for="tab in filters"
          :key="tab.key"
          type="button"
          role="tab"
          :aria-selected="activeFilter === tab.key"
          class="inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition duration-200"
          :class="
            activeFilter === tab.key
              ? 'border-[#6E111E] bg-[#6E111E] text-[#FAF5ED]'
              : 'border-[#1E1916]/16 bg-[#FBF8F3] text-[#554A44] hover:border-[#8A1525]/50 hover:text-[#6E111E]'
          "
          @click="activeFilter = tab.key"
        >
          <span>{{ tab.label }}</span>
          <span
            class="text-xs tabular-nums"
            :class="activeFilter === tab.key ? 'text-[#DEC18A]' : 'text-[#6F635B]'"
          >
            {{ tab.count }}
          </span>
        </button>
      </div>

      <!-- Horizontal editorial scroll track + navigation bar -->
      <div v-reveal="{ variant: 'up', delay: 120 }" class="mt-10">
        <div
          ref="trackRef"
          class="gallery-track flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain pb-2 select-none sm:gap-5 lg:gap-6"
          aria-label="Danh sách ảnh cưới cuộn ngang"
          @scroll.passive="updateScrollState"
          @pointerdown="onTrackPointerDown"
        >
          <button
            v-for="(photo, index) in filteredPhotos"
            :key="photo.id"
            data-album-card
            type="button"
            class="group relative w-[78vw] max-w-[300px] shrink-0 snap-center cursor-pointer overflow-hidden rounded-2xl border border-[#1E1916]/10 bg-[#F2EBE0] text-left shadow-[var(--shadow-card)] transition duration-300 hover:shadow-[var(--shadow-editorial)] sm:w-[300px] sm:max-w-none sm:snap-start lg:w-[328px]"
            :aria-label="`Xem ảnh lớn ${String(index + 1).padStart(2, '0')}: ${photo.caption}`"
            @click="handleCardClick(index)"
          >
            <div class="relative overflow-hidden">
              <div class="transition duration-700 ease-out group-hover:scale-[1.035]">
                <img
                  :src="photo.thumbSrc"
                  :srcset="`${photo.thumbSrc} 680w, ${photo.src} 1280w`"
                  sizes="(max-width: 640px) 78vw, 328px"
                  :alt="photo.alt"
                  width="680"
                  height="1020"
                  loading="lazy"
                  decoding="async"
                  draggable="false"
                  :style="photo.frameStyle"
                  class="aspect-[3/4] w-full object-cover"
                >
              </div>
              <span
                class="absolute top-3.5 right-3.5 flex h-9 w-9 items-center justify-center rounded-full bg-[#1E1916]/75 text-[#FAF5ED] opacity-0 transition duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
                aria-hidden="true"
              >
                <Expand class="h-4 w-4" />
              </span>
            </div>

            <div class="flex items-center justify-between gap-3 bg-[#FBF8F3] px-4 py-3.5">
              <span class="min-w-0 truncate font-display text-base font-medium text-[#1E1916]">
                <span class="mr-1.5 text-xs font-semibold text-[#8A1525] tabular-nums">
                  {{ String(index + 1).padStart(2, '0') }}
                </span>
                <span>{{ photo.caption }}</span>
              </span>
              <span class="shrink-0 text-xs font-medium text-[#8A1525]">
                {{ photo.chapterLabel }}
              </span>
            </div>
          </button>
        </div>

        <!-- Track progress bar & Prev/Next controls -->
        <div class="mt-5 flex flex-wrap items-center justify-between gap-4">
          <div class="flex min-w-0 flex-1 items-center gap-3">
            <div class="h-1 max-w-[200px] flex-1 overflow-hidden rounded-full bg-[#1E1916]/12 sm:max-w-xs">
              <div
                class="h-full rounded-full bg-gradient-to-r from-[#8A1525] to-[#B38945] transition-all duration-300"
                :style="{ width: `${Math.max(12, scrollProgress)}%` }"
              />
            </div>
            <span class="shrink-0 text-xs font-medium text-[#554A44] tabular-nums">
              {{ String(activeCardIndex + 1).padStart(2, '0') }} / {{ String(filteredPhotos.length).padStart(2, '0') }}
            </span>
          </div>

          <p class="order-3 w-full text-center text-xs text-[#6F635B] sm:order-2 sm:w-auto">
            Lướt ngang để xem thêm · Chạm vào ảnh để phóng to
          </p>

          <div class="order-2 flex items-center gap-2 sm:order-3">
            <button
              type="button"
              :disabled="!canScrollLeft"
              class="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#1E1916]/16 bg-[#FBF8F3] text-[#1E1916] transition hover:border-[#8A1525] hover:text-[#8A1525] disabled:cursor-not-allowed disabled:opacity-35"
              aria-label="Cuộn sang trái xem ảnh trước"
              @click="scrollByStep(-1)"
            >
              <ChevronLeft class="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              :disabled="!canScrollRight"
              class="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#1E1916]/16 bg-[#FBF8F3] text-[#1E1916] transition hover:border-[#8A1525] hover:text-[#8A1525] disabled:cursor-not-allowed disabled:opacity-35"
              aria-label="Cuộn sang phải xem ảnh tiếp"
              @click="scrollByStep(1)"
            >
              <ChevronRight class="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Accessible fullscreen lightbox -->
    <Teleport to="body">
      <Transition
        enter-active-class="transition duration-250 ease-out"
        enter-from-class="opacity-0"
        enter-to-class="opacity-100"
        leave-active-class="transition duration-200 ease-in"
        leave-from-class="opacity-100"
        leave-to-class="opacity-0"
      >
        <div
          v-if="currentPhoto && lightboxIndex !== null"
          class="surface-dark fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#141110]/96 p-4 sm:backdrop-blur-xs sm:p-8"
          role="dialog"
          aria-modal="true"
          :aria-label="`Đang xem ảnh: ${currentPhoto.caption}`"
          @click.self="closeLightbox"
        >
          <!-- Top bar -->
          <div class="flex w-full max-w-5xl items-center justify-between pb-4 text-[#FAF5ED]">
            <div class="text-sm text-[#E2D5C5] tabular-nums">
              {{ lightboxIndex + 1 }} / {{ filteredPhotos.length }} · {{ currentPhoto.chapterLabel }}
            </div>
            <button
              type="button"
              class="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#FAF5ED]/20 bg-[#1E1916]/70 text-[#FAF5ED] transition hover:border-[#DEC18A] hover:text-[#DEC18A]"
              aria-label="Đóng xem ảnh"
              @click="closeLightbox"
            >
              <X class="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <!-- Image viewport -->
          <div class="relative flex w-full max-w-5xl flex-1 items-center justify-center">
            <button
              type="button"
              class="absolute left-0 z-10 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#FAF5ED]/22 bg-[#1E1916]/75 text-[#FAF5ED] transition hover:border-[#DEC18A] hover:text-[#DEC18A] sm:left-2"
              aria-label="Ảnh trước"
              @click="prevPhoto"
            >
              <ChevronLeft class="h-5 w-5" aria-hidden="true" />
            </button>

            <img
              :src="currentPhoto.src"
              :alt="currentPhoto.alt"
              decoding="async"
              class="max-h-[76vh] w-auto max-w-full rounded-xl object-contain shadow-2xl"
            >

            <button
              type="button"
              class="absolute right-0 z-10 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#FAF5ED]/22 bg-[#1E1916]/75 text-[#FAF5ED] transition hover:border-[#DEC18A] hover:text-[#DEC18A] sm:right-2"
              aria-label="Ảnh tiếp theo"
              @click="nextPhoto"
            >
              <ChevronRight class="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <p class="mt-4 text-center font-display text-lg text-[#FAF5ED]">
            {{ currentPhoto.caption }}
          </p>
        </div>
      </Transition>
    </Teleport>
  </section>
</template>

<style scoped>
.gallery-track {
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.gallery-track::-webkit-scrollbar {
  display: none;
}
</style>
