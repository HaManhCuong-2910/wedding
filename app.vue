<script setup lang="ts">
import { WEDDING_DATA } from '~/data/wedding'

const heartsEnabled = ref(true)
const introRevealing = ref(false)
const musicPlaying = ref(false)
const mistReplayKey = ref(0)
const musicPlayerRef = ref<{ startFromGesture: () => void; togglePlay: () => void } | null>(null)

useSeoMeta({
  title: () =>
    `Thiệp Cưới — ${WEDDING_DATA.couple.groomFullName} & ${WEDDING_DATA.couple.brideFullName} | 01.01.2027`,
  ogTitle: () =>
    `Thiệp Cưới — ${WEDDING_DATA.couple.groomFullName} & ${WEDDING_DATA.couple.brideFullName} (01.01.2027)`,
  description:
    'Trân trọng kính mời Quý khách tới chung vui Lễ Thành Hôn của Phùng Quang Công và Nguyễn Thị Huyền ngày 01/01/2027.',
  ogDescription:
    'Kính mời Quý khách chung vui trong ngày trọng đại của Phùng Quang Công & Nguyễn Thị Huyền vào ngày 01/01/2027 tại Bắc Ninh và Lạng Sơn.',
  ogImage: WEDDING_DATA.ogImage,
  twitterCard: 'summary_large_image',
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
      <GiftSection />
    </main>

    <!-- Closing gratitude footer -->
    <WeddingFooter @replay-mist="replayMist" />
  </div>
</template>
