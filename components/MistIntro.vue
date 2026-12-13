<script setup lang="ts">
import { Heart, Sparkles } from 'lucide-vue-next'
import { WEDDING_DATA } from '~/data/wedding'

const props = defineProps<{
  replayKey: number
}>()

const emit = defineEmits<{
  (e: 'parting'): void
  (e: 'opened'): void
  (e: 'user-interact'): void
}>()

type Stage = 'ready' | 'enter' | 'wave' | 'meet' | 'parting' | 'gone'
const stage = ref<Stage>('ready')

let timers: ReturnType<typeof setTimeout>[] = []
let rafIds: number[] = []

// Deterministic stardust positions so SSR & client match with zero hydration drift
const stardust = [
  { left: '8%', top: '14%', size: 4, delay: '0s', duration: '3.2s' },
  { left: '19%', top: '34%', size: 3, delay: '0.6s', duration: '2.8s' },
  { left: '28%', top: '18%', size: 5, delay: '1.1s', duration: '3.6s' },
  { left: '42%', top: '12%', size: 3, delay: '0.4s', duration: '3.1s' },
  { left: '58%', top: '15%', size: 4, delay: '0.9s', duration: '2.9s' },
  { left: '72%', top: '20%', size: 5, delay: '0.2s', duration: '3.5s' },
  { left: '84%', top: '32%', size: 3, delay: '1.4s', duration: '3.0s' },
  { left: '91%', top: '16%', size: 4, delay: '0.7s', duration: '3.4s' },
  { left: '14%', top: '68%', size: 4, delay: '1.2s', duration: '3.3s' },
  { left: '26%', top: '80%', size: 3, delay: '0.3s', duration: '2.7s' },
  { left: '76%', top: '76%', size: 4, delay: '0.8s', duration: '3.2s' },
  { left: '88%', top: '66%', size: 3, delay: '1.5s', duration: '3.1s' },
  { left: '50%', top: '86%', size: 4, delay: '0.5s', duration: '3.0s' },
  { left: '36%', top: '72%', size: 3, delay: '1.0s', duration: '3.5s' },
] as const

// 10 deterministic floating mini hearts blooming when the couple meets center-stage
const burstHearts = [
  { tx: '-72px', ty: '-74px', scale: 0.92, delay: '0ms', color: '#DEC18A' },
  { tx: '70px', ty: '-80px', scale: 1.0, delay: '60ms', color: '#F7A8B8' },
  { tx: '-36px', ty: '-108px', scale: 0.8, delay: '120ms', color: '#FAF5ED' },
  { tx: '34px', ty: '-112px', scale: 0.88, delay: '90ms', color: '#DEC18A' },
  { tx: '0px', ty: '-128px', scale: 1.15, delay: '30ms', color: '#F38BA0' },
  { tx: '-94px', ty: '-38px', scale: 0.74, delay: '150ms', color: '#FAF5ED' },
  { tx: '92px', ty: '-40px', scale: 0.76, delay: '140ms', color: '#DEC18A' },
  { tx: '-54px', ty: '-54px', scale: 0.68, delay: '220ms', color: '#F9BEC7' },
  { tx: '56px', ty: '-56px', scale: 0.72, delay: '240ms', color: '#F5DFB0' },
  { tx: '-14px', ty: '-92px', scale: 0.66, delay: '280ms', color: '#FFE5EC' },
] as const

// 8 deterministic celebratory golden/blush 4-point sparkles & petals
const celebrationSparkles = [
  { tx: '-108px', ty: '-64px', rot: '22deg', size: 14, delay: '80ms', color: '#F5DFB0' },
  { tx: '110px', ty: '-68px', rot: '-18deg', size: 15, delay: '110ms', color: '#E8C882' },
  { tx: '-84px', ty: '-106px', rot: '40deg', size: 12, delay: '180ms', color: '#FFE5EC' },
  { tx: '82px', ty: '-110px', rot: '-35deg', size: 13, delay: '160ms', color: '#F5DFB0' },
  { tx: '-124px', ty: '-16px', rot: '15deg', size: 11, delay: '210ms', color: '#E8C882' },
  { tx: '122px', ty: '-20px', rot: '-28deg', size: 11, delay: '230ms', color: '#FAF5ED' },
  { tx: '-24px', ty: '-134px', rot: '10deg', size: 13, delay: '130ms', color: '#DEC18A' },
  { tx: '28px', ty: '-132px', rot: '-12deg', size: 12, delay: '170ms', color: '#F7A8B8' },
] as const

function clearAllTimers() {
  for (const id of timers) {
    clearTimeout(id)
  }
  timers = []

  for (const id of rafIds) {
    cancelAnimationFrame(id)
  }
  rafIds = []
}

function schedule(fn: () => void, ms: number) {
  timers.push(setTimeout(fn, ms))
}

function scheduleRaf(fn: () => void) {
  const id = requestAnimationFrame(() => {
    rafIds = rafIds.filter((item) => item !== id)
    fn()
  })
  rafIds.push(id)
}

function triggerOpen(fromUser = false) {
  if (fromUser) {
    emit('user-interact')
  }
  if (stage.value === 'parting' || stage.value === 'gone') return
  clearAllTimers()
  stage.value = 'parting'
  emit('parting')
  schedule(() => {
    stage.value = 'gone'
    emit('opened')
  }, 1400)
}

function startSequence(isReplay = false) {
  clearAllTimers()
  if (typeof window === 'undefined') return

  const skipIntro =
    !isReplay && new URLSearchParams(window.location.search).get('skipIntro') === '1'
  if (skipIntro) {
    stage.value = 'gone'
    emit('parting')
    emit('opened')
    return
  }

  const previewStage = !isReplay
    ? new URLSearchParams(window.location.search).get('introStage')
    : null
  if (previewStage === 'wave' || previewStage === 'meet') {
    stage.value = previewStage
    return
  }

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (prefersReduced) {
    // Keep a calm static welcoming scene rather than flashing/closing immediately on mount
    stage.value = 'meet'
    schedule(() => {
      triggerOpen(false)
    }, 11500)
    return
  }

  // Paint initial off-stage pose cleanly before triggering Act 1 transition
  stage.value = 'ready'
  scheduleRaf(() => {
    scheduleRaf(() => {
      if (stage.value === 'ready') {
        stage.value = 'enter'
      }
    })
  })

  // Act 2: Pause to greet guests with speech bubbles & articulated waving hands
  schedule(() => {
    if (stage.value === 'enter' || stage.value === 'ready') {
      stage.value = 'wave'
    }
  }, 1650)

  // Act 3: Couple runs smoothly together, celebrates with a joyful jump & heart shower
  schedule(() => {
    if (stage.value === 'wave' || stage.value === 'enter') {
      stage.value = 'meet'
    }
  }, 4300)

  // Act 4: Automatically part crimson velvet curtains after giving guests time to enjoy the couple
  schedule(() => {
    triggerOpen(false)
  }, 11500)
}

onMounted(() => {
  startSequence(false)
})

watch(
  () => props.replayKey,
  (val) => {
    if (val > 0) {
      startSequence(true)
    }
  },
)

onBeforeUnmount(() => {
  clearAllTimers()
})
</script>

<template>
  <div
    v-if="stage !== 'gone'"
    class="couple-intro fixed inset-0 z-50 h-[100dvh] w-full max-w-full overflow-hidden select-none"
    :class="[`stage-${stage}`]"
    role="dialog"
    aria-label="Hoạt cảnh mở màn cô dâu Nguyễn Thị Huyền và chú rể Phùng Quang Công"
  >
    <!-- Parting Crimson Velvet Stage Curtains -->
    <div class="curtain-half curtain-left absolute inset-y-0 left-0 w-1/2" aria-hidden="true">
      <div class="curtain-sheen-left h-full w-full" />
      <div class="curtain-edge-right absolute inset-y-0 right-0 w-px bg-[#DEC18A]/35" />
    </div>
    <div class="curtain-half curtain-right absolute inset-y-0 right-0 w-1/2" aria-hidden="true">
      <div class="curtain-sheen-right h-full w-full" />
      <div class="curtain-edge-left absolute inset-y-0 left-0 w-px bg-[#DEC18A]/35" />
    </div>

    <!-- Warm golden spotlight & twinkling stardust -->
    <div class="intro-atmosphere pointer-events-none absolute inset-0" aria-hidden="true">
      <div
        class="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_46%,rgba(222,193,138,0.22),transparent_60%)]"
      />
      <span
        v-for="(star, i) in stardust"
        :key="i"
        class="stardust-dot absolute rounded-full bg-[#F5DFB0]"
        :style="{
          left: star.left,
          top: star.top,
          width: `${star.size}px`,
          height: `${star.size}px`,
          animationDelay: star.delay,
          animationDuration: star.duration,
        }"
      />
    </div>

    <!-- Main Interactive Animated Stage -->
    <div
      class="intro-stage relative z-10 mx-auto flex h-full w-full max-w-4xl flex-col items-center justify-between px-3 py-5 text-center sm:px-4 sm:py-10"
    >
      <!-- Top Golden Script Header -->
      <div class="intro-header flex flex-col items-center">
        <p class="font-script text-4xl leading-none text-[#E8C882] drop-shadow-[0_4px_14px_rgba(0,0,0,0.35)] sm:text-6xl">
          Wedding Day
        </p>
        <p class="mt-1.5 font-display text-xs tracking-[0.22em] text-[#FAF5ED]/90 uppercase tabular-nums sm:mt-2 sm:text-base">
          {{ WEDDING_DATA.date.fullDisplay }}
        </p>
      </div>

      <!-- Center Animated Character Theater -->
      <div class="relative flex w-full flex-1 flex-col items-center justify-center py-2">
        <!-- Dynamic Invitation Caption -->
        <div class="intro-copy-wrap relative mb-2 min-h-[3.75rem] w-full max-w-xl px-1 sm:mb-5 sm:min-h-[4.25rem]">
          <div class="copy-enter transition-all duration-500">
            <p class="font-display text-lg leading-snug font-medium text-[#FAF5ED] sm:text-2xl">
              {{ WEDDING_DATA.couple.groomFullName }}
              <span class="font-script mx-1 text-2xl text-[#E8C882] sm:mx-1.5 sm:text-3xl">&amp;</span>
              {{ WEDDING_DATA.couple.brideFullName }}
            </p>
            <p class="mt-1 text-xs tracking-[0.18em] text-[#E2D5C5] uppercase sm:text-sm">
              Trân trọng kính mời
            </p>
          </div>

          <div class="copy-meet absolute inset-0 flex flex-col items-center justify-center transition-all duration-500">
            <p class="font-display text-xl font-semibold text-[#FAF5ED] sm:text-3xl">
              Hân hoan đón chào Quý khách
            </p>
            <p class="mt-1 text-[11px] tracking-[0.1em] text-[#E8C882] uppercase sm:text-sm sm:tracking-[0.14em]">
              Cùng chung vui ngày trọng đại của Công &amp; Huyền
            </p>
          </div>
        </div>

        <!-- Characters Stage (centered strictly around left-1/2 vertical curtain seam) -->
        <div
          class="characters-stage relative h-[215px] w-full max-w-[540px] cursor-pointer sm:h-[330px] md:h-[360px]"
          title="Chạm để mở thiệp cưới"
          @click="triggerOpen(true)"
        >
          <!-- Pure CSS radial golden halo glow (centered strictly by CSS transform only) -->
          <div
            class="couple-halo pointer-events-none absolute bottom-0 left-1/2 h-56 w-80 sm:h-80 sm:w-[460px]"
            aria-hidden="true"
          />

          <!-- Heart & Sparkle Burst centered symmetrically between both characters -->
          <div
            class="heart-burst-origin pointer-events-none absolute top-[30%] left-1/2 z-20 -translate-x-1/2 -translate-y-1/2"
            aria-hidden="true"
          >
            <!-- Central glowing heart badge -->
            <div class="center-heart-pop flex h-12 w-12 items-center justify-center rounded-full border border-[#FFE5EC]/30 bg-[#FAF5ED]/20 shadow-[0_0_24px_rgba(242,125,147,0.45)] sm:h-14 sm:w-14">
              <Heart class="h-7 w-7 fill-[#F27D93] text-[#FFE5EC] sm:h-8 sm:w-8" />
            </div>

            <!-- Radiating floating mini hearts -->
            <svg
              v-for="(h, idx) in burstHearts"
              :key="`heart-${idx}`"
              viewBox="0 0 24 24"
              class="burst-heart-particle absolute top-1/2 left-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2"
              :style="{
                '--tx': h.tx,
                '--ty': h.ty,
                '--sc': h.scale,
                '--delay': h.delay,
                color: h.color,
              }"
              fill="currentColor"
            >
              <path
                d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
              />
            </svg>

            <!-- Golden confetti 4-point sparkles -->
            <svg
              v-for="(sp, idx) in celebrationSparkles"
              :key="`spark-${idx}`"
              viewBox="0 0 24 24"
              class="celebration-sparkle absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
              :style="{
                '--tx': sp.tx,
                '--ty': sp.ty,
                '--rot': sp.rot,
                '--delay': sp.delay,
                width: `${sp.size}px`,
                height: `${sp.size}px`,
                color: sp.color,
              }"
              fill="currentColor"
            >
              <path d="M12 2L14.3 9.7L22 12L14.3 14.3L12 22L9.7 14.3L2 12L9.7 9.7L12 2Z" />
            </svg>
          </div>

          <!-- BRIDE (Nguyễn Thị Huyền) — anchored on headCenterX=49.3% & footCenterX=50.1% -->
          <div class="character-actor actor-bride group absolute bottom-0 left-1/2 z-10">
            <div class="actor-hop hop-bride relative">
              <!-- Cute speech bubble centered strictly over tiara (49.3%) at matched vertical elevation -->
              <div class="speech-bubble bubble-bride absolute bottom-[calc(100%+10px)] left-[49.3%] z-20 whitespace-nowrap rounded-full border border-[#DEC18A]/55 bg-[#FAF5ED] px-2.5 py-0.5 text-[10px] font-medium text-[#6E111E] shadow-md sm:bottom-[calc(100%+16px)] sm:px-3.5 sm:py-1 sm:text-xs md:bottom-[calc(100%+17px)]">
                <span>Chào bạn tới dự!</span>
              </div>

              <div class="actor-lean lean-bride">
                <div class="character-rig rig-bride relative aspect-[519/978] h-[155px] transition-transform duration-300 group-hover:scale-[1.03] sm:h-[255px] md:h-[285px]">
                  <img
                    src="/intro-bride-base.webp"
                    alt="Nhân vật chibi 3D cô dâu Nguyễn Thị Huyền mặc váy cưới trắng"
                    width="519"
                    height="978"
                    loading="eager"
                    fetchpriority="high"
                    decoding="async"
                    class="pointer-events-none block h-full w-full select-none object-contain"
                  >
                  <img
                    src="/intro-bride-hand.webp"
                    alt=""
                    aria-hidden="true"
                    width="519"
                    height="978"
                    loading="eager"
                    fetchpriority="high"
                    decoding="async"
                    class="articulated-hand bride-hand pointer-events-none absolute inset-0 h-full w-full select-none object-contain"
                  >

                  <!-- Fingertip SVG glints pulsing while bride waves -->
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    class="hand-sparkle hand-sparkle-1 pointer-events-none absolute top-[25%] right-[1%] h-3.5 w-3.5 text-[#F5DFB0] sm:h-4 sm:w-4"
                    fill="currentColor"
                  >
                    <path d="M12 2L14.3 9.7L22 12L14.3 14.3L12 22L9.7 14.3L2 12L9.7 9.7L12 2Z" />
                  </svg>
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    class="hand-sparkle hand-sparkle-2 pointer-events-none absolute top-[21%] right-[9%] h-2.5 w-2.5 text-[#FFE5EC] sm:h-3 sm:w-3"
                    fill="currentColor"
                  >
                    <path d="M12 2L14.3 9.7L22 12L14.3 14.3L12 22L9.7 14.3L2 12L9.7 9.7L12 2Z" />
                  </svg>
                </div>
              </div>
            </div>

            <!-- Soft radial ground shadow centered on Bride skirt hem (50.1%) -->
            <div
              class="actor-shadow shadow-bride pointer-events-none absolute -bottom-1.5 left-[50.1%] h-3.5 w-20 rounded-full sm:h-4 sm:w-32"
              aria-hidden="true"
            />
          </div>

          <!-- GROOM (Phùng Quang Công) — anchored on headCenterX=59.8% & footCenterX=57.1% -->
          <div class="character-actor actor-groom group absolute bottom-0 left-1/2 z-10">
            <div class="actor-hop hop-groom relative">
              <!-- Cute speech bubble centered strictly over Groom head (59.8%) at same elevation as Bride -->
              <div class="speech-bubble bubble-groom absolute bottom-[calc(100%+4px)] left-[59.8%] z-20 whitespace-nowrap rounded-full border border-[#DEC18A]/55 bg-[#FAF5ED] px-2.5 py-0.5 text-[10px] font-medium text-[#6E111E] shadow-md sm:bottom-[calc(100%+6px)] sm:px-3.5 sm:py-1 sm:text-xs md:bottom-[calc(100%+6px)]">
                <span>Tụi mình cưới rồi!</span>
              </div>

              <div class="actor-lean lean-groom">
                <div class="character-rig rig-groom relative aspect-[431/990] h-[161px] transition-transform duration-300 group-hover:scale-[1.03] sm:h-[265px] md:h-[296px]">
                  <!-- Groom's waving hand renders BEHIND cuff/jacket so rotated wrist glides seamlessly -->
                  <img
                    src="/intro-groom-hand.webp"
                    alt=""
                    aria-hidden="true"
                    width="431"
                    height="990"
                    loading="eager"
                    fetchpriority="high"
                    decoding="async"
                    class="articulated-hand groom-hand pointer-events-none absolute inset-0 h-full w-full select-none object-contain"
                  >
                  <img
                    src="/intro-groom-base.webp"
                    alt="Nhân vật chibi 3D chú rể Phùng Quang Công mặc vest đen đeo kính tròn"
                    width="431"
                    height="990"
                    loading="eager"
                    fetchpriority="high"
                    decoding="async"
                    class="pointer-events-none relative block h-full w-full select-none object-contain"
                  >

                  <!-- Fingertip SVG glints pulsing while groom waves -->
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    class="hand-sparkle hand-sparkle-1 pointer-events-none absolute top-[29%] left-[1%] h-3.5 w-3.5 text-[#F5DFB0] sm:h-4 sm:w-4"
                    fill="currentColor"
                  >
                    <path d="M12 2L14.3 9.7L22 12L14.3 14.3L12 22L9.7 14.3L2 12L9.7 9.7L12 2Z" />
                  </svg>
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    class="hand-sparkle hand-sparkle-2 pointer-events-none absolute top-[25%] left-[9%] h-2.5 w-2.5 text-[#FFE5EC] sm:h-3 sm:w-3"
                    fill="currentColor"
                  >
                    <path d="M12 2L14.3 9.7L22 12L14.3 14.3L12 22L9.7 14.3L2 12L9.7 9.7L12 2Z" />
                  </svg>
                </div>
              </div>
            </div>

            <!-- Soft radial ground shadow centered strictly on Groom shoes (57.1%) -->
            <div
              class="actor-shadow shadow-groom pointer-events-none absolute -bottom-1.5 left-[57.1%] h-3.5 w-16 rounded-full sm:h-4 sm:w-28"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>

      <!-- Bottom Open Action -->
      <div class="intro-footer flex flex-col items-center gap-2 sm:gap-2.5">
        <button
          type="button"
          class="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#E8C882]/70 bg-[#FAF5ED] px-6 py-2.5 text-sm font-semibold text-[#6E111E] shadow-[0_14px_30px_-10px_rgba(0,0,0,0.5)] transition duration-200 hover:scale-[1.03] hover:bg-[#E8C882] hover:text-[#1E1916] sm:px-7 sm:py-3"
          @click="triggerOpen(true)"
        >
          <Sparkles class="h-4 w-4" aria-hidden="true" />
          <span>Mở thiệp mời</span>
        </button>
        <p class="text-[11px] tracking-[0.14em] text-[#E2D5C5]/75">
          Chạm vào nút hoặc cô dâu chú rể để mở ngay
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* =========================================================
   Responsive Symmetrical Gaps From Center Curtain Seam (left-1/2)
   ========================================================= */
.couple-intro {
  --hop-peak: -14px;
  --jump-peak: -18px;
  --start-gap: 132px;
  --wave-gap: 72px;
  --meet-gap: 58px;
  --part-gap: 96px;
}

.actor-bride {
  --body-cx: -49.3%;
}

.actor-groom {
  --body-cx: -59.8%;
}

@media (min-width: 640px) {
  .couple-intro {
    --hop-peak: -20px;
    --jump-peak: -26px;
    --start-gap: 215px;
    --wave-gap: 102px;
    --meet-gap: 74px;
    --part-gap: 145px;
  }
}

@media (min-width: 768px) {
  .couple-intro {
    --start-gap: 240px;
    --wave-gap: 112px;
    --meet-gap: 82px;
    --part-gap: 162px;
  }
}

/* =========================================================
   Crimson Velvet Curtains
   ========================================================= */
.curtain-half {
  background: linear-gradient(160deg, #741220 0%, #580C17 55%, #3E0710 100%);
  transition:
    transform 1.3s cubic-bezier(0.22, 1, 0.36, 1),
    opacity 0.95s ease 0.3s;
  will-change: transform, opacity;
}

.curtain-sheen-left {
  background: repeating-linear-gradient(
    90deg,
    rgba(255, 255, 255, 0.03) 0px,
    rgba(0, 0, 0, 0.08) 46px,
    rgba(255, 255, 255, 0.025) 92px
  );
}

.curtain-sheen-right {
  background: repeating-linear-gradient(
    90deg,
    rgba(0, 0, 0, 0.08) 0px,
    rgba(255, 255, 255, 0.03) 46px,
    rgba(0, 0, 0, 0.07) 92px
  );
}

.stage-parting {
  pointer-events: none;
}

.stage-parting .curtain-left {
  transform: translate3d(-104%, 0, 0);
}

.stage-parting .curtain-right {
  transform: translate3d(104%, 0, 0);
}

.stage-parting .intro-atmosphere,
.stage-parting .intro-header,
.stage-parting .intro-copy-wrap,
.stage-parting .intro-footer {
  opacity: 0;
  transform: scale3d(0.96, 0.96, 1);
  transition:
    opacity 0.55s ease,
    transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
}

/* =========================================================
   Twinkling Stardust
   ========================================================= */
@keyframes twinkleStar {
  0%,
  100% {
    opacity: 0.2;
    transform: scale3d(0.75, 0.75, 1);
  }
  50% {
    opacity: 0.9;
    transform: scale3d(1.25, 1.25, 1);
  }
}

.stardust-dot {
  animation: twinkleStar 3.2s ease-in-out infinite;
}

/* =========================================================
   Copy Crossfade
   ========================================================= */
.copy-meet {
  opacity: 0;
  transform: translate3d(0, 10px, 0) scale3d(0.96, 0.96, 1);
}

.stage-meet .copy-enter,
.stage-parting .copy-enter {
  opacity: 0;
  transform: translate3d(0, -10px, 0);
}

.stage-meet .copy-meet {
  opacity: 1;
  transform: translate3d(0, 0, 0) scale3d(1, 1, 1);
}

.stage-parting .copy-meet {
  opacity: 0;
}

/* =========================================================
   Center Stage Golden Halo (pure gradient, zero blur filter)
   ========================================================= */
@keyframes haloGlow {
  0%,
  100% {
    opacity: 0.72;
    transform: translate3d(-50%, 0, 0) scale3d(0.96, 0.96, 1);
  }
  50% {
    opacity: 1;
    transform: translate3d(-50%, 0, 0) scale3d(1.06, 1.06, 1);
  }
}

.couple-halo {
  background: radial-gradient(
    closest-side,
    rgba(232, 200, 130, 0.34) 0%,
    rgba(242, 125, 147, 0.14) 52%,
    transparent 100%
  );
  transform: translate3d(-50%, 0, 0);
  opacity: 0;
  transition: opacity 0.75s ease-out;
  will-change: transform, opacity;
}

.stage-meet .couple-halo {
  opacity: 1;
  animation: haloGlow 2.8s ease-in-out infinite;
}

.stage-parting .couple-halo {
  opacity: 0;
}

/* =========================================================
   1. Horizontal Position Layer (.character-actor)
   ========================================================= */
.character-actor {
  will-change: transform, opacity;
  backface-visibility: hidden;
  transition:
    transform 1.35s cubic-bezier(0.22, 1, 0.36, 1),
    opacity 0.65s ease-out;
}

.stage-ready .actor-bride {
  opacity: 0;
  transform: translate3d(calc(var(--body-cx) - var(--start-gap)), 0, 0);
}

.stage-ready .actor-groom {
  opacity: 0;
  transform: translate3d(calc(var(--body-cx) + var(--start-gap)), 0, 0);
}

.stage-enter .actor-bride,
.stage-wave .actor-bride {
  opacity: 1;
  transform: translate3d(calc(var(--body-cx) - var(--wave-gap)), 0, 0);
}

.stage-enter .actor-groom,
.stage-wave .actor-groom {
  opacity: 1;
  transform: translate3d(calc(var(--body-cx) + var(--wave-gap)), 0, 0);
}

.stage-enter .actor-groom {
  transition-delay: 45ms;
}

.stage-meet .actor-bride {
  opacity: 1;
  transform: translate3d(calc(var(--body-cx) - var(--meet-gap)), 0, 0);
  transition:
    transform 1.05s cubic-bezier(0.37, 0, 0.23, 1),
    opacity 0.6s ease;
}

.stage-meet .actor-groom {
  opacity: 1;
  transform: translate3d(calc(var(--body-cx) + var(--meet-gap)), 0, 0);
  transition:
    transform 1.05s cubic-bezier(0.37, 0, 0.23, 1),
    opacity 0.6s ease;
}

.stage-parting .actor-bride {
  opacity: 0;
  transform: translate3d(calc(var(--body-cx) - var(--part-gap)), -8px, 0) scale3d(0.96, 0.96, 1);
  transition:
    transform 0.95s cubic-bezier(0.4, 0, 0.2, 1),
    opacity 0.7s ease;
}

.stage-parting .actor-groom {
  opacity: 0;
  transform: translate3d(calc(var(--body-cx) + var(--part-gap)), -8px, 0) scale3d(0.96, 0.96, 1);
  transition:
    transform 0.95s cubic-bezier(0.4, 0, 0.2, 1),
    opacity 0.7s ease;
}

/* =========================================================
   2. Vertical Physics Hops Layer (.actor-hop) — True Gravity Curves
   ========================================================= */
.actor-hop {
  will-change: transform;
  backface-visibility: hidden;
}

@keyframes enterWalkHop {
  0% {
    transform: translate3d(0, 0, 0);
    animation-timing-function: cubic-bezier(0.22, 0.61, 0.36, 1);
  }
  24% {
    transform: translate3d(0, var(--hop-peak), 0);
    animation-timing-function: cubic-bezier(0.55, 0.06, 0.68, 0.19);
  }
  50% {
    transform: translate3d(0, 0, 0);
    animation-timing-function: cubic-bezier(0.22, 0.61, 0.36, 1);
  }
  72% {
    transform: translate3d(0, calc(var(--hop-peak) * 0.72), 0);
    animation-timing-function: cubic-bezier(0.55, 0.06, 0.68, 0.19);
  }
  100% {
    transform: translate3d(0, 0, 0);
  }
}

@keyframes meetJoyHop {
  0% {
    transform: translate3d(0, 0, 0);
    animation-timing-function: cubic-bezier(0.22, 0.61, 0.36, 1);
  }
  44% {
    transform: translate3d(0, var(--jump-peak), 0);
    animation-timing-function: cubic-bezier(0.55, 0.06, 0.68, 0.19);
  }
  100% {
    transform: translate3d(0, 0, 0);
  }
}

.stage-enter .hop-bride {
  animation: enterWalkHop 1.25s linear forwards;
}

.stage-enter .hop-groom {
  animation: enterWalkHop 1.25s linear 45ms forwards;
}

.stage-meet .hop-bride {
  animation: meetJoyHop 0.86s linear 0.62s 1;
}

.stage-meet .hop-groom {
  animation: meetJoyHop 0.86s linear 0.68s 1;
}

/* =========================================================
   3. Affectionate Lean Layer (.actor-lean) — Spine-Aligned Origin
   ========================================================= */
.actor-lean {
  transition: transform 0.95s cubic-bezier(0.22, 1, 0.36, 1);
  will-change: transform;
  backface-visibility: hidden;
}

.lean-bride {
  transform-origin: 49.3% 100%;
}

.lean-groom {
  transform-origin: 59.8% 100%;
}

.stage-meet .lean-bride {
  transform: rotate(2.4deg);
}

.stage-meet .lean-groom {
  transform: rotate(-2.4deg);
}

/* =========================================================
   4. Continuous Idle Life Layer (.character-rig) — Spine-Aligned Origin
   ========================================================= */
.character-rig {
  will-change: transform;
  backface-visibility: hidden;
}

.rig-bride {
  transform-origin: 49.3% 100%;
}

.rig-groom {
  transform-origin: 59.8% 100%;
}

@keyframes gentleSwayBride {
  0%,
  100% {
    transform: translate3d(0, 0, 0) rotate(-0.8deg);
  }
  50% {
    transform: translate3d(0, -5px, 0) rotate(1.1deg);
  }
}

@keyframes gentleSwayGroom {
  0%,
  100% {
    transform: translate3d(0, 0, 0) rotate(0.8deg);
  }
  50% {
    transform: translate3d(0, -5px, 0) rotate(-1.1deg);
  }
}

.stage-enter .rig-bride,
.stage-wave .rig-bride,
.stage-meet .rig-bride,
.stage-parting .rig-bride {
  animation: gentleSwayBride 2.8s ease-in-out infinite;
}

.stage-enter .rig-groom,
.stage-wave .rig-groom,
.stage-meet .rig-groom,
.stage-parting .rig-groom {
  animation: gentleSwayGroom 2.8s ease-in-out 220ms infinite;
}

/* =========================================================
   5. Continuous Seamless Wrist Wave (.bride-hand / .groom-hand)
   ========================================================= */
.bride-hand {
  transform-origin: 85.2% 39.5%;
  will-change: transform;
  backface-visibility: hidden;
}

.groom-hand {
  transform-origin: 15.8% 41.9%;
  will-change: transform;
  backface-visibility: hidden;
}

/* Seamless continuous sine-like wrist sweep inside defect-free angle ranges */
@keyframes waveHandBride {
  0%,
  100% {
    transform: rotate(2deg);
  }
  50% {
    transform: rotate(-11deg);
  }
}

@keyframes waveHandGroom {
  0%,
  100% {
    transform: rotate(-2deg);
  }
  50% {
    transform: rotate(12deg);
  }
}

.stage-enter .bride-hand,
.stage-wave .bride-hand,
.stage-meet .bride-hand,
.stage-parting .bride-hand {
  animation: waveHandBride 1.35s ease-in-out infinite;
}

.stage-enter .groom-hand,
.stage-wave .groom-hand,
.stage-meet .groom-hand,
.stage-parting .groom-hand {
  animation: waveHandGroom 1.35s ease-in-out 120ms infinite;
}

/* Fingertip SVG sparkles while greeting & celebrating */
@keyframes sparkleTwinkle {
  0%,
  100% {
    opacity: 0.15;
    transform: scale3d(0.65, 0.65, 1) rotate(0deg);
  }
  50% {
    opacity: 1;
    transform: scale3d(1.18, 1.18, 1) rotate(28deg);
  }
}

.hand-sparkle {
  opacity: 0;
  transition: opacity 0.4s ease;
  will-change: transform, opacity;
}

.stage-wave .hand-sparkle-1,
.stage-meet .hand-sparkle-1 {
  animation: sparkleTwinkle 1.35s ease-in-out infinite;
}

.stage-wave .hand-sparkle-2,
.stage-meet .hand-sparkle-2 {
  animation: sparkleTwinkle 1.35s ease-in-out 380ms infinite;
}

/* =========================================================
   6. Soft Radial Ground Shadows Synced With Gravity Hops
   ========================================================= */
.actor-shadow {
  background: radial-gradient(
    ellipse at center,
    rgba(24, 2, 6, 0.62) 0%,
    rgba(24, 2, 6, 0.24) 50%,
    transparent 74%
  );
  transform: translate3d(-50%, 0, 0) scale3d(1, 1, 1);
  will-change: transform, opacity;
  transition: opacity 0.55s ease;
}

@keyframes shadowWalkHop {
  0% {
    opacity: 0.82;
    transform: translate3d(-50%, 0, 0) scale3d(1, 1, 1);
    animation-timing-function: cubic-bezier(0.22, 0.61, 0.36, 1);
  }
  24% {
    opacity: 0.38;
    transform: translate3d(-50%, 0, 0) scale3d(0.72, 0.72, 1);
    animation-timing-function: cubic-bezier(0.55, 0.06, 0.68, 0.19);
  }
  50% {
    opacity: 0.86;
    transform: translate3d(-50%, 0, 0) scale3d(1.04, 1.04, 1);
    animation-timing-function: cubic-bezier(0.22, 0.61, 0.36, 1);
  }
  72% {
    opacity: 0.46;
    transform: translate3d(-50%, 0, 0) scale3d(0.78, 0.78, 1);
    animation-timing-function: cubic-bezier(0.55, 0.06, 0.68, 0.19);
  }
  100% {
    opacity: 0.82;
    transform: translate3d(-50%, 0, 0) scale3d(1, 1, 1);
  }
}

@keyframes shadowJoyHop {
  0% {
    opacity: 0.84;
    transform: translate3d(-50%, 0, 0) scale3d(1, 1, 1);
    animation-timing-function: cubic-bezier(0.22, 0.61, 0.36, 1);
  }
  44% {
    opacity: 0.34;
    transform: translate3d(-50%, 0, 0) scale3d(0.66, 0.66, 1);
    animation-timing-function: cubic-bezier(0.55, 0.06, 0.68, 0.19);
  }
  100% {
    opacity: 0.84;
    transform: translate3d(-50%, 0, 0) scale3d(1, 1, 1);
  }
}

.stage-ready .actor-shadow {
  opacity: 0;
}

.stage-enter .shadow-bride {
  animation: shadowWalkHop 1.25s linear forwards;
}

.stage-enter .shadow-groom {
  animation: shadowWalkHop 1.25s linear 45ms forwards;
}

.stage-meet .shadow-bride {
  animation: shadowJoyHop 0.86s linear 0.62s 1;
}

.stage-meet .shadow-groom {
  animation: shadowJoyHop 0.86s linear 0.68s 1;
}

.stage-parting .actor-shadow {
  opacity: 0;
}

/* =========================================================
   Speech Bubbles (preserve -50% horizontal centering over headCenterX)
   ========================================================= */
.speech-bubble {
  opacity: 0;
  transform: translate3d(-50%, 10px, 0) scale3d(0.86, 0.86, 1);
  transition:
    opacity 0.42s cubic-bezier(0.16, 1, 0.3, 1),
    transform 0.48s cubic-bezier(0.16, 1, 0.3, 1);
  will-change: transform, opacity;
}

.stage-wave .bubble-bride,
.stage-meet .bubble-bride {
  opacity: 1;
  transform: translate3d(-50%, 0, 0) scale3d(1, 1, 1);
}

.stage-wave .bubble-groom,
.stage-meet .bubble-groom {
  opacity: 1;
  transform: translate3d(-50%, 0, 0) scale3d(1, 1, 1);
  transition-delay: 180ms;
}

.stage-parting .speech-bubble {
  opacity: 0;
  transform: translate3d(-50%, -6px, 0) scale3d(0.92, 0.92, 1);
}

/* =========================================================
   Celebration Heart Burst & Floating Hearts & Confetti Sparkles
   ========================================================= */
@keyframes centerHeartPop {
  0% {
    opacity: 0;
    transform: scale3d(0.3, 0.3, 1);
  }
  100% {
    opacity: 1;
    transform: scale3d(1, 1, 1);
  }
}

@keyframes heartBeat {
  0%,
  100% {
    transform: scale3d(1, 1, 1);
  }
  50% {
    transform: scale3d(1.12, 1.12, 1);
  }
}

@keyframes floatMiniHeart {
  0% {
    opacity: 0;
    transform: translate(-50%, -50%) translate3d(0, 12px, 0) scale3d(0.28, 0.28, 1);
  }
  25% {
    opacity: 1;
  }
  100% {
    opacity: 0;
    transform: translate(-50%, -50%) translate3d(var(--tx), var(--ty), 0) scale3d(var(--sc), var(--sc), 1);
  }
}

@keyframes sparkleBurstFloat {
  0% {
    opacity: 0;
    transform: translate(-50%, -50%) translate3d(0, 10px, 0) rotate(0deg) scale3d(0.2, 0.2, 1);
  }
  28% {
    opacity: 1;
  }
  70% {
    opacity: 0.9;
  }
  100% {
    opacity: 0;
    transform: translate(-50%, -50%) translate3d(var(--tx), var(--ty), 0) rotate(var(--rot)) scale3d(1.05, 1.05, 1);
  }
}

.heart-burst-origin {
  opacity: 0;
  transition: opacity 0.35s ease;
}

.stage-meet .heart-burst-origin {
  opacity: 1;
}

.stage-meet .center-heart-pop {
  animation:
    centerHeartPop 0.6s cubic-bezier(0.22, 1, 0.36, 1) 0.55s both,
    heartBeat 1.8s ease-in-out 1.2s infinite;
}

.stage-meet .burst-heart-particle {
  animation: floatMiniHeart 2.4s cubic-bezier(0.22, 1, 0.36, 1) calc(var(--delay) + 0.55s) infinite;
}

.celebration-sparkle {
  opacity: 0;
}

.stage-meet .celebration-sparkle {
  animation: sparkleBurstFloat 2.4s cubic-bezier(0.22, 1, 0.36, 1) calc(var(--delay) + 0.55s) infinite;
}

@media (prefers-reduced-motion: reduce) {
  .couple-intro * {
    animation: none !important;
    transition: none !important;
  }

  .couple-intro .burst-heart-particle,
  .couple-intro .celebration-sparkle {
    display: none;
  }
}
</style>
