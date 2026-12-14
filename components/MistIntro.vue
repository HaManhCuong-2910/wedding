<script setup lang="ts">
import { WEDDING_DATA } from '~/data/wedding'

const props = defineProps<{
  replayKey: number
}>()

const emit = defineEmits<{
  (e: 'parting'): void
  (e: 'opened'): void
  (e: 'user-interact'): void
}>()

type Stage = 'closed' | 'opening' | 'fading' | 'gone'

const route = useRoute()
const stage = ref<Stage>('closed')
const flapBehind = ref(false)

let timers: ReturnType<typeof setTimeout>[] = []

const guestName = computed(() => {
  const raw = route.query.guest ?? route.query.khach ?? route.query.to
  if (typeof raw === 'string' && raw.trim().length > 0) {
    return raw.trim().slice(0, 60)
  }
  return ''
})

function clearTimers() {
  for (const id of timers) {
    clearTimeout(id)
  }
  timers = []
}

function schedule(fn: () => void, ms: number) {
  timers.push(setTimeout(fn, ms))
}

function handleOpenEnvelope() {
  emit('user-interact')
  if (stage.value !== 'closed') return

  clearTimers()

  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (prefersReduced) {
    stage.value = 'fading'
    emit('parting')
    schedule(() => {
      stage.value = 'gone'
      emit('opened')
    }, 280)
    return
  }

  stage.value = 'opening'

  // Drop flap behind the rising photo card right as rotateX passes 90deg
  schedule(() => {
    flapBehind.value = true
  }, 520)

  // Fade overlay smoothly into the wedding invitation
  schedule(() => {
    stage.value = 'fading'
    emit('parting')
  }, 2550)

  // Unmount completely so zero GPU layers or listeners remain
  schedule(() => {
    stage.value = 'gone'
    emit('opened')
  }, 3450)
}

function resetIntro(isReplay = false) {
  clearTimers()
  flapBehind.value = false

  if (
    !isReplay &&
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('skipIntro') === '1'
  ) {
    stage.value = 'gone'
    emit('parting')
    emit('opened')
    return
  }

  stage.value = 'closed'
}

onMounted(() => {
  resetIntro(false)
})

watch(
  () => props.replayKey,
  (val) => {
    if (val > 0) {
      resetIntro(true)
    }
  },
)

onBeforeUnmount(() => {
  clearTimers()
})
</script>

<template>
  <div
    v-if="stage !== 'gone'"
    class="envelope-intro paper-grain fixed inset-0 z-50 flex h-[100dvh] w-full max-w-full flex-col items-center justify-center overflow-hidden bg-[#FBF8F3] px-5 py-8 text-center select-none"
    :class="`is-${stage}`"
    role="dialog"
    aria-modal="true"
    aria-label="Thiệp mời cưới Phùng Quang Công và Nguyễn Thị Huyền"
  >
    <!-- Soft radial vignette (no blur filter for smooth mobile GPU compositing) -->
    <div
      class="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,rgba(222,193,138,0.16),transparent_68%)]"
      aria-hidden="true"
    />

    <!-- Lightweight inline botanical corner sprigs (GPU translate3d entrance only) -->
    <svg
      viewBox="0 0 160 160"
      class="sprig sprig-tl pointer-events-none absolute top-0 left-0 h-28 w-28 text-[#B38945]/45 sm:h-40 sm:w-40"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M10 10C48 26 78 58 104 106M38 30C62 24 84 28 100 40M56 54C42 74 36 96 42 118M76 74C98 66 118 68 134 78"
        stroke="currentColor"
        stroke-width="1.35"
        stroke-linecap="round"
      />
      <path
        d="M64 26C73 16 86 15 92 22C84 29 72 30 64 26ZM42 68C30 74 24 86 30 94C38 89 44 78 42 68ZM96 70C106 60 119 59 125 66C117 73 105 74 96 70ZM94 100C106 96 116 102 118 110C108 112 98 108 94 100Z"
        fill="currentColor"
        fill-opacity="0.28"
      />
    </svg>

    <svg
      viewBox="0 0 160 160"
      class="sprig sprig-br pointer-events-none absolute right-0 bottom-0 h-28 w-28 text-[#B38945]/45 sm:h-40 sm:w-40"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M150 150C112 134 82 102 56 54M122 130C98 136 76 132 60 120M104 106C118 86 124 64 118 42M84 86C62 94 42 92 26 82"
        stroke="currentColor"
        stroke-width="1.35"
        stroke-linecap="round"
      />
      <path
        d="M96 134C87 144 74 145 68 138C76 131 88 130 96 134ZM118 92C130 86 136 74 130 66C122 71 116 82 118 92ZM64 90C54 100 41 101 35 94C43 87 55 86 64 90ZM66 60C54 64 44 58 42 50C52 48 62 52 66 60Z"
        fill="currentColor"
        fill-opacity="0.28"
      />
    </svg>

    <!-- Main invitation content -->
    <div class="intro-content relative z-10 flex w-full max-w-md flex-col items-center">
      <p class="font-script text-5xl leading-tight text-[#6E111E] sm:text-6xl">
        Wedding Invitation
      </p>

      <p class="mt-1 font-display text-sm tracking-[0.22em] text-[#8A1525] uppercase tabular-nums sm:text-base">
        {{ WEDDING_DATA.date.fullDisplay }}
      </p>

      <!-- Interactive 3D Envelope -->
      <button
        type="button"
        class="envelope-stage group relative mt-10 mb-7 cursor-pointer border-0 bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-[#8A1525] sm:mt-12 sm:mb-9"
        :aria-label="stage === 'closed' ? 'Chạm để mở phong bì thiệp cưới' : 'Đang mở thiệp cưới'"
        @click="handleOpenEnvelope"
      >
        <!-- Soft elliptical ground shadow (pure radial gradient, zero blur filter) -->
        <span class="envelope-shadow" aria-hidden="true" />

        <!-- Floating envelope body -->
        <span class="envelope-body" :class="{ 'is-open': stage !== 'closed' }">
          <!-- Envelope interior back -->
          <span class="envelope-back" aria-hidden="true" />

          <!-- Photo letter card rising out of the pocket -->
          <span class="envelope-letter">
            <img
              :src="WEDDING_DATA.heroPhotoThumb"
              :alt="WEDDING_DATA.heroPhotoAlt"
              width="680"
              height="1020"
              loading="eager"
              decoding="async"
              class="h-full w-full object-cover object-[50%_24%]"
            >
            <span class="envelope-letter-caption">
              {{ WEDDING_DATA.couple.monogram }} · {{ WEDDING_DATA.date.fullDisplay }}
            </span>
          </span>

          <!-- Front envelope pocket (crisp inline SVG, zero border-triangle cracks) -->
          <svg
            viewBox="0 0 300 196"
            preserveAspectRatio="none"
            class="envelope-pocket pointer-events-none"
            aria-hidden="true"
          >
            <polygon points="0,0 150,104 0,196" fill="#E6DAC8" />
            <polygon points="300,0 150,104 300,196" fill="#DFD2BE" />
            <polygon points="0,196 150,96 300,196" fill="#EFE7DA" />
            <polyline
              points="0,196 150,96 300,196"
              fill="none"
              stroke="#B38945"
              stroke-opacity="0.35"
              stroke-width="1.2"
            />
          </svg>

          <!-- 3D Top Flap -->
          <span
            class="envelope-flap pointer-events-none"
            :class="{ 'is-behind': flapBehind }"
            aria-hidden="true"
          >
            <svg viewBox="0 0 300 112" preserveAspectRatio="none" class="block h-full w-full">
              <polygon points="0,0 300,0 150,108" fill="#DDD0BC" />
              <polyline
                points="2,1 150,106 298,1"
                fill="none"
                stroke="#B38945"
                stroke-opacity="0.45"
                stroke-width="1.25"
              />
            </svg>
          </span>

          <!-- Crimson & Gold Wax Seal -->
          <span class="envelope-seal pointer-events-none" aria-hidden="true">
            <svg viewBox="0 0 48 48" class="h-full w-full">
              <defs>
                <radialGradient id="waxSealGrad" cx="35%" cy="30%" r="70%">
                  <stop offset="0%" stop-color="#A61D31" />
                  <stop offset="65%" stop-color="#741220" />
                  <stop offset="100%" stop-color="#4A0912" />
                </radialGradient>
              </defs>
              <path
                d="M24 2.5C29 2 34.5 3.6 38.6 7.3C42.6 11 45.4 16.5 45.5 22.5C45.6 28.5 43.2 34.4 39.1 38.8C35 43.2 29.4 45.7 23.5 45.5C17.6 45.3 12 42.9 7.8 38.6C3.6 34.3 2.1 28.4 2.6 22.6C3.1 16.8 5.6 11.2 9.8 7.5C14 3.8 19 3 24 2.5Z"
                fill="url(#waxSealGrad)"
              />
              <circle
                cx="24"
                cy="24"
                r="16.5"
                fill="none"
                stroke="#DEC18A"
                stroke-opacity="0.72"
                stroke-width="1.15"
              />
              <text
                x="24"
                y="27.5"
                text-anchor="middle"
                fill="#FAF5ED"
                font-family="Georgia, serif"
                font-size="11.5"
                font-weight="600"
                letter-spacing="0.5"
              >
                C&amp;H
              </text>
            </svg>
          </span>

          <!-- 3 lightweight SVG hearts rising on open (pure translate3d + opacity) -->
          <span class="envelope-hearts pointer-events-none" aria-hidden="true">
            <svg viewBox="0 0 24 24" class="float-heart heart-1" fill="currentColor">
              <path
                d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
              />
            </svg>
            <svg viewBox="0 0 24 24" class="float-heart heart-2" fill="currentColor">
              <path
                d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
              />
            </svg>
            <svg viewBox="0 0 24 24" class="float-heart heart-3" fill="currentColor">
              <path
                d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
              />
            </svg>
          </span>
        </span>
      </button>

      <!-- Formal invitation lines -->
      <p class="mt-4 text-sm font-medium tracking-[0.22em] text-[#6E111E] uppercase sm:text-base">
        Trân trọng kính mời{{ guestName ? ` ${guestName}` : '' }}
      </p>

      <p class="mt-2.5 max-w-xs text-sm leading-relaxed text-[#554A44] sm:max-w-sm sm:text-base">
        Đến dự Lễ Vu Quy &amp; Lễ Thành Hôn của
        <span class="mt-1 block font-display text-lg font-medium text-[#1E1916] sm:text-xl">
          {{ WEDDING_DATA.couple.groomFullName }} &amp; {{ WEDDING_DATA.couple.brideFullName }}
        </span>
      </p>

      <button
        type="button"
        class="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#8A1525]/30 bg-[#F2EBE0] px-5 py-2 text-xs font-medium tracking-[0.14em] text-[#6E111E] uppercase transition-colors duration-200 hover:border-[#8A1525] hover:bg-[#8A1525] hover:text-[#FAF5ED]"
        :class="stage !== 'closed' ? 'pointer-events-none opacity-0' : 'opacity-100'"
        @click="handleOpenEnvelope"
      >
        Chạm vào thiệp để mở
      </button>
    </div>
  </div>
</template>

<style scoped>
/* =========================================================
   Overlay Transition (GPU opacity + subtle scale only)
   ========================================================= */
.envelope-intro {
  transition:
    opacity 0.85s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.85s cubic-bezier(0.22, 1, 0.36, 1);
}

.envelope-intro.is-fading {
  opacity: 0;
  transform: scale3d(1.03, 1.03, 1);
  pointer-events: none;
}

/* Corner botanical sprigs (pure GPU transform entrance) */
@keyframes sprigInTopLeft {
  from {
    opacity: 0;
    transform: translate3d(-24px, -24px, 0);
  }
  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
}

@keyframes sprigInBottomRight {
  from {
    opacity: 0;
    transform: translate3d(24px, 24px, 0);
  }
  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
}

.sprig-tl {
  animation: sprigInTopLeft 1s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

.sprig-br {
  animation: sprigInBottomRight 1s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

/* =========================================================
   Envelope Stage & Dimensions
   ========================================================= */
.envelope-stage {
  --env-w: 248px;
  --env-h: 162px;
  width: var(--env-w);
  height: var(--env-h);
  contain: layout style;
}

@media (min-width: 640px) {
  .envelope-stage {
    --env-w: 296px;
    --env-h: 194px;
  }
}

/* Soft ground shadow — pure radial gradient (no blur filter) */
.envelope-shadow {
  position: absolute;
  left: 50%;
  bottom: -28px;
  width: 92%;
  height: 22px;
  border-radius: 9999px;
  background: radial-gradient(
    ellipse at center,
    rgba(30, 25, 22, 0.24) 0%,
    rgba(30, 25, 22, 0.08) 52%,
    transparent 74%
  );
  transform: translate3d(-50%, 0, 0);
  animation: envShadowPulse 3.8s ease-in-out infinite;
  pointer-events: none;
}

.is-opening .envelope-shadow,
.is-fading .envelope-shadow {
  animation: none;
  transform: translate3d(-50%, 0, 0) scale3d(0.95, 0.95, 1);
  opacity: 0.7;
  transition: transform 0.6s ease, opacity 0.6s ease;
}

/* Floating envelope body */
.envelope-body {
  position: relative;
  display: block;
  width: 100%;
  height: 100%;
  border-radius: 4px 4px 10px 10px;
  box-shadow: 0 16px 32px -18px rgba(30, 25, 22, 0.32);
  transform: translate3d(0, 0, 0);
  will-change: transform;
  animation: envFloat 3.8s ease-in-out infinite;
}

.envelope-body.is-open {
  animation: none;
  transform: translate3d(0, 14px, 0);
  transition: transform 0.9s cubic-bezier(0.22, 1, 0.36, 1);
}

.envelope-back {
  position: absolute;
  inset: 0;
  border-radius: 4px 4px 10px 10px;
  background: linear-gradient(180deg, #CFC1AB 0%, #DFD3BF 100%);
  z-index: 0;
}

/* Rising Photo Letter Card */
.envelope-letter {
  position: absolute;
  left: 7%;
  right: 7%;
  top: 7%;
  bottom: 7%;
  z-index: 2;
  overflow: hidden;
  border-radius: 7px;
  border: 3px solid #FBF8F3;
  background: #FBF8F3;
  box-shadow: 0 8px 20px -10px rgba(30, 25, 22, 0.28);
  transform: translate3d(0, 0, 0);
  will-change: transform;
  transition: transform 1.2s cubic-bezier(0.22, 1, 0.36, 1) 0.55s;
}

.envelope-body.is-open .envelope-letter {
  transform: translate3d(0, -56%, 0) scale3d(1.03, 1.03, 1);
}

.envelope-letter-caption {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(to top, rgba(22, 34, 28, 0.82), transparent);
  padding: 16px 8px 6px;
  font-family: var(--font-display);
  font-size: 10px;
  letter-spacing: 0.16em;
  color: #FAF5ED;
  text-transform: uppercase;
}

/* Front Pocket */
.envelope-pocket {
  position: absolute;
  inset: 0;
  z-index: 3;
  width: 100%;
  height: 100%;
  border-radius: 0 0 10px 10px;
  overflow: hidden;
}

/* 3D Flap (inline perspective preserves Safari z-index stacking) */
.envelope-flap {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 4;
  width: 100%;
  height: 57%;
  transform-origin: center top;
  transform: perspective(900px) rotateX(0deg);
  will-change: transform;
  transition: transform 1.05s cubic-bezier(0.32, 0.08, 0.24, 1) 0.12s;
}

.envelope-body.is-open .envelope-flap {
  transform: perspective(900px) rotateX(180deg);
}

.envelope-flap.is-behind {
  z-index: 1;
}

/* Crimson & Gold Wax Seal */
.envelope-seal {
  position: absolute;
  top: 52%;
  left: 50%;
  z-index: 6;
  width: 46px;
  height: 46px;
  transform: translate3d(-50%, -50%, 0);
  transition:
    opacity 0.4s ease,
    transform 0.42s cubic-bezier(0.22, 1, 0.36, 1);
}

.envelope-body.is-open .envelope-seal {
  opacity: 0;
  transform: translate3d(-50%, -62%, 0) scale3d(0.62, 0.62, 1);
}

/* 3 Floating Hearts (pure translate3d + scale3d + opacity) */
.envelope-hearts {
  position: absolute;
  left: 0;
  right: 0;
  top: 32%;
  z-index: 5;
  height: 24px;
}

.float-heart {
  position: absolute;
  top: 0;
  opacity: 0;
  transform: translate3d(0, 0, 0) scale3d(0.4, 0.4, 1);
}

.heart-1 {
  left: 26%;
  width: 18px;
  height: 18px;
  color: #8A1525;
}

.heart-2 {
  left: 48%;
  width: 22px;
  height: 22px;
  color: #C84B5B;
}

.heart-3 {
  left: 68%;
  width: 16px;
  height: 16px;
  color: #B38945;
}

.envelope-body.is-open .heart-1 {
  animation: heartRiseLeft 1.95s cubic-bezier(0.22, 1, 0.36, 1) 0.82s forwards;
}

.envelope-body.is-open .heart-2 {
  animation: heartRiseCenter 2.1s cubic-bezier(0.22, 1, 0.36, 1) 1s forwards;
}

.envelope-body.is-open .heart-3 {
  animation: heartRiseRight 1.95s cubic-bezier(0.22, 1, 0.36, 1) 1.18s forwards;
}

/* =========================================================
   Keyframes (100% Compositor-Only: transform & opacity)
   ========================================================= */
@keyframes envFloat {
  0%,
  100% {
    transform: translate3d(0, 0, 0);
  }
  50% {
    transform: translate3d(0, -10px, 0);
  }
}

@keyframes envShadowPulse {
  0%,
  100% {
    transform: translate3d(-50%, 0, 0) scale3d(1, 1, 1);
    opacity: 0.9;
  }
  50% {
    transform: translate3d(-50%, 0, 0) scale3d(0.86, 0.86, 1);
    opacity: 0.58;
  }
}

@keyframes heartRiseLeft {
  0% {
    opacity: 0;
    transform: translate3d(0, 8px, 0) scale3d(0.4, 0.4, 1);
  }
  22% {
    opacity: 0.95;
    transform: translate3d(-12px, -32px, 0) scale3d(1, 1, 1);
  }
  100% {
    opacity: 0;
    transform: translate3d(-24px, -135px, 0) scale3d(0.85, 0.85, 1);
  }
}

@keyframes heartRiseCenter {
  0% {
    opacity: 0;
    transform: translate3d(0, 8px, 0) scale3d(0.45, 0.45, 1);
  }
  22% {
    opacity: 1;
    transform: translate3d(4px, -42px, 0) scale3d(1.08, 1.08, 1);
  }
  100% {
    opacity: 0;
    transform: translate3d(-6px, -155px, 0) scale3d(0.9, 0.9, 1);
  }
}

@keyframes heartRiseRight {
  0% {
    opacity: 0;
    transform: translate3d(0, 8px, 0) scale3d(0.4, 0.4, 1);
  }
  22% {
    opacity: 0.95;
    transform: translate3d(12px, -30px, 0) scale3d(1, 1, 1);
  }
  100% {
    opacity: 0;
    transform: translate3d(24px, -130px, 0) scale3d(0.82, 0.82, 1);
  }
}

/* Respect Reduced Motion */
@media (prefers-reduced-motion: reduce) {
  .sprig-tl,
  .sprig-br,
  .envelope-body,
  .envelope-shadow,
  .envelope-body.is-open .float-heart {
    animation: none !important;
  }
}
</style>
