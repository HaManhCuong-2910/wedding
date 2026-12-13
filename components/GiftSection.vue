<script setup lang="ts">
import QRCode from 'qrcode'
import { Check, Copy, Download, Gift } from 'lucide-vue-next'
import { WEDDING_DATA, type BankGiftAccount } from '~/data/wedding'

const qrDataUrls = ref<Record<string, string>>({})
const copiedId = ref<string | null>(null)
let copyTimer: ReturnType<typeof setTimeout> | null = null

function buildQrPayload(account: BankGiftAccount): string {
  const cleanAccount = account.accountNumber.replace(/\s+/g, '')
  return [
    `Ngan hang: ${account.bankName} (${account.bankShortCode})`,
    `STK: ${cleanAccount}`,
    `Chu TK: ${account.accountHolder}`,
    `Noi dung: ${account.transferNote}`,
  ].join('\n')
}

async function generateLocalQrCodes() {
  const generated: Record<string, string> = {}
  for (const account of WEDDING_DATA.giftAccounts) {
    if (account.qrImageUrl) {
      generated[account.id] = account.qrImageUrl
      continue
    }
    try {
      generated[account.id] = await QRCode.toDataURL(buildQrPayload(account), {
        width: 440,
        margin: 2,
        errorCorrectionLevel: 'M',
        color: {
          dark: '#16221C',
          light: '#FBF8F3',
        },
      })
    } catch {
      generated[account.id] = ''
    }
  }
  qrDataUrls.value = generated
}

async function copyAccountNumber(account: BankGiftAccount) {
  const cleanNumber = account.accountNumber.replace(/\s+/g, '')
  try {
    await navigator.clipboard.writeText(cleanNumber)
  } catch {
    const textarea = document.createElement('textarea')
    textarea.value = cleanNumber
    textarea.style.position = 'fixed'
    textarea.style.opacity = '0'
    document.body.appendChild(textarea)
    textarea.select()
    document.execCommand('copy')
    document.body.removeChild(textarea)
  }

  copiedId.value = account.id
  if (copyTimer) clearTimeout(copyTimer)
  copyTimer = setTimeout(() => {
    copiedId.value = null
  }, 2400)
}

function downloadQr(account: BankGiftAccount) {
  const url = qrDataUrls.value[account.id]
  if (!url) return
  const link = document.createElement('a')
  link.href = url
  link.download = `qr-mung-cuoi-${account.id}-cong-huyen.png`
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

onMounted(() => {
  generateLocalQrCodes()
})

onBeforeUnmount(() => {
  if (copyTimer) clearTimeout(copyTimer)
})
</script>

<template>
  <section id="mung-cuoi" class="paper-grain relative overflow-x-clip bg-[#FBF8F3] py-20 sm:py-28">
    <div class="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
      <div v-reveal="{ variant: 'up' }" class="mx-auto max-w-2xl text-center">
        <div class="ornament-rule mb-5 text-[#8A1525]" aria-hidden="true">
          <Gift class="h-4 w-4" />
        </div>
        <h2 class="font-display text-3xl font-medium tracking-tight text-[#1E1916] sm:text-4xl lg:text-5xl">
          Hộp Mừng Cưới
        </h2>
        <p class="mt-4 text-base leading-relaxed text-[#554A44]">
          Món quà quý giá nhất với Công &amp; Huyền chính là tình cảm và sự hiện diện của Quý khách
          trong ngày vui. Nếu ở xa chưa thể tới chung vui trực tiếp, bạn có thể gửi gắm lời chúc
          thương yêu qua hộp mừng cưới bên dưới.
        </p>
      </div>

      <!-- Dual QR cards: Groom side & Bride side -->
      <div class="mt-14 grid gap-8 md:grid-cols-2 lg:gap-10">
        <article
          v-for="(account, idx) in WEDDING_DATA.giftAccounts"
          :key="account.id"
          v-reveal="{ variant: idx === 0 ? 'left' : 'right', delay: idx * 100 }"
          class="flex min-w-0 flex-col items-center rounded-2xl border border-[#1E1916]/12 bg-[#F2EBE0] p-5 text-center shadow-[var(--shadow-editorial)] sm:p-9"
        >
          <h3 class="font-display text-2xl font-medium text-[#1E1916]">
            {{ account.recipientName }}
          </h3>

          <div class="mt-2.5 flex flex-wrap items-center justify-center gap-2">
            <span
              class="inline-flex items-center rounded-full bg-[#6E111E] px-3.5 py-1 text-xs font-medium tracking-[0.12em] text-[#FAF5ED] uppercase"
            >
              {{ account.sideLabel }}
            </span>
            <span class="text-sm text-[#554A44]">
              {{ account.roleLabel }}
            </span>
          </div>

          <!-- QR code plate -->
          <div
            class="mt-6 flex h-48 w-48 max-w-full items-center justify-center rounded-2xl border border-[#B38945]/45 bg-[#FBF8F3] p-3.5 shadow-[var(--shadow-card)] sm:h-56 sm:w-56"
          >
            <img
              v-if="qrDataUrls[account.id]"
              :src="qrDataUrls[account.id]"
              :alt="`Mã QR chuyển khoản mừng cưới ${account.sideLabel} - ${account.recipientName}`"
              width="200"
              height="200"
              class="h-full w-full rounded-lg object-contain"
            >
            <div
              v-else
              class="flex h-full w-full items-center justify-center text-xs text-[#6F635B]"
            >
              Đang tạo mã QR...
            </div>
          </div>

          <!-- Account details -->
          <dl class="mt-6 w-full space-y-2 border-y border-[#1E1916]/12 py-4 text-sm">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <dt class="text-[#554A44]">Ngân hàng</dt>
              <dd class="text-right font-medium break-words text-[#1E1916]">{{ account.bankName }}</dd>
            </div>
            <div class="flex flex-wrap items-center justify-between gap-2">
              <dt class="text-[#554A44]">Chủ tài khoản</dt>
              <dd class="text-right font-medium break-words text-[#1E1916]">{{ account.accountHolder }}</dd>
            </div>
            <div class="flex flex-wrap items-center justify-between gap-2">
              <dt class="text-[#554A44]">Số tài khoản</dt>
              <dd class="text-right font-display text-base font-semibold tracking-wider break-words text-[#6E111E] tabular-nums">
                {{ account.accountNumber }}
              </dd>
            </div>
          </dl>

          <p v-if="account.isPlaceholder" class="mt-3 text-xs italic text-[#6F635B]">
            * Thông tin STK mẫu — có thể thay bằng STK hoặc ảnh VietQR thật trong <code>data/wedding.ts</code>.
          </p>

          <!-- Actions -->
          <div class="mt-6 flex w-full flex-col gap-2.5 sm:flex-row">
            <button
              type="button"
              class="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#8A1525] px-4 py-3 text-sm font-medium text-[#FAF5ED] transition hover:bg-[#6E111E]"
              @click="copyAccountNumber(account)"
            >
              <Check v-if="copiedId === account.id" class="h-4 w-4" aria-hidden="true" />
              <Copy v-else class="h-4 w-4" aria-hidden="true" />
              <span>{{ copiedId === account.id ? 'Đã sao chép STK' : 'Sao chép STK' }}</span>
            </button>

            <button
              type="button"
              class="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full border border-[#1E1916]/20 bg-[#FBF8F3] px-4 py-3 text-sm font-medium text-[#1E1916] transition hover:border-[#8A1525] hover:text-[#8A1525]"
              @click="downloadQr(account)"
            >
              <Download class="h-4 w-4" aria-hidden="true" />
              <span>Tải mã QR</span>
            </button>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
