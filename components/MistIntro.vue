<script setup lang="ts">
import { Heart, Sparkles } from 'lucide-vue-next'
import { WEDDING_DATA } from '~/data/wedding'

const props = defineProps<{
  replayKey: number
}>()

const emit = defineEmits<{
  (e: 'opened'): void
  (e: 'user-interact'): void
}>()

type Stage = 'enter' | 'wave' | 'meet' | 'parting' | 'gone'
const stage = ref<Stage>('enter')

const timers: ReturnType<typeof setTimeout>[] = []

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
  while (timers.length) {
    const id = timers.pop()
    if (id) clearTimeout(id)
  }
}

function schedule(fn: () => void, ms: number) {
  timers.push(setTimeout(fn, ms))
}

function triggerOpen(fromUser = false) {
  if (fromUser) {
    emit('user-interact')
  }
  if (stage.value === 'parting' || stage.value === 'gone') return
  clearAllTimers()
  stage.value = 'parting'
  schedule(() => {
    stage.value = 'gone'
    emit('opened')
  }, 1250)
}

function startSequence(isReplay = false) {
  clearAllTimers()
  if (typeof window === 'undefined') return

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const hasSectionHash =
    !isReplay && Boolean(window.location.hash) && window.location.hash !== '#top'

  if (prefersReduced || hasSectionHash) {
    stage.value = 'gone'
    emit('opened')
    return
  }

  // Act 1: Chibi couple hops enthusiastically onto stage
  stage.value = 'enter'

  // Act 2: Pause to greet guests with speech bubbles & articulated waving hands
  schedule(() => {
    if (stage.value === 'enter') {
      stage.value = 'wave'
    }
  }, 1150)

  // Act 3: Couple runs together, celebrates with a synchronized joyful jump & heart shower
  schedule(() => {
    if (stage.value === 'wave' || stage.value === 'enter') {
      stage.value = 'meet'
    }
  }, 2550)

  // Act 4: Automatically part crimson velvet curtains to reveal the wedding invitation
  schedule(() => {
    triggerOpen(false)
  }, 5600)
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
            <p class="font-display text-xl font-semibold text-[#FAF5ED] drop-shadow-[0_4px_16px_rgba(0,0,0,0.35)] sm:text-3xl">
              Hân hoan đón chào Quý khách
            </p>
            <p class="mt-1 text-[11px] tracking-[0.1em] text-[#E8C882] uppercase sm:text-sm sm:tracking-[0.14em]">
              Cùng chung vui ngày trọng đại của Công &amp; Huyền
            </p>
          </div>
        </div>

        <!-- Characters Stage -->
        <div
          class="relative flex h-[205px] w-full max-w-[540px] cursor-pointer items-end justify-center gap-1 sm:h-[320px] sm:gap-2 md:h-[348px]"
          title="Chạm để mở thiệp cưới"
          @click="triggerOpen(true)"
        >
          <!-- Warm golden halo glow blooming behind the couple during celebration -->
          <div
            class="couple-halo pointer-events-none absolute bottom-4 left-1/2 h-44 w-56 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(232,200,130,0.34)_0%,rgba(242,125,147,0.16)_48%,transparent_72%)] blur-xl sm:h-72 sm:w-88"
            aria-hidden="true"
          />

          <!-- Heart & Sparkle Burst when the couple meets in the middle -->
          <div
            class="heart-burst-origin pointer-events-none absolute top-[32%] left-1/2 z-20 -translate-x-1/2 -translate-y-1/2"
            aria-hidden="true"
          >
            <!-- Central glowing heart badge -->
            <div class="center-heart-pop flex h-12 w-12 items-center justify-center rounded-full bg-[#FAF5ED]/16 backdrop-blur-xs sm:h-14 sm:w-14">
              <Heart class="h-7 w-7 fill-[#F27D93] text-[#FFE5EC] drop-shadow-[0_0_12px_rgba(242,125,147,0.75)] sm:h-8 sm:w-8" />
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

          <!-- BRIDE (Nguyễn Thị Huyền) — enters hopping from left, waves, jumps & leans in -->
          <div class="character-actor actor-bride group relative z-10 flex flex-col items-center">
            <!-- Cute speech bubble -->
            <div class="speech-bubble bubble-bride mb-1 max-w-[148px] truncate rounded-full border border-[#DEC18A]/55 bg-[#FAF5ED] px-2.5 py-0.5 text-[10px] font-medium text-[#6E111E] shadow-md sm:mb-1.5 sm:max-w-none sm:px-3.5 sm:py-1 sm:text-xs">
              <span>Chào bạn tới dự!</span>
            </div>

            <div class="character-rig rig-bride relative aspect-[519/978] h-[155px] max-w-[44vw] transition-transform duration-300 group-hover:scale-[1.04] drop-shadow-[0_14px_22px_rgba(32,3,8,0.45)] sm:h-[255px] sm:max-w-none md:h-[285px]">
              <img
                src="/intro-bride-base.png"
                alt="Nhân vật chibi 3D cô dâu Nguyễn Thị Huyền mặc váy cưới trắng"
                width="519"
                height="978"
                class="pointer-events-none block h-full w-full select-none object-contain"
              >
              <img
                src="/intro-bride-hand.png"
                alt=""
                aria-hidden="true"
                width="519"
                height="978"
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

            <!-- Reactive ground shadow synced with Bride hops -->
            <div
              class="actor-shadow shadow-bride pointer-events-none -mt-1.5 h-3.5 w-20 rounded-full bg-[#2A040A]/65 blur-[5px] sm:-mt-2 sm:h-4 sm:w-32 sm:blur-[7px]"
              aria-hidden="true"
            />
          </div>

          <!-- GROOM (Phùng Quang Công) — enters hopping from right, waves, jumps & leans in -->
          <div class="character-actor actor-groom group relative z-10 flex flex-col items-center">
            <!-- Cute speech bubble -->
            <div class="speech-bubble bubble-groom mb-1 max-w-[148px] truncate rounded-full border border-[#DEC18A]/55 bg-[#FAF5ED] px-2.5 py-0.5 text-[10px] font-medium text-[#6E111E] shadow-md sm:mb-1.5 sm:max-w-none sm:px-3.5 sm:py-1 sm:text-xs">
              <span>Tụi mình cưới rồi!</span>
            </div>

            <div class="character-rig rig-groom relative aspect-[431/990] h-[155px] max-w-[44vw] transition-transform duration-300 group-hover:scale-[1.04] drop-shadow-[0_14px_22px_rgba(32,3,8,0.45)] sm:h-[255px] sm:max-w-none md:h-[285px]">
              <!-- Groom's waving hand renders BEHIND cuff/jacket so rotated wrist glides seamlessly -->
              <img
                src="/intro-groom-hand.png"
                alt=""
                aria-hidden="true"
                width="431"
                height="990"
                class="articulated-hand groom-hand pointer-events-none absolute inset-0 h-full w-full select-none object-contain"
              >
              <img
                src="/intro-groom-base.png"
                alt="Nhân vật chibi 3D chú rể Phùng Quang Công mặc vest đen đeo kính tròn"
                width="431"
                height="990"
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

            <!-- Reactive ground shadow synced with Groom hops -->
            <div
              class="actor-shadow shadow-groom pointer-events-none -mt-1.5 h-3.5 w-16 rounded-full bg-[#2A040A]/65 blur-[5px] sm:-mt-2 sm:h-4 sm:w-28 sm:blur-[7px]"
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
   Responsive Stage Offsets & Jump Clearances
   ========================================================= */
.couple-intro {
  --hop-peak: -14px;
  --jump-peak: -18px;
}

.actor-bride {
  --enter-start-x: -72%;
  --enter-x: -18%;
  --meet-x: 4%;
}

.actor-groom {
  --enter-start-x: 72%;
  --enter-x: 18%;
  --meet-x: -4%;
}

@media (min-width: 640px) {
  .couple-intro {
    --hop-peak: -20px;
    --jump-peak: -26px;
  }
}

@media (max-width: 480px) {
  .actor-bride {
    --enter-start-x: -36%;
    --enter-x: -4%;
    --meet-x: 2%;
  }

  .actor-groom {
    --enter-start-x: 36%;
    --enter-x: 4%;
    --meet-x: -2%;
  }
}

/* =========================================================
   Crimson Velvet Curtains
   ========================================================= */
.curtain-half {
  background: linear-gradient(160deg, #741220 0%, #580C17 55%, #3E0710 100%);
  transition:
    transform 1.15s cubic-bezier(0.22, 1, 0.36, 1),
    opacity 0.9s ease 0.25s;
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
  transform: scale(0.96);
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
    transform: scale(0.75);
  }
  50% {
    opacity: 0.9;
    transform: scale(1.25);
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
  transform: translateY(10px) scale(0.96);
}

.stage-meet .copy-enter,
.stage-parting .copy-enter {
  opacity: 0;
  transform: translateY(-10px);
}

.stage-meet .copy-meet {
  opacity: 1;
  transform: translateY(0) scale(1);
}

.stage-parting .copy-meet {
  opacity: 0;
}

/* =========================================================
   Center Stage Golden Halo (blooms in Meet Act)
   ========================================================= */
@keyframes haloGlow {
  0%,
  100% {
    opacity: 0.72;
    transform: translateX(-50%) scale(0.96);
  }
  50% {
    opacity: 1;
    transform: translateX(-50%) scale(1.06);
  }
}

.couple-halo {
  opacity: 0;
  transition: opacity 0.7s ease-out;
}

.stage-meet .couple-halo {
  opacity: 1;
  animation: haloGlow 2.4s ease-in-out infinite;
}

.stage-parting .couple-halo {
  opacity: 0;
}

/* =========================================================
   Act 1: Hopping Entrance Choreography (0 -> 1.15s)
   ========================================================= */
@keyframes hopStepLeft {
  0% {
    opacity: 0;
    transform: translate3d(var(--enter-start-x), 0, 0) scale(0.88) rotate(-4deg);
  }
  18% {
    opacity: 1;
    transform: translate3d(calc(var(--enter-start-x) * 0.68), var(--hop-peak), 0) scale(0.96) rotate(3deg);
  }
  34% {
    transform: translate3d(calc(var(--enter-start-x) * 0.45), 2px, 0) scaleX(1.03) scaleY(0.94) rotate(-2deg);
  }
  54% {
    transform: translate3d(calc(var(--enter-start-x) * 0.25), calc(var(--hop-peak) * 0.78), 0) scale(0.98) rotate(3deg);
  }
  70% {
    transform: translate3d(calc(var(--enter-x) * 1.12), 2px, 0) scaleX(1.02) scaleY(0.95) rotate(-1.5deg);
  }
  85% {
    transform: translate3d(var(--enter-x), calc(var(--hop-peak) * 0.4), 0) scale(1.0) rotate(1.5deg);
  }
  100% {
    opacity: 1;
    transform: translate3d(var(--enter-x), 0, 0) scale(1) rotate(0deg);
  }
}

@keyframes hopStepRight {
  0% {
    opacity: 0;
    transform: translate3d(var(--enter-start-x), 0, 0) scale(0.88) rotate(4deg);
  }
  18% {
    opacity: 1;
    transform: translate3d(calc(var(--enter-start-x) * 0.68), var(--hop-peak), 0) scale(0.96) rotate(-3deg);
  }
  34% {
    transform: translate3d(calc(var(--enter-start-x) * 0.45), 2px, 0) scaleX(1.03) scaleY(0.94) rotate(2deg);
  }
  54% {
    transform: translate3d(calc(var(--enter-start-x) * 0.25), calc(var(--hop-peak) * 0.78), 0) scale(0.98) rotate(-3deg);
  }
  70% {
    transform: translate3d(calc(var(--enter-x) * 1.12), 2px, 0) scaleX(1.02) scaleY(0.95) rotate(1.5deg);
  }
  85% {
    transform: translate3d(var(--enter-x), calc(var(--hop-peak) * 0.4), 0) scale(1.0) rotate(-1.5deg);
  }
  100% {
    opacity: 1;
    transform: translate3d(var(--enter-x), 0, 0) scale(1) rotate(0deg);
  }
}

.character-actor {
  will-change: transform, opacity;
  transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.6s ease;
}

.stage-enter .actor-bride {
  animation: hopStepLeft 1.12s cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

.stage-enter .actor-groom {
  animation: hopStepRight 1.12s cubic-bezier(0.22, 1, 0.36, 1) 70ms forwards;
}

/* =========================================================
   Act 2: Stand Ready & Cheerful Sway (1.15s -> 2.55s)
   ========================================================= */
.stage-wave .actor-bride {
  transform: translate3d(var(--enter-x), 0, 0);
}

.stage-wave .actor-groom {
  transform: translate3d(var(--enter-x), 0, 0);
}

@keyframes rigIdleWaveLeft {
  0%,
  100% {
    transform: translateY(0) rotate(0deg) scale(1);
  }
  25% {
    transform: translateY(-5px) rotate(-2.4deg) scaleY(1.015);
  }
  50% {
    transform: translateY(0) rotate(1.8deg) scaleX(1.02) scaleY(0.985);
  }
  75% {
    transform: translateY(-4px) rotate(-1.8deg) scaleY(1.01);
  }
}

@keyframes rigIdleWaveRight {
  0%,
  100% {
    transform: translateY(0) rotate(0deg) scale(1);
  }
  25% {
    transform: translateY(-5px) rotate(2.4deg) scaleY(1.015);
  }
  50% {
    transform: translateY(0) rotate(-1.8deg) scaleX(1.02) scaleY(0.985);
  }
  75% {
    transform: translateY(-4px) rotate(1.8deg) scaleY(1.01);
  }
}

.stage-wave .rig-bride {
  animation: rigIdleWaveLeft 1.15s ease-in-out infinite;
  transform-origin: bottom center;
}

.stage-wave .rig-groom {
  animation: rigIdleWaveRight 1.15s ease-in-out 100ms infinite;
  transform-origin: bottom center;
}

/* =========================================================
   Articulated Waving Hands & Wrist Pivots
   ========================================================= */
.bride-hand {
  transform-origin: 85.2% 39.5%;
  will-change: transform;
}

.groom-hand {
  transform-origin: 15.8% 41.9%;
  will-change: transform;
}

/* Bride hand wave arc kept inside (-12deg..+8deg) seamless veil/wrist range */
@keyframes waveHandBride {
  0%,
  100% {
    transform: rotate(0deg);
  }
  18% {
    transform: rotate(-12deg);
  }
  36% {
    transform: rotate(7deg);
  }
  54% {
    transform: rotate(-11deg);
  }
  72% {
    transform: rotate(6deg);
  }
  88% {
    transform: rotate(-8deg);
  }
}

/* Groom hand wave arc kept inside (-6deg..+14deg) seamless cuff/wrist range */
@keyframes waveHandGroom {
  0%,
  100% {
    transform: rotate(0deg);
  }
  18% {
    transform: rotate(13deg);
  }
  36% {
    transform: rotate(-5deg);
  }
  54% {
    transform: rotate(12deg);
  }
  72% {
    transform: rotate(-4deg);
  }
  88% {
    transform: rotate(9deg);
  }
}

.stage-enter .bride-hand,
.stage-wave .bride-hand {
  animation: waveHandBride 0.95s ease-in-out infinite;
}

.stage-enter .groom-hand,
.stage-wave .groom-hand {
  animation: waveHandGroom 0.95s ease-in-out 90ms infinite;
}

.stage-meet .bride-hand {
  animation: waveHandBride 1.15s ease-in-out infinite;
}

.stage-meet .groom-hand {
  animation: waveHandGroom 1.15s ease-in-out 90ms infinite;
}

/* Fingertip SVG sparkles while greeting & celebrating */
@keyframes sparkleTwinkle {
  0%,
  100% {
    opacity: 0.15;
    transform: scale(0.65) rotate(0deg);
  }
  45% {
    opacity: 1;
    transform: scale(1.22) rotate(28deg);
  }
  70% {
    opacity: 0.45;
    transform: scale(0.88) rotate(50deg);
  }
}

.hand-sparkle {
  opacity: 0;
  transition: opacity 0.35s ease;
}

.stage-wave .hand-sparkle-1,
.stage-meet .hand-sparkle-1 {
  animation: sparkleTwinkle 1.05s ease-in-out infinite;
}

.stage-wave .hand-sparkle-2,
.stage-meet .hand-sparkle-2 {
  animation: sparkleTwinkle 1.05s ease-in-out 340ms infinite;
}

/* =========================================================
   Act 3: Meet Together, Joyful Celebration Jump & Sway
   ========================================================= */
@keyframes meetApproachLeft {
  0% {
    transform: translate3d(var(--enter-x), 0, 0);
  }
  42% {
    transform: translate3d(calc((var(--enter-x) + var(--meet-x)) * 0.5), var(--hop-peak), 0);
  }
  78% {
    transform: translate3d(var(--meet-x), 0, 0);
  }
  100% {
    transform: translate3d(var(--meet-x), 0, 0);
  }
}

@keyframes meetApproachRight {
  0% {
    transform: translate3d(var(--enter-x), 0, 0);
  }
  42% {
    transform: translate3d(calc((var(--enter-x) + var(--meet-x)) * 0.5), var(--hop-peak), 0);
  }
  78% {
    transform: translate3d(var(--meet-x), 0, 0);
  }
  100% {
    transform: translate3d(var(--meet-x), 0, 0);
  }
}

@keyframes celebrationJump {
  0% {
    transform: translateY(0) scaleX(1.04) scaleY(0.95) rotate(0deg);
  }
  38% {
    transform: translateY(var(--jump-peak)) scaleX(0.97) scaleY(1.04) rotate(0deg);
  }
  65% {
    transform: translateY(2px) scaleX(1.04) scaleY(0.94) rotate(0deg);
  }
  84% {
    transform: translateY(-6px) scaleX(0.99) scaleY(1.015) rotate(0deg);
  }
  100% {
    transform: translateY(0) scale(1) rotate(0deg);
  }
}

@keyframes affectionateSwayLeft {
  0%,
  100% {
    transform: translateY(0) rotate(2deg) scale(1);
  }
  50% {
    transform: translateY(-5px) rotate(3.8deg) scale(1.015);
  }
}

@keyframes affectionateSwayRight {
  0%,
  100% {
    transform: translateY(0) rotate(-2deg) scale(1);
  }
  50% {
    transform: translateY(-5px) rotate(-3.8deg) scale(1.015);
  }
}

.stage-meet .actor-bride {
  transform: translate3d(var(--meet-x), 0, 0);
  animation: meetApproachLeft 0.55s cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

.stage-meet .actor-groom {
  transform: translate3d(var(--meet-x), 0, 0);
  animation: meetApproachRight 0.55s cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

.stage-meet .rig-bride {
  transform-origin: bottom center;
  animation:
    celebrationJump 0.72s cubic-bezier(0.22, 1, 0.36, 1) 0.42s 1,
    affectionateSwayLeft 2.1s ease-in-out 1.15s infinite;
}

.stage-meet .rig-groom {
  transform-origin: bottom center;
  animation:
    celebrationJump 0.72s cubic-bezier(0.22, 1, 0.36, 1) 0.48s 1,
    affectionateSwayRight 2.1s ease-in-out 1.2s infinite;
}

.stage-parting .actor-bride {
  opacity: 0;
  transform: translate3d(calc(var(--meet-x) - 18%), -10px, 0) scale(0.96);
}

.stage-parting .actor-groom {
  opacity: 0;
  transform: translate3d(calc(var(--meet-x) + 18%), -10px, 0) scale(0.96);
}

/* =========================================================
   Reactive Ground Shadows Synced With Chibi Hops & Jumps
   ========================================================= */
@keyframes shadowHopPulse {
  0% {
    opacity: 0.3;
    transform: scaleX(0.65);
  }
  18% {
    opacity: 0.35;
    transform: scaleX(0.7);
  }
  34% {
    opacity: 0.85;
    transform: scaleX(1.08);
  }
  54% {
    opacity: 0.42;
    transform: scaleX(0.76);
  }
  70% {
    opacity: 0.85;
    transform: scaleX(1.06);
  }
  85% {
    opacity: 0.55;
    transform: scaleX(0.86);
  }
  100% {
    opacity: 0.8;
    transform: scaleX(1);
  }
}

@keyframes shadowMeetJump {
  0%,
  100% {
    opacity: 0.82;
    transform: scaleX(1);
  }
  38% {
    opacity: 0.36;
    transform: scaleX(0.68);
  }
  65% {
    opacity: 0.88;
    transform: scaleX(1.08);
  }
  84% {
    opacity: 0.62;
    transform: scaleX(0.86);
  }
}

.stage-enter .actor-shadow {
  animation: shadowHopPulse 1.12s cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

.stage-meet .actor-shadow {
  animation: shadowMeetJump 0.72s cubic-bezier(0.22, 1, 0.36, 1) 0.42s 1;
}

.stage-parting .actor-shadow {
  opacity: 0;
}

/* =========================================================
   Speech Bubbles
   ========================================================= */
.speech-bubble {
  opacity: 0;
  transform: translateY(10px) scale(0.82);
  transition:
    opacity 0.36s cubic-bezier(0.16, 1, 0.3, 1),
    transform 0.42s cubic-bezier(0.16, 1, 0.3, 1);
}

.stage-wave .bubble-bride,
.stage-meet .bubble-bride {
  opacity: 1;
  transform: translateY(0) scale(1);
}

.stage-wave .bubble-groom,
.stage-meet .bubble-groom {
  opacity: 1;
  transform: translateY(0) scale(1);
  transition-delay: 140ms;
}

.stage-parting .speech-bubble {
  opacity: 0;
  transform: translateY(-6px) scale(0.9);
}

/* =========================================================
   Celebration Heart Burst & Floating Hearts & Confetti Sparkles
   ========================================================= */
@keyframes centerHeartPop {
  0% {
    opacity: 0;
    transform: scale(0.3);
  }
  60% {
    opacity: 1;
    transform: scale(1.1);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
}

@keyframes heartBeat {
  0%,
  100% {
    transform: scale(1);
  }
  45% {
    transform: scale(1.14);
  }
}

@keyframes floatMiniHeart {
  0% {
    opacity: 0;
    transform: translate(-50%, -50%) translate3d(0, 12px, 0) scale(0.28);
  }
  25% {
    opacity: 1;
  }
  100% {
    opacity: 0;
    transform: translate(-50%, -50%) translate3d(var(--tx), var(--ty), 0) scale(var(--sc));
  }
}

@keyframes sparkleBurstFloat {
  0% {
    opacity: 0;
    transform: translate(-50%, -50%) translate3d(0, 10px, 0) rotate(0deg) scale(0.2);
  }
  28% {
    opacity: 1;
  }
  70% {
    opacity: 0.9;
  }
  100% {
    opacity: 0;
    transform: translate(-50%, -50%) translate3d(var(--tx), var(--ty), 0) rotate(var(--rot)) scale(1.05);
  }
}

.heart-burst-origin {
  opacity: 0;
}

.stage-meet .heart-burst-origin {
  opacity: 1;
}

.stage-meet .center-heart-pop {
  animation:
    centerHeartPop 0.55s cubic-bezier(0.22, 1, 0.36, 1) 0.45s both,
    heartBeat 1.5s ease-in-out 1.05s infinite;
}

.stage-meet .burst-heart-particle {
  animation: floatMiniHeart 2.1s cubic-bezier(0.22, 1, 0.36, 1) calc(var(--delay) + 0.45s) infinite;
}

.celebration-sparkle {
  opacity: 0;
}

.stage-meet .celebration-sparkle {
  animation: sparkleBurstFloat 2.2s cubic-bezier(0.22, 1, 0.36, 1) calc(var(--delay) + 0.45s) infinite;
}

@media (prefers-reduced-motion: reduce) {
  .couple-intro * {
    animation: none !important;
    transition: none !important;
  }
}
</style>
