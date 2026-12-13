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
  colorRgb: string
}

const HEART_COLORS = [
  '154, 27, 45',   // Velvet Crimson
  '228, 122, 146', // Soft Rose Blush
  '218, 179, 114', // Champagne Rose Gold
  '247, 198, 208', // Porcelain Pink
] as const

let ctx: CanvasRenderingContext2D | null = null
let animationFrameId: number | null = null
let hearts: HeartParticle[] = []
let width = 0
let height = 0
let isPausedByVisibility = false
let reducedMotion = false

function createHeart(randomY = true): HeartParticle {
  const roll = Math.random()
  const layer = roll < 0.45 ? 0 : roll < 0.82 ? 1 : 2
  const size =
    layer === 0
      ? 3.2 + Math.random() * 1.4
      : layer === 1
        ? 4.8 + Math.random() * 1.6
        : 6.4 + Math.random() * 1.8

  return {
    x: Math.random() * width,
    y: randomY ? Math.random() * height : -14 - Math.random() * 44,
    size,
    speedY:
      layer === 0
        ? 0.42 + Math.random() * 0.34
        : layer === 1
          ? 0.72 + Math.random() * 0.44
          : 1.0 + Math.random() * 0.55,
    driftAmp: layer === 0 ? 0.32 : layer === 1 ? 0.58 : 0.82,
    driftFreq: 0.005 + Math.random() * 0.006,
    phase: Math.random() * Math.PI * 2,
    tiltPhase: Math.random() * Math.PI * 2,
    tiltSpeed: 0.015 + Math.random() * 0.015,
    flutterPhase: Math.random() * Math.PI * 2,
    flutterSpeed: 0.02 + Math.random() * 0.022,
    opacity:
      layer === 0
        ? 0.45 + Math.random() * 0.22
        : layer === 1
          ? 0.62 + Math.random() * 0.22
          : 0.72 + Math.random() * 0.2,
    colorRgb: HEART_COLORS[Math.floor(Math.random() * HEART_COLORS.length)]!,
  }
}

function initHearts() {
  const isCompact = width < 768
  const count = isCompact ? 42 : 68
  hearts = Array.from({ length: count }, () => createHeart(true))
}

function resizeCanvas() {
  const canvas = canvasRef.value
  if (!canvas) return
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  width = document.documentElement.clientWidth || window.innerWidth
  height = window.innerHeight
  canvas.width = Math.floor(width * dpr)
  canvas.height = Math.floor(height * dpr)
  ctx = canvas.getContext('2d')
  if (ctx) {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  }
  initHearts()
}

function drawHeart(c: CanvasRenderingContext2D, h: HeartParticle, time: number) {
  const tilt = Math.sin(time * 0.0015 + h.tiltPhase) * 0.32
  const flutterX = 0.78 + 0.22 * Math.cos(h.flutterPhase)
  const s = h.size

  c.save()
  c.translate(h.x, h.y)
  c.rotate(tilt)
  c.scale(flutterX, 1)

  c.beginPath()
  c.moveTo(0, s * 0.35)
  c.bezierCurveTo(-s * 0.12, -s * 0.25, -s * 1.1, -s * 0.1, -s * 0.95, s * 0.55)
  c.bezierCurveTo(-s * 0.85, s * 1.08, -s * 0.2, s * 1.38, 0, s * 1.55)
  c.bezierCurveTo(s * 0.2, s * 1.38, s * 0.85, s * 1.08, s * 0.95, s * 0.55)
  c.bezierCurveTo(s * 1.1, -s * 0.1, s * 0.12, -s * 0.25, 0, s * 0.35)
  c.closePath()

  c.fillStyle = `rgba(${h.colorRgb}, ${h.opacity})`
  c.fill()

  c.lineWidth = 0.75
  c.strokeStyle = `rgba(255, 255, 255, ${Math.min(0.26, h.opacity * 0.34)})`
  c.stroke()

  c.restore()
}

function renderFrame(time: number) {
  if (!ctx || !props.enabled || reducedMotion || isPausedByVisibility) {
    animationFrameId = null
    return
  }

  ctx.clearRect(0, 0, width, height)

  for (const h of hearts) {
    h.y += h.speedY
    h.x += Math.sin(time * 0.001 + h.phase + h.y * h.driftFreq) * h.driftAmp
    h.flutterPhase += h.flutterSpeed
    h.tiltPhase += h.tiltSpeed * 0.08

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
  animationFrameId = requestAnimationFrame(renderFrame)
}

function stopLoop() {
  if (animationFrameId !== null) {
    cancelAnimationFrame(animationFrameId)
    animationFrameId = null
  }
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
  } else {
    startLoop()
  }
}

onMounted(() => {
  reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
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
