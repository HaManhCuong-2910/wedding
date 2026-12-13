import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'

export interface RsvpRecord {
  id: string
  name: string
  phone?: string
  side: string
  attendance: string
  guestsCount: number
  message: string
  createdAt: string
  syncedToGoogleSheet?: boolean
}

const DATA_FILE = resolve(process.cwd(), '.data', 'rsvps.json')
let memoryStore: RsvpRecord[] = []

export async function readLocalRsvps(): Promise<RsvpRecord[]> {
  try {
    const raw = await readFile(DATA_FILE, 'utf-8')
    const parsed = JSON.parse(raw)
    if (Array.isArray(parsed)) {
      memoryStore = parsed
      return parsed
    }
  } catch {
    // File does not exist yet or filesystem is read-only; fall back to memory store
  }
  return memoryStore
}

export async function appendLocalRsvp(entry: RsvpRecord): Promise<RsvpRecord[]> {
  const existing = await readLocalRsvps()
  const updated = [entry, ...existing].slice(0, 100)
  memoryStore = updated

  try {
    await mkdir(dirname(DATA_FILE), { recursive: true })
    await writeFile(DATA_FILE, JSON.stringify(updated, null, 2), 'utf-8')
  } catch {
    // Keep memoryStore when disk is read-only
  }

  return updated
}
