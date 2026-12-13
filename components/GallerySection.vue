<script setup lang="ts">
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-vue-next'
import { WEDDING_DATA, type WeddingPhoto } from '~/data/wedding'

type ChapterFilter = 'all' | 'woodland' | 'aodai' | 'studio'

const activeFilter = ref<ChapterFilter>('all')
const lightboxIndex = ref<number | null>(null)

const filters: { key: ChapterFilter; label: string; count: number }[] = [
  { key: 'all', label: 'Tất cả', count: WEDDING_DATA.gallery.length },
  {
    key: 'woodland',
    label: 'Rừng Hoàng Hôn',
    count: WEDDING_DATA.gallery.filter((p) => p.chapter === 'woodland').length,
  },
  {
    key: 'aodai',
    label: 'Áo Dài Đỏ',
    count: WEDDING_DATA.gallery.filter((p) => p.chapter === 'aodai').length,
  },
  {
    key: 'studio',
    label: 'Studio Trắng',
    count: WEDDING_DATA.gallery.filter((p) => p.chapter === 'studio').length,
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

watch(activeFilter, () => {
  if (lightboxIndex.value !== null) closeLightbox()
})

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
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

      <!-- Responsive editorial grid -->
      <div class="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        <button
          v-for="(photo, index) in filteredPhotos"
          :key="photo.id"
          v-reveal="{ variant: 'scale', delay: (index % 3) * 70 }"
          type="button"
          class="group relative min-w-0 cursor-pointer overflow-hidden rounded-2xl border border-[#1E1916]/10 bg-[#F2EBE0] text-left shadow-[var(--shadow-card)] transition duration-300 hover:shadow-[var(--shadow-editorial)]"
          :aria-label="`Xem ảnh lớn: ${photo.caption}`"
          @click="openLightbox(index)"
        >
          <div class="relative overflow-hidden">
            <img
              :src="photo.thumbSrc"
              :srcset="`${photo.thumbSrc} 680w, ${photo.src} 1280w`"
              sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 360px"
              :alt="photo.alt"
              width="680"
              height="1020"
              loading="lazy"
              decoding="async"
              class="aspect-[2/3] w-full object-cover object-top transition duration-700 ease-out group-hover:scale-[1.035]"
            >
            <span
              class="absolute top-3.5 right-3.5 flex h-9 w-9 items-center justify-center rounded-full bg-[#1E1916]/75 text-[#FAF5ED] opacity-0 transition duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
              aria-hidden="true"
            >
              <Expand class="h-4 w-4" />
            </span>
          </div>

          <div class="flex items-center justify-between gap-3 bg-[#FBF8F3] px-4 py-3.5">
            <span class="min-w-0 truncate font-display text-base font-medium text-[#1E1916]">
              {{ photo.caption }}
            </span>
            <span class="shrink-0 text-xs font-medium text-[#8A1525]">
              {{ photo.chapterLabel }}
            </span>
          </div>
        </button>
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
