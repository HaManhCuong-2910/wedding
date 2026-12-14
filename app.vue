<script setup lang="ts">
import { WEDDING_DATA } from '~/data/wedding'

const heartsEnabled = ref(true)
const introRevealing = ref(false)
const musicPlaying = ref(false)
const mistReplayKey = ref(0)
const musicPlayerRef = ref<{ startFromGesture: () => void; togglePlay: () => void } | null>(null)

const runtimeConfig = useRuntimeConfig()
const route = useRoute()

const siteOrigin = (
  runtimeConfig.public.siteUrl || 'https://conghuyenwedding.chcode.store'
).replace(/\/+$/, '')

const pageUrl = computed(() => `${siteOrigin}${route.path || '/'}`)
const ogImageUrl = /^https?:\/\//i.test(WEDDING_DATA.ogImage)
  ? WEDDING_DATA.ogImage
  : `${siteOrigin}${WEDDING_DATA.ogImage}`

const seoTitle = `Thiệp Cưới — ${WEDDING_DATA.couple.groomFullName} & ${WEDDING_DATA.couple.brideFullName} | 01.01.2027`
const ogTitle = `Thiệp Cưới — ${WEDDING_DATA.couple.groomFullName} & ${WEDDING_DATA.couple.brideFullName} (01.01.2027)`
const seoDescription =
  'Trân trọng kính mời Quý khách tới chung vui Lễ Vu Quy & Lễ Thành Hôn của Phùng Quang Công và Nguyễn Thị Huyền (31/12/2026 – 01/01/2027).'
const ogDescription =
  'Kính mời Quý khách chung vui trong ngày trọng đại của Phùng Quang Công & Nguyễn Thị Huyền vào ngày 31/12/2026 – 01/01/2027 tại Bắc Ninh và Lạng Sơn.'
const ogImageAlt = `Thiệp cưới ${WEDDING_DATA.couple.groomFullName} và ${WEDDING_DATA.couple.brideFullName} — 01.01.2027`
const ogSiteName = `Thiệp Cưới ${WEDDING_DATA.couple.groomShortName} & ${WEDDING_DATA.couple.brideShortName}`

useHead({
  title: seoTitle,
  meta: [
    // tagPriority: 15 puts all OG/Twitter tags right after <title> (10)
    // and BEFORE Nuxt's ~86 KB inlined <style> tags (60) so Zalo/Messenger crawlers always see them immediately.
    { name: 'description', content: seoDescription, tagPriority: 15 },
    { property: 'og:type', content: 'website', tagPriority: 15 },
    { property: 'og:locale', content: 'vi_VN', tagPriority: 15 },
    { property: 'og:site_name', content: ogSiteName, tagPriority: 15 },
    { property: 'og:url', content: pageUrl, tagPriority: 15 },
    { property: 'og:title', content: ogTitle, tagPriority: 15 },
    { property: 'og:description', content: ogDescription, tagPriority: 15 },
    { property: 'og:image', content: ogImageUrl, tagPriority: 15 },
    { property: 'og:image:secure_url', content: ogImageUrl, tagPriority: 15 },
    { property: 'og:image:type', content: 'image/jpeg', tagPriority: 15 },
    { property: 'og:image:width', content: '1200', tagPriority: 15 },
    { property: 'og:image:height', content: '630', tagPriority: 15 },
    { property: 'og:image:alt', content: ogImageAlt, tagPriority: 15 },
    { name: 'twitter:card', content: 'summary_large_image', tagPriority: 15 },
    { name: 'twitter:title', content: ogTitle, tagPriority: 15 },
    { name: 'twitter:description', content: ogDescription, tagPriority: 15 },
    { name: 'twitter:image', content: ogImageUrl, tagPriority: 15 },
    { name: 'twitter:image:alt', content: ogImageAlt, tagPriority: 15 },
  ],
  link: [
    { key: 'favicon-png', rel: 'icon', type: 'image/png', sizes: '192x192', href: '/favicon.png?v=2', tagPriority: 12 },
    { key: 'favicon-ico', rel: 'icon', type: 'image/x-icon', href: '/favicon.ico?v=2', tagPriority: 12 },
    { key: 'shortcut-icon', rel: 'shortcut icon', type: 'image/x-icon', href: '/favicon.ico?v=2', tagPriority: 12 },
    { key: 'apple-touch-icon', rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png?v=2', tagPriority: 12 },
    { rel: 'canonical', href: pageUrl, tagPriority: 16 },
    { rel: 'image_src', href: ogImageUrl, tagPriority: 16 },
  ],
})

function toggleHearts() {
  heartsEnabled.value = !heartsEnabled.value
}

function toggleMusic() {
  musicPlayerRef.value?.togglePlay()
}

function handleIntroInteract() {
  musicPlayerRef.value?.startFromGesture()
}

function replayMist() {
  if (typeof window !== 'undefined') {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  introRevealing.value = false
  mistReplayKey.value += 1
}

function preventGestureZoom(event: Event) {
  event.preventDefault()
}

onMounted(() => {
  document.addEventListener('gesturestart', preventGestureZoom, { passive: false })
  document.addEventListener('gesturechange', preventGestureZoom, { passive: false })
})

onBeforeUnmount(() => {
  document.removeEventListener('gesturestart', preventGestureZoom)
  document.removeEventListener('gesturechange', preventGestureZoom)
})
</script>

<template>
  <div class="relative min-h-screen w-full overflow-x-clip bg-[#FBF8F3] text-[#1E1916]">
    <!-- Opening animated 3D chibi Bride & Groom stage -->
    <MistIntro
      :replay-key="mistReplayKey"
      @user-interact="handleIntroInteract"
      @parting="introRevealing = true"
      @opened="introRevealing = true"
    />

    <!-- Full-page falling small hearts canvas (paused while intro curtains cover viewport) -->
    <FallingHeartsCanvas :enabled="heartsEnabled && introRevealing" />

    <!-- Sticky editorial navigation -->
    <WeddingNav
      :hearts-enabled="heartsEnabled"
      :music-playing="musicPlaying"
      @toggle-hearts="toggleHearts"
      @toggle-music="toggleMusic"
      @replay-mist="replayMist"
    />

    <!-- Floating background music control -->
    <WeddingMusicPlayer ref="musicPlayerRef" @update:playing="musicPlaying = $event" />

    <!-- Main wedding invitation flow -->
    <main>
      <HeroSection />
      <CoupleSection />
      <CountdownSection />
      <LoveStorySection />
      <CeremonySection />
      <GallerySection />
      <RsvpSection />
    </main>

    <!-- Closing gratitude footer -->
    <WeddingFooter @replay-mist="replayMist" />
  </div>
</template>
