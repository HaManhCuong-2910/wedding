import { appendLocalRsvp, type RsvpRecord } from '~/server/utils/rsvpStore'

const ALLOWED_SIDES = [
  'Nhà Gái',
  'Nhà Trai',
  'Cả hai gia đình',
  'Nhà Gái (Bắc Ninh)',
  'Nhà Trai (Lạng Sơn)',
] as const
const ALLOWED_ATTENDANCE = ['Chắc chắn tham dự', 'Rất tiếc không thể tham dự'] as const

export default defineEventHandler(async (event) => {
  const body = await readBody<Record<string, unknown>>(event)

  const name = typeof body?.name === 'string' ? body.name.trim() : ''
  const phone = typeof body?.phone === 'string' ? body.phone.trim().slice(0, 24) : ''
  const side =
    typeof body?.side === 'string' && (ALLOWED_SIDES as readonly string[]).includes(body.side)
      ? body.side
      : ALLOWED_SIDES[0]
  const attendance =
    typeof body?.attendance === 'string' &&
    (ALLOWED_ATTENDANCE as readonly string[]).includes(body.attendance)
      ? body.attendance
      : ALLOWED_ATTENDANCE[0]

  const rawGuests = Number(body?.guestsCount ?? 1)
  const guestsCount =
    attendance === 'Rất tiếc không thể tham dự'
      ? 0
      : Number.isFinite(rawGuests)
        ? Math.min(Math.max(Math.round(rawGuests), 1), 10)
        : 1

  const message = typeof body?.message === 'string' ? body.message.trim().slice(0, 500) : ''

  if (name.length < 2 || name.length > 80) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Vui lòng nhập họ và tên hợp lệ (từ 2 đến 80 ký tự).',
    })
  }

  const config = useRuntimeConfig(event)
  const googleScriptUrl = typeof config.googleScriptUrl === 'string' ? config.googleScriptUrl.trim() : ''

  let syncedToGoogleSheet = false
  let syncWarning: string | null = null

  if (googleScriptUrl) {
    try {
      const response = await fetch(googleScriptUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        redirect: 'follow',
        body: JSON.stringify({
          name,
          phone,
          side,
          attendance,
          guestsCount,
          message,
        }),
      })

      if (response.ok) {
        syncedToGoogleSheet = true
      } else {
        syncWarning = `Google Apps Script phản hồi mã ${response.status}. Dữ liệu vẫn được lưu dự phòng.`
      }
    } catch {
      syncWarning = 'Không thể kết nối Google Sheet lúc này. Dữ liệu đã được lưu dự phòng trên máy chủ.'
    }
  } else {
    syncWarning = 'Chưa cấu hình NUXT_GOOGLE_SCRIPT_URL trong .env — dữ liệu đang lưu nội bộ.'
  }

  const entry: RsvpRecord = {
    id: `rsvp-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    name,
    phone: phone || undefined,
    side,
    attendance,
    guestsCount,
    message,
    createdAt: new Date().toISOString(),
    syncedToGoogleSheet,
  }

  await appendLocalRsvp(entry)

  return {
    ok: true,
    syncedToGoogleSheet,
    syncWarning,
    entry: {
      id: entry.id,
      name: entry.name,
      side: entry.side,
      attendance: entry.attendance,
      guestsCount: entry.guestsCount,
      message: entry.message,
      createdAt: entry.createdAt,
    },
  }
})
