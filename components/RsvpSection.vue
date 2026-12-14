<script setup lang="ts">
import { CheckCircle2, ExternalLink, HeartHandshake, Loader2, Send, Users } from 'lucide-vue-next'
import { WEDDING_DATA } from '~/data/wedding'

interface WishItem {
  id: string
  name: string
  side: string
  attendance: string
  guestsCount: number
  message: string
  createdAt: string
}

const config = useRuntimeConfig()
const route = useRoute()

const sideOptions = ['Nhà Gái', 'Nhà Trai', 'Cả hai gia đình'] as const
const attendanceOptions = ['Chắc chắn tham dự', 'Rất tiếc không thể tham dự'] as const

const form = reactive({
  name: '',
  phone: '',
  side: sideOptions[0] as string,
  attendance: attendanceOptions[0] as string,
  guestsCount: 1,
  message: '',
})

const submitting = ref(false)
const submitted = ref(false)
const syncedToSheet = ref(false)
const fieldErrors = reactive<{ name?: string }>({})
const submitError = ref('')

const { data: wishesData, refresh: refreshWishes } = await useFetch<{
  source: string
  sheetConfigured: boolean
  wishes: WishItem[]
}>('/api/wishes', {
  default: () => ({
    source: 'initial',
    sheetConfigured: false,
    wishes: [...WEDDING_DATA.initialWishes],
  }),
})

const wishesList = ref<WishItem[]>([...(wishesData.value?.wishes ?? WEDDING_DATA.initialWishes)])

watch(
  () => wishesData.value?.wishes,
  (items) => {
    if (Array.isArray(items) && items.length > 0) {
      wishesList.value = [...items]
    }
  },
)

onMounted(() => {
  const prefill = route.query.guest ?? route.query.khach ?? route.query.to
  if (typeof prefill === 'string' && prefill.trim() && !form.name) {
    form.name = prefill.trim().slice(0, 60)
  }
})

const isAttending = computed(() => form.attendance === 'Chắc chắn tham dự')

function validate(): boolean {
  fieldErrors.name = undefined
  submitError.value = ''

  if (form.name.trim().length < 2) {
    fieldErrors.name = 'Vui lòng nhập họ và tên của bạn (ít nhất 2 ký tự).'
    return false
  }
  return true
}

async function handleSubmit() {
  if (!validate() || submitting.value) return

  submitting.value = true
  submitError.value = ''

  try {
    const res = await $fetch<{
      ok: boolean
      syncedToGoogleSheet: boolean
      entry: WishItem
    }>('/api/rsvp', {
      method: 'POST',
      body: {
        name: form.name.trim(),
        phone: form.phone.trim(),
        side: form.side,
        attendance: form.attendance,
        guestsCount: isAttending.value ? form.guestsCount : 0,
        message: form.message.trim(),
      },
    })

    if (res.ok && res.entry) {
      wishesList.value = [res.entry, ...wishesList.value]
      syncedToSheet.value = Boolean(res.syncedToGoogleSheet)
      submitted.value = true
      await refreshWishes()
    }
  } catch (err: unknown) {
    const fetchErr = err as { data?: { statusMessage?: string }; statusMessage?: string }
    submitError.value =
      fetchErr?.data?.statusMessage ||
      fetchErr?.statusMessage ||
      'Có lỗi khi gửi xác nhận. Vui lòng thử lại sau giây lát.'
  } finally {
    submitting.value = false
  }
}

function resetForm() {
  submitted.value = false
  form.name = ''
  form.phone = ''
  form.guestsCount = 1
  form.message = ''
  form.attendance = attendanceOptions[0]
}
</script>

<template>
  <section id="xac-nhan" class="relative overflow-x-clip border-t border-[#1E1916]/10 bg-[#F2EBE0] py-20 sm:py-28">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div v-reveal="{ variant: 'up' }" class="mx-auto max-w-2xl text-center">
        <div class="ornament-rule mb-5 text-[#8A1525]" aria-hidden="true">
          <HeartHandshake class="h-4 w-4" />
        </div>
        <h2 class="font-display text-3xl font-medium tracking-tight text-[#1E1916] sm:text-4xl lg:text-5xl">
          Xác nhận tham dự &amp; Gửi lời chúc
        </h2>
        <p class="mt-4 text-justify text-base leading-relaxed text-[#554A44]">
          Niềm vui ngày chung đôi sẽ càng thêm trọn vẹn khi có sự hiện diện và lời chúc phúc từ bạn.
          Hãy dành ít phút xác nhận tham dự để chúng mình đón tiếp thật chu đáo nhé.
        </p>
      </div>

      <div class="mt-14 grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
        <!-- RSVP Form -->
        <div
          v-reveal="{ variant: 'left' }"
          class="min-w-0 rounded-2xl border border-[#1E1916]/12 bg-[#FBF8F3] p-5 shadow-[var(--shadow-editorial)] sm:p-9 lg:col-span-7"
        >
          <!-- Confirmation state -->
          <div v-if="submitted" class="py-8 text-center">
            <div
              class="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#6E111E]/10 text-[#6E111E]"
            >
              <CheckCircle2 class="h-8 w-8" aria-hidden="true" />
            </div>
            <h3 class="mt-5 font-display text-2xl font-medium text-[#1E1916]">
              Cảm ơn {{ form.name || 'Quý khách' }} đã gửi xác nhận!
            </h3>
            <p class="mx-auto mt-3 max-w-md text-justify text-sm leading-relaxed text-[#554A44]">
              Thông tin tham dự và lời chúc của bạn đã được ghi nhận
              <span v-if="syncedToSheet">và đồng bộ trực tiếp vào Google Sheet của gia đình</span>.
              Hẹn gặp bạn trong ngày vui 31/12/2026 – 01/01/2027!
            </p>
            <button
              type="button"
              class="mt-7 inline-flex cursor-pointer items-center justify-center rounded-full border border-[#1E1916]/20 px-6 py-2.5 text-sm font-medium text-[#1E1916] transition hover:border-[#8A1525] hover:text-[#8A1525]"
              @click="resetForm"
            >
              Đăng ký thêm cho người thân / bạn bè
            </button>
          </div>

          <!-- Active form -->
          <form v-else novalidate class="space-y-6" @submit.prevent="handleSubmit">
            <div class="grid gap-5 sm:grid-cols-2">
              <div>
                <label for="rsvp-name" class="block text-sm font-medium text-[#1E1916]">
                  Họ và tên <span class="text-[#8A1525]">*</span>
                </label>
                <input
                  id="rsvp-name"
                  v-model="form.name"
                  type="text"
                  required
                  autocomplete="name"
                  placeholder="Ví dụ: Nguyễn Minh Anh"
                  class="mt-2 block w-full rounded-xl border bg-[#FBF8F3] px-4 py-3 text-base text-[#1E1916] placeholder:text-[#6F635B]/80 transition focus:border-[#8A1525] focus:outline-none sm:text-sm"
                  :class="fieldErrors.name ? 'border-[#8A1525]' : 'border-[#1E1916]/18'"
                  :aria-invalid="Boolean(fieldErrors.name)"
                  :aria-describedby="fieldErrors.name ? 'rsvp-name-error' : undefined"
                >
                <p
                  v-if="fieldErrors.name"
                  id="rsvp-name-error"
                  class="mt-1.5 text-xs font-medium text-[#8A1525]"
                >
                  {{ fieldErrors.name }}
                </p>
              </div>

              <div>
                <label for="rsvp-phone" class="block text-sm font-medium text-[#1E1916]">
                  Số điện thoại
                </label>
                <input
                  id="rsvp-phone"
                  v-model="form.phone"
                  type="tel"
                  autocomplete="tel"
                  placeholder="Không bắt buộc (để tiện đón tiếp)"
                  class="mt-2 block w-full rounded-xl border border-[#1E1916]/18 bg-[#FBF8F3] px-4 py-3 text-base text-[#1E1916] placeholder:text-[#6F635B]/80 transition focus:border-[#8A1525] focus:outline-none sm:text-sm"
                >
              </div>
            </div>

            <!-- Guest side selector -->
            <fieldset>
              <legend class="text-sm font-medium text-[#1E1916]">Bạn là khách mời của</legend>
              <div class="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                <label
                  v-for="option in sideOptions"
                  :key="option"
                  class="flex cursor-pointer items-center justify-center rounded-xl border px-3.5 py-2.5 text-center text-sm font-medium transition"
                  :class="
                    form.side === option
                      ? 'border-[#6E111E] bg-[#6E111E] text-[#FAF5ED]'
                      : 'border-[#1E1916]/16 bg-[#FBF8F3] text-[#554A44] hover:border-[#8A1525]/50'
                  "
                >
                  <input v-model="form.side" type="radio" :value="option" class="sr-only">
                  <span>{{ option }}</span>
                </label>
              </div>
            </fieldset>

            <!-- Attendance selector -->
            <fieldset>
              <legend class="text-sm font-medium text-[#1E1916]">Bạn sẽ tham dự chứ?</legend>
              <div class="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <label
                  v-for="option in attendanceOptions"
                  :key="option"
                  class="flex cursor-pointer items-center justify-center rounded-xl border px-4 py-3 text-sm font-medium transition"
                  :class="
                    form.attendance === option
                      ? 'border-[#6E111E] bg-[#6E111E] text-[#FAF5ED]'
                      : 'border-[#1E1916]/16 bg-[#FBF8F3] text-[#554A44] hover:border-[#8A1525]/50'
                  "
                >
                  <input v-model="form.attendance" type="radio" :value="option" class="sr-only">
                  <span>{{ option }}</span>
                </label>
              </div>
            </fieldset>

            <!-- Guest count (only when attending) -->
            <div v-if="isAttending" class="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#1E1916]/12 bg-[#F2EBE0]/65 px-4 py-3.5">
              <div class="flex items-center gap-2.5 text-sm font-medium text-[#1E1916]">
                <Users class="h-4 w-4 text-[#8A1525]" aria-hidden="true" />
                <span>Số lượng người tham dự (tính cả bạn)</span>
              </div>

              <div class="flex items-center gap-3">
                <button
                  type="button"
                  class="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#1E1916]/20 bg-[#FBF8F3] text-base font-medium text-[#1E1916] transition hover:border-[#8A1525] disabled:cursor-not-allowed disabled:opacity-40"
                  :disabled="form.guestsCount <= 1"
                  aria-label="Giảm số người tham dự"
                  @click="form.guestsCount = Math.max(1, form.guestsCount - 1)"
                >
                  −
                </button>
                <span class="w-8 text-center font-display text-lg font-semibold text-[#6E111E] tabular-nums">
                  {{ form.guestsCount }}
                </span>
                <button
                  type="button"
                  class="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#1E1916]/20 bg-[#FBF8F3] text-base font-medium text-[#1E1916] transition hover:border-[#8A1525] disabled:cursor-not-allowed disabled:opacity-40"
                  :disabled="form.guestsCount >= 10"
                  aria-label="Tăng số người tham dự"
                  @click="form.guestsCount = Math.min(10, form.guestsCount + 1)"
                >
                  +
                </button>
              </div>
            </div>

            <!-- Wedding wish textarea -->
            <div>
              <label for="rsvp-message" class="block text-sm font-medium text-[#1E1916]">
                Lời chúc gửi tới Quang Công &amp; Nguyễn Thị Huyền
              </label>
              <textarea
                id="rsvp-message"
                v-model="form.message"
                rows="3"
                maxlength="500"
                placeholder="Gửi vài dòng chúc phúc tới cô dâu chú rể..."
                class="mt-2 block w-full resize-y rounded-xl border border-[#1E1916]/18 bg-[#FBF8F3] px-4 py-3 text-base text-[#1E1916] placeholder:text-[#6F635B]/80 transition focus:border-[#8A1525] focus:outline-none sm:text-sm"
              />
            </div>

            <!-- Inline error summary -->
            <p
              v-if="submitError"
              role="alert"
              class="rounded-xl border border-[#8A1525]/30 bg-[#8A1525]/8 px-4 py-3 text-sm text-[#6E111E]"
            >
              {{ submitError }}
            </p>

            <button
              type="submit"
              :disabled="submitting"
              class="inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#8A1525] px-6 py-3.5 text-sm font-medium text-[#FAF5ED] shadow-[0_14px_28px_-14px_rgba(110,17,30,0.65)] transition hover:bg-[#6E111E] disabled:cursor-not-allowed disabled:opacity-70"
            >
              <Loader2 v-if="submitting" class="h-4 w-4 animate-spin" aria-hidden="true" />
              <Send v-else class="h-4 w-4" aria-hidden="true" />
              <span>{{ submitting ? 'Đang gửi xác nhận...' : 'Gửi xác nhận tham dự' }}</span>
            </button>

            <div class="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs text-[#6F635B]">
              <span>Danh sách đăng ký được kết nối với Google Sheet của gia đình.</span>
              <a
                :href="config.public.googleSheetUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-1 font-medium text-[#6E111E] underline decoration-[#6E111E]/35 underline-offset-4 hover:decoration-[#6E111E]"
              >
                <span>Mở Google Sheet</span>
                <ExternalLink class="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </form>
        </div>

        <!-- Live Guestbook Wishes Wall -->
        <aside v-reveal="{ variant: 'right', delay: 120 }" class="min-w-0 lg:col-span-5">
          <div class="flex items-baseline justify-between border-b border-[#1E1916]/14 pb-4">
            <h3 class="font-display text-2xl font-medium text-[#1E1916]">
              Sổ Lưu Bút Chúc Phúc
            </h3>
            <span class="text-xs font-medium text-[#6F635B] tabular-nums">
              {{ wishesList.length }} lời chúc
            </span>
          </div>

          <div class="mt-5 max-h-[34rem] space-y-4 overflow-y-auto pr-1">
            <article
              v-for="wish in wishesList"
              :key="wish.id"
              class="min-w-0 break-words rounded-2xl border border-[#1E1916]/10 bg-[#FBF8F3] p-5 shadow-[var(--shadow-card)]"
            >
              <div class="flex flex-wrap items-center justify-between gap-2">
                <h4 class="font-display text-lg font-semibold text-[#1E1916]">
                  {{ wish.name }}
                </h4>
                <span class="rounded-full bg-[#F2EBE0] px-2.5 py-0.5 text-xs font-medium text-[#6E111E]">
                  {{ wish.side }}
                </span>
              </div>

              <p v-if="wish.message" class="mt-2.5 break-words text-justify text-sm leading-relaxed text-[#554A44]">
                “{{ wish.message }}”
              </p>
              <p v-else class="mt-2 text-sm italic text-[#6F635B]">
                Đã gửi xác nhận tham dự chung vui cùng cô dâu &amp; chú rể.
              </p>

              <p class="mt-3 text-xs font-medium text-[#6F635B] tabular-nums">
                {{ wish.attendance }}
                <template v-if="wish.guestsCount > 0">
                  · {{ wish.guestsCount }} người
                </template>
              </p>
            </article>
          </div>
        </aside>
      </div>
    </div>
  </section>
</template>
