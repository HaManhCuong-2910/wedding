<script setup lang="ts">
const props = defineProps<{
  enabled: boolean
}>()

const canvasRef = ref<HTMLCanvasElement | null>(null)

interface HeartParticle {
  x: number
  y: number
  size: number
  speedY: number
  driftAmp: number
  driftFreq: number
  phase: number
  tiltPhase: number
  tiltSpeed: number
  flutterPhase: number
  flutterSpeed: number
  opacity: number
  spriteIndex: number
}

const HEART_COLORS = [
  '154, 27, 45',   // Velvet Crimson
  '228, 122, 146', // Soft Rose Blush
  '218, 179, 114', // Champagne Rose Gold
  '247, 198, 208', // Porcelain Pink
] as const

const SPRITE_SIZE = 32
const SPRITE_HEART_RADIUS = 9.5

let ctx: CanvasRenderingContext2D | null = null
let animationFrameId: number | null = null
let heartSprites: HTMLCanvasElement[] = []
let hearts: HeartParticle[] = []
let width = 0
let height = 0
let isPausedByVisibility = false
let reducedMotion = false
let isLowPower = false
let minFrameInterval = 0
let lastFrameTime = 0

function detectLowPowerDevice(): boolean {
  if (typeof navigator === 'undefined') return false
  const cores = navigator.hardwareConcurrency || 4
  const memory = (navigator as { deviceMemory?: number }).deviceMemory
  return cores <= 4 || (typeof memory === 'number' && memory <= 4)
}

function buildHeartSprites() {
  if (typeof document === 'undefined' || heartSprites.length > 0) return

  heartSprites = HEART_COLORS.map((colorRgb) => {
    const offscreen = document.createElement('canvas')
    offscreen.width = SPRITE_SIZE
    offscreen.height = SPRITE_SIZE
    const octx = offscreen.getContext('2d')
    if (!octx) return offscreen

    const s = SPRITE_HEART_RADIUS
    octx.save()
    octx.translate(SPRITE_SIZE / 2, SPRITE_SIZE / 2 - s * 0.72)

    octx.beginPath()
    octx.moveTo(0, s * 0.35)
    octx.bezierCurveTo(-s * 0.12, -s * 0.25, -s * 1.1, -s * 0.1, -s * 0.95, s * 0.55)
    octx.bezierCurveTo(-s * 0.85, s * 1.08, -s * 0.2, s * 1.38, 0, s * 1.55)
    octx.bezierCurveTo(s * 0.2, s * 1.38, s * 0.85, s * 1.08, s * 0.95, s * 0.55)
    octx.bezierCurveTo(s * 1.1, -s * 0.1, s * 0.12, -s * 0.25, 0, s * 0.35)
    octx.closePath()

    octx.fillStyle = `rgb(${colorRgb})`
    octx.fill()

    octx.lineWidth = 0.8
    octx.strokeStyle = 'rgba(255, 255, 255, 0.24)'
    octx.stroke()
    octx.restore()

    return offscreen
  })
}

function createHeart(randomY = true): HeartParticle {
  const roll = Math.random()
  const layer = roll < 0.45 ? 0 : roll < 0.82 ? 1 : 2
  const size =
    layer === 0
      ? 3.4 + Math.random() * 1.4
      : layer === 1
        ? 4.9 + Math.random() * 1.5
        : 6.4 + Math.random() * 1.6

  return {
    x: Math.random() * width,
    y: randomY ? Math.random() * height : -14 - Math.random() * 44,
    size,
    speedY:
      layer === 0
        ? 0.44 + Math.random() * 0.34
        : layer === 1
          ? 0.72 + Math.random() * 0.42
          : 0.98 + Math.random() * 0.5,
    driftAmp: layer === 0 ? 0.32 : layer === 1 ? 0.56 : 0.8,
    driftFreq: 0.005 + Math.random() * 0.006,
    phase: Math.random() * Math.PI * 2,
    tiltPhase: Math.random() * Math.PI * 2,
    tiltSpeed: 0.015 + Math.random() * 0.015,
    flutterPhase: Math.random() * Math.PI * 2,
    flutterSpeed: 0.02 + Math.random() * 0.02,
    opacity:
      layer === 0
        ? 0.45 + Math.random() * 0.2
        : layer === 1
          ? 0.62 + Math.random() * 0.2
          : 0.72 + Math.random() * 0.18,
    spriteIndex: Math.floor(Math.random() * HEART_COLORS.length),
  }
}

function initHearts() {
  const isCompact = width < 768
  const count = isCompact ? (isLowPower ? 16 : 22) : (isLowPower ? 30 : 48)
  hearts = Array.from({ length: count }, () => createHeart(true))
}

function resizeCanvas() {
  const canvas = canvasRef.value
  if (!canvas) return
  width = document.documentElement.clientWidth || window.innerWidth
  height = window.innerHeight

  const isCompact = width < 768
  isLowPower = detectLowPowerDevice()
  minFrameInterval = isCompact || isLowPower ? 32 : 0
  const dpr = isCompact || isLowPower ? 1 : Math.min(window.devicePixelRatio || 1, 1.5)

  canvas.width = Math.floor(width * dpr)
  canvas.height = Math.floor(height * dpr)
  ctx = canvas.getContext('2d')
  if (ctx) {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  }
  initHearts()
}

function drawHeart(c: CanvasRenderingContext2D, h: HeartParticle, time: number) {
  const sprite = heartSprites[h.spriteIndex]
  if (!sprite) return

  const tilt = Math.sin(time * 0.0015 + h.tiltPhase) * 0.32
  const flutterX = 0.78 + 0.22 * Math.cos(h.flutterPhase)
  const drawSize = SPRITE_SIZE * (h.size / SPRITE_HEART_RADIUS)

  c.save()
  c.globalAlpha = h.opacity
  c.translate(h.x, h.y)
  c.rotate(tilt)
  c.scale(flutterX, 1)
  c.drawImage(sprite, -drawSize / 2, -drawSize / 2, drawSize, drawSize)
  c.restore()
}

function renderFrame(time: number) {
  if (!ctx || !props.enabled || reducedMotion || isPausedByVisibility) {
    animationFrameId = null
    lastFrameTime = 0
    return
  }

  if (minFrameInterval > 0 && lastFrameTime > 0 && time - lastFrameTime < minFrameInterval) {
    animationFrameId = requestAnimationFrame(renderFrame)
    return
  }

  const dt = lastFrameTime > 0 ? Math.min((time - lastFrameTime) / 16.667, 2.5) : 1
  lastFrameTime = time

  ctx.clearRect(0, 0, width, height)

  for (const h of hearts) {
    h.y += h.speedY * dt
    h.x += Math.sin(time * 0.001 + h.phase + h.y * h.driftFreq) * h.driftAmp * dt
    h.flutterPhase += h.flutterSpeed * dt
    h.tiltPhase += h.tiltSpeed * 0.08 * dt

    if (h.y > height + 20) {
      h.y = -16
      h.x = Math.random() * width
    }
    if (h.x > width + 20) h.x = -16
    if (h.x < -20) h.x = width + 16

    drawHeart(ctx, h, time)
  }

  animationFrameId = requestAnimationFrame(renderFrame)
}

function startLoop() {
  if (animationFrameId !== null || !props.enabled || reducedMotion || isPausedByVisibility) return
  lastFrameTime = 0
  animationFrameId = requestAnimationFrame(renderFrame)
}

function stopLoop() {
  if (animationFrameId !== null) {
    cancelAnimationFrame(animationFrameId)
    animationFrameId = null
  }
  lastFrameTime = 0
  if (ctx) {
    ctx.clearRect(0, 0, width, height)
  }
}

function handleVisibilityChange() {
  isPausedByVisibility = document.hidden
  if (isPausedByVisibility) {
    if (animationFrameId !== null) {
      cancelAnimationFrame(animationFrameId)
      animationFrameId = null
    }
    lastFrameTime = 0
  } else {
    startLoop()
  }
}

onMounted(() => {
  reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  buildHeartSprites()
  resizeCanvas()
  window.addEventListener('resize', resizeCanvas, { passive: true })
  document.addEventListener('visibilitychange', handleVisibilityChange)
  if (props.enabled && !reducedMotion) {
    startLoop()
  }
})

watch(
  () => props.enabled,
  (active) => {
    if (active && !reducedMotion) {
      startLoop()
    } else {
      stopLoop()
    }
  },
)

onBeforeUnmount(() => {
  stopLoop()
  window.removeEventListener('resize', resizeCanvas)
  document.removeEventListener('visibilitychange', handleVisibilityChange)
})
</script>

<template>
  <canvas
    ref="canvasRef"
    class="pointer-events-none fixed inset-0 z-40 h-full w-full max-w-full"
    aria-hidden="true"
  />
</template>
