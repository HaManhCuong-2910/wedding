<script setup lang="ts">
import { Heart } from 'lucide-vue-next'
import { WEDDING_DATA } from '~/data/wedding'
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
        <p class="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#554A44]">
          Giữa muôn vàn ngã rẽ của cuộc đời, điều kỳ diệu nhất là gặp đúng người để nắm tay đi qua
          mọi nắng mưa — và hôm nay, hai trái tim cùng chung một nhịp đập dưới mái nhà mang tên
          hạnh phúc.
        </p>
      </div>

      <!-- Two families formal header -->
      <div
        v-reveal="{ variant: 'up', delay: 100 }"
        class="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-8 border-y border-[#1E1916]/14 py-8 sm:grid-cols-2 sm:gap-12"
      >
        <div class="text-center sm:border-r sm:border-[#1E1916]/12 sm:pr-8">
          <h3 class="font-display text-xl font-semibold text-[#6E111E]">
            {{ WEDDING_DATA.couple.groomParents.title }}
          </h3>
          <p class="mt-3 text-base font-medium text-[#1E1916]">
            {{ WEDDING_DATA.couple.groomParents.father }}
          </p>
          <p class="mt-1 text-base font-medium text-[#1E1916]">
            {{ WEDDING_DATA.couple.groomParents.mother }}
          </p>
        </div>

        <div class="text-center sm:pl-4">
          <h3 class="font-display text-xl font-semibold text-[#6E111E]">
            {{ WEDDING_DATA.couple.brideParents.title }}
          </h3>
          <p class="mt-3 text-base font-medium text-[#1E1916]">
            {{ WEDDING_DATA.couple.brideParents.father }}
          </p>
          <p class="mt-1 text-base font-medium text-[#1E1916]">
            {{ WEDDING_DATA.couple.brideParents.mother }}
          </p>
        </div>
      </div>

      <!-- Asymmetric editorial portrait showcase in Crimson Ao Dai -->
      <div class="mt-16 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div v-reveal="{ variant: 'curtain' }" class="min-w-0 lg:col-span-5">
          <figure class="overflow-hidden rounded-2xl bg-[#6E111E] shadow-[var(--shadow-editorial)]">
            <img
              :src="WEDDING_DATA.coupleAccentThumbs.aodaiLantern"
              :srcset="`${WEDDING_DATA.coupleAccentThumbs.aodaiLantern} 680w, ${WEDDING_DATA.coupleAccentPhotos.aodaiLantern} 1280w`"
              sizes="(max-width: 1024px) 92vw, 460px"
              alt="Chú rể Phùng Quang Công và cô dâu Nguyễn Thị Huyền diện áo dài đỏ truyền thống cầm đèn Song Hỷ"
              width="680"
              height="1020"
              loading="lazy"
              decoding="async"
              class="aspect-[4/5] w-full object-cover object-bottom"
            >
          </figure>
        </div>

        <div class="min-w-0 space-y-10 lg:col-span-7">
          <div class="grid gap-8 sm:grid-cols-2">
            <!-- Groom portrait narrative -->
            <article v-reveal="{ variant: 'up', delay: 80 }" class="space-y-2.5">
              <h3 class="font-display text-3xl font-medium text-[#1E1916]">
                {{ WEDDING_DATA.couple.groomFullName }}
              </h3>
              <p class="text-sm font-medium text-[#8A1525]">
                Chú rể
              </p>
              <p class="pt-1 text-base leading-relaxed text-[#554A44]">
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
              <p class="pt-1 text-base leading-relaxed text-[#554A44]">
                {{ WEDDING_DATA.couple.brideBio }}
              </p>
            </article>
          </div>

          <!-- Secondary diptych pairing: Ao Dai formal & Alabaster Studio -->
          <div class="grid grid-cols-2 gap-4 sm:gap-6">
            <figure
              v-reveal="{ variant: 'scale', delay: 120 }"
              class="overflow-hidden rounded-xl border border-[#1E1916]/10 bg-[#FBF8F3] p-2 shadow-[var(--shadow-card)]"
            >
              <img
                :src="WEDDING_DATA.coupleAccentThumbs.aodaiFormal"
                :srcset="`${WEDDING_DATA.coupleAccentThumbs.aodaiFormal} 680w, ${WEDDING_DATA.coupleAccentPhotos.aodaiFormal} 1280w`"
                sizes="(max-width: 640px) 45vw, 290px"
                alt="Phùng Quang Công và Nguyễn Thị Huyền rạng rỡ trong tà áo dài đỏ"
                width="680"
                height="1020"
                loading="lazy"
                decoding="async"
                class="aspect-[3/4] w-full rounded-lg object-cover object-bottom"
              >
            </figure>

            <figure
              v-reveal="{ variant: 'scale', delay: 220 }"
              class="overflow-hidden rounded-xl border border-[#1E1916]/10 bg-[#FBF8F3] p-2 shadow-[var(--shadow-card)]"
            >
              <img
                :src="WEDDING_DATA.coupleAccentThumbs.studioWave"
                :srcset="`${WEDDING_DATA.coupleAccentThumbs.studioWave} 680w, ${WEDDING_DATA.coupleAccentPhotos.studioWave} 1280w`"
                sizes="(max-width: 640px) 45vw, 290px"
                alt="Cô dâu chú rể tươi cười vẫy chào khách mời trong studio hoa trắng"
                width="680"
                height="1020"
                loading="lazy"
                decoding="async"
                class="aspect-[3/4] w-full rounded-lg object-cover object-[50%_80%]"
              >
            </figure>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
