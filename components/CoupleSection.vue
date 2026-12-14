<script setup lang="ts">
import { ChevronLeft, ChevronRight, Heart, X } from 'lucide-vue-next'
import { WEDDING_DATA, type WeddingPhoto } from '~/data/wedding'

const lightboxIndex = ref<number | null>(null)

const currentPhoto = computed<WeddingPhoto | null>(() => {
  if (lightboxIndex.value === null) return null
  return WEDDING_DATA.gallery[lightboxIndex.value] ?? null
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
  const total = WEDDING_DATA.gallery.length
  lightboxIndex.value = (lightboxIndex.value - 1 + total) % total
}

function nextPhoto() {
  if (lightboxIndex.value === null) return
  const total = WEDDING_DATA.gallery.length
  lightboxIndex.value = (lightboxIndex.value + 1) % total
}

function onKeydown(event: KeyboardEvent) {
  if (lightboxIndex.value === null) return
  if (event.key === 'Escape') closeLightbox()
  else if (event.key === 'ArrowLeft') prevPhoto()
  else if (event.key === 'ArrowRight') nextPhoto()
}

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
  <section id="cap-doi" class="relative overflow-x-clip bg-[#F2EBE0] py-20 sm:py-28">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <!-- Formal Vietnamese wedding announcement -->
      <div v-reveal="{ variant: 'up' }" class="mx-auto max-w-3xl text-center">
        <div class="ornament-rule mb-5 text-[#8A1525]" aria-hidden="true">
          <Heart class="h-4 w-4 fill-current" />
        </div>
        <h2 class="font-display text-3xl font-medium tracking-tight text-[#1E1916] sm:text-4xl lg:text-5xl">
          Trân trọng báo tin Lễ Vu Quy &amp; Lễ Thành Hôn
        </h2>
        <p class="mx-auto mt-5 max-w-2xl text-justify text-base leading-relaxed text-[#554A44]">
          Giữa muôn vàn ngã rẽ của cuộc đời, điều kỳ diệu nhất là gặp đúng người để nắm tay đi qua
          mọi nắng mưa — và hôm nay, hai trái tim cùng chung một nhịp đập dưới mái nhà mang tên
          hạnh phúc.
        </p>
      </div>

      <!-- Crimson Ao Dai formal portrait breaking up text blocks -->
      <div v-reveal="{ variant: 'scale', delay: 80 }" class="mx-auto mt-10 max-w-sm sm:max-w-md">
        <figure
          class="overflow-hidden rounded-2xl border border-[#1E1916]/10 bg-[#FBF8F3] p-2.5 shadow-[var(--shadow-editorial)]"
        >
          <img
            :src="WEDDING_DATA.coupleAccentThumbs.aodaiFormal"
            :srcset="`${WEDDING_DATA.coupleAccentThumbs.aodaiFormal} 680w, ${WEDDING_DATA.coupleAccentPhotos.aodaiFormal} 1280w`"
            sizes="(max-width: 640px) 92vw, 448px"
            alt="Phùng Quang Công và Nguyễn Thị Huyền khoác tay trang trọng trong tà áo dài đỏ cầm hoa"
            width="680"
            height="1020"
            loading="lazy"
            decoding="async"
            class="aspect-[2/3] w-full rounded-xl object-cover"
          >
        </figure>
      </div>

      <!-- Couple narrative -->
      <div class="mx-auto mt-12 max-w-4xl border-t border-[#1E1916]/14 pt-10">
        <div class="grid gap-8 sm:grid-cols-2 sm:gap-12">
          <!-- Groom portrait narrative -->
          <article v-reveal="{ variant: 'up', delay: 80 }" class="space-y-2.5">
            <h3 class="font-display text-3xl font-medium text-[#1E1916]">
              {{ WEDDING_DATA.couple.groomFullName }}
            </h3>
            <p class="text-sm font-medium text-[#8A1525]">
              Chú rể
            </p>
            <p class="pt-1 text-justify text-base leading-relaxed text-[#554A44]">
              {{ WEDDING_DATA.couple.groomBio }}
            </p>
          </article>

          <!-- Bride portrait narrative -->
          <article v-reveal="{ variant: 'up', delay: 160 }" class="space-y-2.5">
            <h3 class="font-display text-3xl font-medium text-[#1E1916]">
              {{ WEDDING_DATA.couple.brideFullName }}
            </h3>
            <p class="text-sm font-medium text-[#8A1525]">
              Cô dâu
            </p>
            <p class="pt-1 text-justify text-base leading-relaxed text-[#554A44]">
              {{ WEDDING_DATA.couple.brideBio }}
            </p>
          </article>
        </div>

        <!-- Remaining wedding photos in a vertical 2-col (mobile) / 3-col (desktop) grid -->
        <div class="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5">
          <button
            v-for="(photo, index) in WEDDING_DATA.gallery"
            :key="photo.id"
            v-reveal="{ variant: 'scale', delay: (index % 3) * 80 }"
            type="button"
            class="group cursor-pointer overflow-hidden rounded-xl border border-[#1E1916]/10 bg-[#FBF8F3] p-1.5 text-left shadow-[var(--shadow-card)] transition duration-300 hover:shadow-[var(--shadow-editorial)] sm:p-2"
            :aria-label="`Xem ảnh lớn: ${photo.caption}`"
            @click="openLightbox(index)"
          >
            <div class="overflow-hidden rounded-lg">
              <img
                :src="photo.thumbSrc"
                :srcset="`${photo.thumbSrc} 680w, ${photo.src} 1280w`"
                sizes="(max-width: 640px) 46vw, 290px"
                :alt="photo.alt"
                width="680"
                height="1020"
                loading="lazy"
                decoding="async"
                class="aspect-[2/3] w-full object-cover object-top transition duration-700 ease-out group-hover:scale-[1.03]"
              >
            </div>
          </button>
        </div>
      </div>
    </div>

    <!-- Fullscreen lightbox on tap -->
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
          <div class="flex w-full max-w-5xl items-center justify-between pb-4 text-[#FAF5ED]">
            <div class="text-sm text-[#E2D5C5] tabular-nums">
              {{ lightboxIndex + 1 }} / {{ WEDDING_DATA.gallery.length }}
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
