<script setup lang="ts">
import {
  Calendar,
  CalendarPlus,
  Clock,
  ExternalLink,
  MapPin,
  Shirt,
} from "lucide-vue-next";
import { WEDDING_DATA, type CeremonyEvent } from "~/data/wedding";

const { downloadCalendarEvent } = useWeddingCalendar();

function handleSaveCeremony(ceremony: CeremonyEvent) {
  const scheduleSummary = ceremony.schedule
    .map((slot) => `${slot.label}: ${slot.time}${slot.note ? ` — ${slot.note}` : ""}`)
    .join(" | ");
  const location = `${ceremony.locationName}, ${ceremony.address}`;
  const slotEvents = ceremony.schedule
    .filter((slot) => slot.calendarStartIso && slot.calendarEndIso)
    .map((slot) => ({
      title: `${slot.label} — Phùng Quang Công & Nguyễn Thị Huyền`,
      description: `${ceremony.sideLabel} tại ${ceremony.address}. ${scheduleSummary}.`,
      location,
      startIso: slot.calendarStartIso!,
      endIso: slot.calendarEndIso!,
    }));

  const [first, ...rest] = slotEvents;
  if (first) {
    downloadCalendarEvent({
      ...first,
      additionalEvents: rest,
      filename: `hon-le-${ceremony.id}-cong-huyen-2027`,
    });
    return;
  }

  downloadCalendarEvent({
    title: `${ceremony.title} — Phùng Quang Công & Nguyễn Thị Huyền`,
    description: `${ceremony.sideLabel} tại ${ceremony.address}. ${ceremony.dateDisplay} (${ceremony.lunarDate}).`,
    location,
    startIso: ceremony.calendarStartIso,
    endIso: ceremony.calendarEndIso,
    filename: `hon-le-${ceremony.id}-cong-huyen-2027`,
  });
}
</script>

<template>
  <section
    id="hon-le"
    class="relative overflow-x-clip bg-[#F2EBE0] py-20 sm:py-28"
  >
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div v-reveal="{ variant: 'up' }" class="mx-auto max-w-2xl text-center">
        <h2
          class="font-display text-3xl font-medium tracking-tight text-[#1E1916] sm:text-4xl lg:text-5xl"
        >
          Thời gian &amp; Địa điểm Hôn lễ
        </h2>
        <p class="mt-4 text-base leading-relaxed text-[#554A44]">
          Tiệc mừng và hôn lễ được tổ chức vào ngày
          <strong class="font-semibold text-[#6E111E]"
            >31/12/2026 – 01/01/2027</strong
          >
          tại cả hai gia đình Nhà trai và Nhà gái. Kính mong Quý khách sắp xếp
          thời gian chung vui cùng gia đình.
        </p>
      </div>

      <!-- Two-venue side-by-side invitation cards -->
      <div class="mt-14 grid gap-8 lg:grid-cols-2 lg:gap-10">
        <article
          v-for="(ceremony, idx) in WEDDING_DATA.ceremonies"
          :key="ceremony.id"
          v-reveal="{ variant: idx === 0 ? 'left' : 'right', delay: idx * 100 }"
          class="flex min-w-0 flex-col justify-between rounded-2xl border border-[#1E1916]/12 bg-[#FBF8F3] p-5 shadow-[var(--shadow-editorial)] sm:p-9"
        >
          <div>
            <h3
              class="font-display text-2xl font-medium text-[#1E1916] sm:text-3xl"
            >
              {{ ceremony.title }}
            </h3>

            <!-- Side badge & province -->
            <div
              class="mt-3 flex flex-wrap items-center justify-between gap-2 border-b border-[#1E1916]/10 pb-5"
            >
              <span
                class="inline-flex items-center gap-1.5 rounded-full bg-[#6E111E] px-4 py-1.5 text-xs font-medium tracking-[0.14em] text-[#FAF5ED] uppercase"
              >
                <MapPin class="h-3.5 w-3.5" aria-hidden="true" />
                <span>{{ ceremony.sideLabel }}</span>
              </span>
              <span class="text-sm font-medium text-[#554A44] tabular-nums">
                {{
                  ceremony.weekday
                    ? `${ceremony.weekday}, ${ceremony.dateDisplay}`
                    : ceremony.dateDisplay
                }}
              </span>
            </div>

            <!-- Date & address rows -->
            <div class="mt-5 space-y-3 text-sm text-[#554A44]">
              <p class="flex items-start gap-3">
                <Calendar
                  class="mt-0.5 h-4 w-4 shrink-0 text-[#8A1525]"
                  aria-hidden="true"
                />
                <span>
                  <strong class="font-medium text-[#1E1916]">{{
                    ceremony.weekday
                      ? `${ceremony.weekday}, ngày ${ceremony.dateDisplay}`
                      : `Ngày ${ceremony.dateDisplay}`
                  }}</strong>
                  · {{ ceremony.lunarDate }}
                </span>
              </p>
              <p class="flex items-start gap-3">
                <MapPin
                  class="mt-0.5 h-4 w-4 shrink-0 text-[#8A1525]"
                  aria-hidden="true"
                />
                <span>
                  <strong class="font-medium text-[#1E1916]">{{
                    ceremony.locationName
                  }}</strong>
                  —
                  {{ ceremony.address }}
                </span>
              </p>
            </div>

            <!-- Ceremony timeline -->
            <div class="mt-7 border-t border-[#1E1916]/10 pt-6">
              <div class="mb-4 flex items-center justify-between gap-2">
                <h4
                  class="flex items-center gap-2 text-sm font-semibold text-[#1E1916]"
                >
                  <Clock class="h-4 w-4 text-[#8A1525]" aria-hidden="true" />
                  <span>Khung giờ tổ chức</span>
                </h4>
                <span
                  v-if="ceremony.isTemporaryTime"
                  class="rounded-full border border-[#B38945]/45 bg-[#F2EBE0] px-2.5 py-0.5 text-xs font-medium text-[#6E111E]"
                >
                  Giờ dự kiến
                </span>
              </div>

              <ol class="space-y-4">
                <li
                  v-for="slot in ceremony.schedule"
                  :key="slot.time + slot.label"
                  class="flex items-baseline gap-4 text-sm"
                >
                  <span
                    class="w-14 shrink-0 font-display text-base font-semibold text-[#6E111E] tabular-nums"
                  >
                    {{ slot.time }}
                  </span>
                  <div class="min-w-0">
                    <p class="font-medium text-[#1E1916]">{{ slot.label }}</p>
                    <p
                      v-if="slot.note"
                      class="mt-0.5 text-xs text-[#554A44] tabular-nums"
                    >
                      {{ slot.note }}
                    </p>
                  </div>
                </li>
              </ol>

              <p
                v-if="ceremony.isTemporaryTime"
                class="mt-4 text-xs italic text-[#6F635B]"
              >
                * Giờ tổ chức chính thức đang được hai gia đình thống nhất và sẽ
                cập nhật sớm trước ngày lễ.
              </p>
            </div>
          </div>

          <!-- Actions -->
          <div
            class="mt-8 flex flex-col gap-3 border-t border-[#1E1916]/10 pt-6 sm:flex-row"
          >
            <a
              :href="ceremony.mapUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#8A1525] px-5 py-3 text-sm font-medium text-[#FAF5ED] transition hover:bg-[#6E111E]"
            >
              <span>Chỉ đường</span>
              <ExternalLink class="h-4 w-4" aria-hidden="true" />
            </a>
            <button
              type="button"
              class="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full border border-[#1E1916]/20 px-5 py-3 text-sm font-medium text-[#1E1916] transition hover:border-[#8A1525] hover:text-[#8A1525]"
              @click="handleSaveCeremony(ceremony)"
            >
              <CalendarPlus class="h-4 w-4" aria-hidden="true" />
              <span>Thêm vào lịch</span>
            </button>
          </div>
        </article>
      </div>

      <!-- Dress code strip -->
      <div
        v-reveal="{ variant: 'up', delay: 160 }"
        class="mt-12 rounded-2xl border border-[#1E1916]/12 bg-[#FBF8F3] px-5 py-6 sm:px-9 sm:py-7"
      >
        <div
          class="flex flex-col items-center justify-between gap-6 md:flex-row"
        >
          <div class="text-center md:text-left">
            <h3
              class="flex items-center justify-center gap-2 font-display text-xl font-medium text-[#1E1916] md:justify-start"
            >
              <Shirt class="h-5 w-5 text-[#8A1525]" aria-hidden="true" />
              <span>Gợi ý trang phục dự tiệc (Dress Code)</span>
            </h3>
            <p class="mt-1.5 text-sm text-[#554A44]">
              Tiết trời đầu năm se lạnh — Quý khách có thể chọn trang phục ấm
              áp, thanh lịch theo bảng màu hài hòa cùng không gian tiệc cưới.
            </p>
          </div>

          <div class="flex flex-wrap items-center justify-center gap-4">
            <div
              v-for="swatch in WEDDING_DATA.dressCode"
              :key="swatch.name"
              class="flex flex-col items-center gap-1.5"
            >
              <span
                class="h-10 w-10 rounded-full shadow-xs"
                :class="swatch.border ? 'border border-[#1E1916]/20' : ''"
                :style="{ backgroundColor: swatch.hex }"
                aria-hidden="true"
              />
              <span class="text-xs font-medium text-[#554A44]">{{
                swatch.name
              }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
