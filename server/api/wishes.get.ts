import { WEDDING_DATA } from '~/data/wedding'
import { readLocalRsvps } from '~/server/utils/rsvpStore'

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig(event)
  const googleScriptUrl = typeof config.googleScriptUrl === 'string' ? config.googleScriptUrl.trim() : ''

  if (googleScriptUrl) {
    try {
      const response = await fetch(googleScriptUrl, {
        method: 'GET',
        redirect: 'follow',
      })
      if (response.ok) {
        const data = (await response.json()) as { ok?: boolean; wishes?: unknown[] }
        if (data?.ok && Array.isArray(data.wishes) && data.wishes.length > 0) {
          return {
            source: 'google-sheet',
            sheetConfigured: true,
            wishes: data.wishes,
          }
        }
      }
    } catch {
      // Fall through cleanly to local + initial wishes
    }
  }

  const local = await readLocalRsvps()
  const sanitizedLocal = local.map((item) => ({
    id: item.id,
    name: item.name,
    side: item.side,
    attendance: item.attendance,
    guestsCount: item.guestsCount,
    message: item.message,
    createdAt: item.createdAt,
  }))

  return {
    source: sanitizedLocal.length > 0 ? 'local' : 'initial',
    sheetConfigured: Boolean(googleScriptUrl),
    wishes: [...sanitizedLocal, ...WEDDING_DATA.initialWishes].slice(0, 30),
  }
})
