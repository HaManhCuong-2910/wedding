<script setup lang="ts">
import { CalendarPlus } from "lucide-vue-next";
import { WEDDING_DATA } from "~/data/wedding";

const { downloadCalendarEvent } = useWeddingCalendar();

const mounted = ref(false);
const remaining = ref({
  days: 0,
  hours: 0,
  minutes: 0,
  seconds: 0,
  passed: false,
});

let timerId: ReturnType<typeof setInterval> | null = null;

function updateCountdown() {
  const targetMs = new Date(WEDDING_DATA.date.isoTarget).getTime();
  const diff = targetMs - Date.now();

  if (diff <= 0) {
    remaining.value = {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      passed: true,
    };
    return;
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  remaining.value = { days, hours, minutes, seconds, passed: false };
}

function pad(n: number): string {
  return String(n).padStart(2, "0");
}

function saveMainWeddingDate() {
  downloadCalendarEvent({
    title: "Đám cưới Phùng Quang Công & Nguyễn Thị Huyền",
    description:
      "Nhà Gái (Nhân Hữu, Nhân Thắng, Bắc Ninh): Tiệc Nhà Gái lúc 16:00 ngày 31/12/2026 DL (23/11 ÂL) & Lễ Vu Quy lúc 11:30 ngày 01/01/2027 DL (24/11 ÂL). Nhà Trai (Số 10 Phai Luông 8, Lương Văn Tri, TP. Lạng Sơn): Lễ Thành Hôn lúc 15:30 & Tiệc Nhà Trai lúc 16:30 ngày 01/01/2027 DL (24/11 ÂL).",
    location: "Bắc Ninh & Lạng Sơn",
    startIso: "2027-01-01T11:30:00+07:00",
    endIso: "2027-01-01T19:30:00+07:00",
    filename: "dam-cuoi-quang-cong-nguyen-thi-huyen-01-01-2027",
  });
}

onMounted(() => {
  mounted.value = true;
  updateCountdown();
  timerId = setInterval(updateCountdown, 1000);
});

onBeforeUnmount(() => {
  if (timerId) clearInterval(timerId);
});
</script>

<template>
  <section
    class="surface-dark relative overflow-hidden bg-[#6E111E] py-20 text-[#FAF5ED] sm:py-24"
  >
    <!-- Soft theatrical crimson curtain fold sheen -->
    <div
      class="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(222,193,138,0.16),transparent_62%)]"
      aria-hidden="true"
    />
    <div
      class="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#DEC18A]/50 to-transparent"
      aria-hidden="true"
    />
    <div
      class="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#DEC18A]/50 to-transparent"
      aria-hidden="true"
    />

    <div class="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
      <div v-reveal="{ variant: 'up' }">
        <h2
          class="font-display text-3xl font-medium tracking-tight text-[#FAF5ED] sm:text-4xl lg:text-5xl"
        >
          Đếm ngược tới khoảnh khắc về chung một nhà
        </h2>
        <p class="mt-3 text-base text-[#E2D5C5]">
          {{ WEDDING_DATA.date.vietnameseDate }} ·
          {{ WEDDING_DATA.date.lunarDate }}
        </p>
      </div>

      <!-- Countdown grid -->
      <div
        v-reveal="{ variant: 'scale', delay: 100 }"
        class="mx-auto mt-10 grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6"
      >
        <div
          class="rounded-2xl border border-[#FAF5ED]/18 bg-[#4A0912]/72 px-4 py-6"
        >
          <p
            class="font-display text-4xl font-semibold text-[#FAF5ED] tabular-nums sm:text-5xl"
          >
            {{ mounted ? pad(remaining.days) : "--" }}
          </p>
          <p class="mt-2 text-xs tracking-[0.2em] text-[#DEC18A] uppercase">
            Ngày
          </p>
        </div>

        <div
          class="rounded-2xl border border-[#FAF5ED]/18 bg-[#4A0912]/72 px-4 py-6"
        >
          <p
            class="font-display text-4xl font-semibold text-[#FAF5ED] tabular-nums sm:text-5xl"
          >
            {{ mounted ? pad(remaining.hours) : "--" }}
          </p>
          <p class="mt-2 text-xs tracking-[0.2em] text-[#DEC18A] uppercase">
            Giờ
          </p>
        </div>

        <div
          class="rounded-2xl border border-[#FAF5ED]/18 bg-[#4A0912]/72 px-4 py-6"
        >
          <p
            class="font-display text-4xl font-semibold text-[#FAF5ED] tabular-nums sm:text-5xl"
          >
            {{ mounted ? pad(remaining.minutes) : "--" }}
          </p>
          <p class="mt-2 text-xs tracking-[0.2em] text-[#DEC18A] uppercase">
            Phút
          </p>
        </div>

        <div
          class="rounded-2xl border border-[#FAF5ED]/18 bg-[#4A0912]/72 px-4 py-6"
        >
          <p
            class="font-display text-4xl font-semibold text-[#FAF5ED] tabular-nums sm:text-5xl"
          >
            {{ mounted ? pad(remaining.seconds) : "--" }}
          </p>
          <p class="mt-2 text-xs tracking-[0.2em] text-[#DEC18A] uppercase">
            Giây
          </p>
        </div>
      </div>

      <p
        v-if="mounted && remaining.passed"
        class="mt-6 font-display text-xl text-[#DEC18A]"
      >
        Ngày vui trọng đại đã điểm — Hân hoan chào đón Quý khách!
      </p>

      <div
        v-reveal="{ variant: 'up', delay: 180 }"
        class="mt-10 flex justify-center"
      >
        <button
          type="button"
          class="inline-flex max-w-full cursor-pointer items-center gap-2.5 rounded-full border border-[#DEC18A]/60 bg-[#FAF5ED] px-5 py-3.5 text-sm font-medium text-[#6E111E] transition duration-200 hover:bg-[#DEC18A] hover:text-[#1E1916] sm:px-7"
          @click="saveMainWeddingDate"
        >
          <CalendarPlus class="h-4 w-4" aria-hidden="true" />
          <span>Lưu ngày 01/01/2027 vào lịch</span>
        </button>
      </div>
    </div>
  </section>
</template>
