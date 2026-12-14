<script setup lang="ts">
import { Disc3, Pause, Play, VolumeX } from 'lucide-vue-next'

const emit = defineEmits<{
  (e: 'update:playing', value: boolean): void
}>()

const audioRef = ref<HTMLAudioElement | null>(null)
const isPlaying = ref(false)
const userPaused = ref(false)
const needsGesture = ref(false)

watch(
  isPlaying,
  (val) => {
    emit('update:playing', val)
  },
  { immediate: true },
)

let gestureListenersActive = false
let fadeRafId: number | null = null
const TARGET_VOLUME = 0.55

function cancelFadeIn() {
  if (fadeRafId !== null && typeof window !== 'undefined') {
    cancelAnimationFrame(fadeRafId)
    fadeRafId = null
  }
}

function fadeInVolume(audio: HTMLAudioElement) {
  cancelFadeIn()
  if (typeof window === 'undefined' || typeof performance === 'undefined') {
    audio.volume = TARGET_VOLUME
    return
  }

  const startVol = 0.05
  const durationMs = 250
  const startTime = performance.now()
  audio.volume = startVol

  const step = (now: number) => {
    if (audio.paused) {
      fadeRafId = null
      return
    }
    const progress = Math.min(1, (now - startTime) / durationMs)
    audio.volume = startVol + (TARGET_VOLUME - startVol) * progress
    if (progress < 1) {
      fadeRafId = requestAnimationFrame(step)
    } else {
      fadeRafId = null
    }
  }

  fadeRafId = requestAnimationFrame(step)
}

function removeGestureUnlock() {
  if (!gestureListenersActive || typeof window === 'undefined') return
  window.removeEventListener('pointerdown', handleWindowUnlock)
  window.removeEventListener('keydown', handleWindowUnlock)
  gestureListenersActive = false
}

function handleWindowUnlock(event: Event) {
  const target = event.target as HTMLElement | null
  if (target?.closest('[data-music-control]')) {
    removeGestureUnlock()
    return
  }
  startFromGesture()
}

function attachGestureUnlock() {
  if (gestureListenersActive || typeof window === 'undefined') return
  window.addEventListener('pointerdown', handleWindowUnlock, { passive: true })
  window.addEventListener('keydown', handleWindowUnlock, { passive: true })
  gestureListenersActive = true
}

function attemptPlay(isUserAction: boolean) {
  const audio = audioRef.value
  if (!audio) return

  if (audio.paused) {
    const playPromise = audio.play()
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          isPlaying.value = true
          needsGesture.value = false
          removeGestureUnlock()
        })
        .catch(() => {
          isPlaying.value = false
          if (!isUserAction && !userPaused.value) {
            needsGesture.value = true
            attachGestureUnlock()
          }
        })
    } else {
      isPlaying.value = true
      needsGesture.value = false
      removeGestureUnlock()
    }
  }
}

function startFromGesture() {
  if (userPaused.value || isPlaying.value) return
  attemptPlay(true)
}

function togglePlay() {
  const audio = audioRef.value
  if (!audio) return

  removeGestureUnlock()

  if (!audio.paused) {
    cancelFadeIn()
    audio.pause()
    isPlaying.value = false
    userPaused.value = true
    needsGesture.value = false
  } else {
    userPaused.value = false
    attemptPlay(true)
  }
}

function onNativePlay() {
  isPlaying.value = true
  needsGesture.value = false
  removeGestureUnlock()
  const audio = audioRef.value
  if (audio) {
    if (audio.currentTime < 0.6) {
      fadeInVolume(audio)
    } else {
      cancelFadeIn()
      audio.volume = TARGET_VOLUME
    }
  }
}

function onNativePause() {
  cancelFadeIn()
  isPlaying.value = false
}

defineExpose({
  startFromGesture,
  togglePlay,
})

onMounted(() => {
  const audio = audioRef.value
  if (!audio) return
  audio.volume = TARGET_VOLUME
  attemptPlay(false)
})

onBeforeUnmount(() => {
  cancelFadeIn()
  removeGestureUnlock()
})
</script>

<template>
  <div class="fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-[55]">
    <audio
      ref="audioRef"
      src="/until_i_found_you_cut.mp3?v=2"
      loop
      preload="metadata"
      playsinline
      @play="onNativePlay"
      @pause="onNativePause"
    />

    <button
      type="button"
      data-music-control
      class="group hidden cursor-pointer items-center gap-2.5 rounded-full border border-[#DEC18A]/65 bg-[#6E111E]/95 p-1.5 text-[#FAF5ED] shadow-[0_14px_30px_-10px_rgba(30,25,22,0.55)] backdrop-blur-sm transition duration-200 hover:border-[#DEC18A] hover:bg-[#4A0912] sm:inline-flex sm:pr-3.5"
      :aria-pressed="isPlaying"
      :aria-label="
        isPlaying
          ? 'Tắt nhạc nền: Until I Found You'
          : 'Phát nhạc nền: Until I Found You'
      "
      :title="
        isPlaying
          ? 'Tắt nhạc nền: Until I Found You'
          : 'Phát nhạc nền: Until I Found You'
      "
      @click.stop="togglePlay"
    >
      <span
        class="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#DEC18A]/70 bg-[#FAF5ED]/12 text-[#DEC18A]"
      >
        <Disc3
          v-if="isPlaying"
          class="music-disc-spin h-4 w-4"
          aria-hidden="true"
        />
        <VolumeX
          v-else
          class="h-4 w-4 text-[#E2D5C5]"
          aria-hidden="true"
        />
      </span>

      <span class="hidden items-center gap-1.5 text-xs font-medium tracking-wide sm:inline-flex">
        <span>{{ isPlaying ? 'Until I Found You' : 'Bật nhạc cưới' }}</span>
        <Pause
          v-if="isPlaying"
          class="h-3 w-3 text-[#DEC18A] opacity-80 transition group-hover:opacity-100"
          aria-hidden="true"
        />
        <Play
          v-else
          class="h-3 w-3 text-[#DEC18A] opacity-90 transition group-hover:opacity-100"
          aria-hidden="true"
        />
      </span>
    </button>
  </div>
</template>

<style scoped>
@keyframes musicDiscRotate {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

.music-disc-spin {
  animation: musicDiscRotate 6s linear infinite;
}

@media (prefers-reduced-motion: reduce) {
  .music-disc-spin {
    animation: none;
  }
}
</style>
