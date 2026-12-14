export interface CalendarEventItem {
  title: string
  description: string
  location: string
  startIso: string
  endIso: string
}

export interface CalendarEventInput extends CalendarEventItem {
  filename: string
  additionalEvents?: CalendarEventItem[]
}

function formatIcsUtc(iso: string): string {
  const date = new Date(iso)
  const pad = (n: number) => String(n).padStart(2, '0')
  return (
    date.getUTCFullYear() +
    pad(date.getUTCMonth() + 1) +
    pad(date.getUTCDate()) +
    'T' +
    pad(date.getUTCHours()) +
    pad(date.getUTCMinutes()) +
    pad(date.getUTCSeconds()) +
    'Z'
  )
}

function escapeIcsText(value: string): string {
  return value.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;')
}

export function useWeddingCalendar() {
  const downloadCalendarEvent = (event: CalendarEventInput) => {
    if (typeof window === 'undefined') return

    const nowUtc = formatIcsUtc(new Date().toISOString())
    const timestamp = Date.now()
    const items: CalendarEventItem[] = [event, ...(event.additionalEvents ?? [])]

    const vevents = items.flatMap((item, idx) => [
      'BEGIN:VEVENT',
      `UID:${event.filename}-${idx}-${timestamp}@conghuyen2027.wedding`,
      `DTSTAMP:${nowUtc}`,
      `DTSTART:${formatIcsUtc(item.startIso)}`,
      `DTEND:${formatIcsUtc(item.endIso)}`,
      `SUMMARY:${escapeIcsText(item.title)}`,
      `DESCRIPTION:${escapeIcsText(item.description)}`,
      `LOCATION:${escapeIcsText(item.location)}`,
      'END:VEVENT',
    ])

    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Phung Quang Cong & Nguyen Thi Huyen//Wedding 2027//VI',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
      ...vevents,
      'END:VCALENDAR',
    ].join('\r\n')

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.setAttribute('download', `${event.filename}.ics`)
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  return {
    downloadCalendarEvent,
  }
}
