/**
 * Anti-spam du formulaire de contact.
 *
 * Trois niveaux :
 *  - rejet immédiat : champ piège rempli, envoi trop rapide, champs invalides ;
 *  - score de suspicion : liens, domaines à risque ;
 *  - au-delà du seuil, le message est ignoré en silence (le bot reçoit un 200).
 */

export interface ContactPayload {
  name: string
  email: string
  subject: string
  message: string
  /** Champ piège, invisible pour un humain : doit rester vide. */
  website?: string
  /** Horodatage (ms) de l'affichage du formulaire côté client. */
  startedAt?: number
}

export type Verdict =
  | { action: 'reject', reason: string }
  | { action: 'drop', reason: string, score: number }
  | { action: 'send', score: number, suspicious: boolean }

export const LIMITS = {
  name: 100,
  email: 254,
  subject: 150,
  message: 5000,
  minFillMs: 3000,
  maxFillMs: 1000 * 60 * 60 * 6,
  dropScore: 3
} as const

/** Extensions de domaine très utilisées par le spam et le phishing. */
const RISKY_TLDS = [
  'my.id', 'online', 'site', 'xyz', 'top', 'click', 'icu', 'buzz', 'shop',
  'live', 'rest', 'monster', 'cfd', 'sbs', 'lol', 'quest', 'cyou', 'zip', 'mov'
]

const URL_RE = /\b(?:https?:\/\/|www\.)[^\s<>"']+/gi
const EMAIL_RE = /^[^\s@<>()]+@[^\s@<>()]+\.[a-z]{2,}$/i
// eslint-disable-next-line no-control-regex
const CONTROL_RE = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g

export function clean(value: unknown, max: number, singleLine = true): string {
  if (typeof value !== 'string') return ''
  let v = value.replace(CONTROL_RE, '')
  if (singleLine) v = v.replace(/[\r\n]+/g, ' ')
  return v.trim().slice(0, max)
}

export function extractUrls(text: string): string[] {
  return text.match(URL_RE) ?? []
}

function hostOf(raw: string): string {
  try {
    return new URL(raw.startsWith('http') ? raw : `https://${raw}`).hostname.toLowerCase()
  } catch {
    return ''
  }
}

export function hasRiskyTld(host: string): boolean {
  const h = host.toLowerCase()
  return RISKY_TLDS.some(tld => h === tld || h.endsWith(`.${tld}`))
}

/** Rend les liens non cliquables dans le mail reçu (https://x → hxxps://x). */
export function defang(text: string): string {
  return text
    .replace(/\bhttp(s?):\/\//gi, 'hxxp$1://')
    .replace(/\bwww\./gi, 'www[.]')
}

export function evaluate(input: ContactPayload, now = Date.now()): Verdict {
  if (input.website && input.website.trim() !== '') {
    return { action: 'drop', reason: 'honeypot', score: Infinity }
  }

  const started = Number(input.startedAt)
  if (!Number.isFinite(started)) return { action: 'drop', reason: 'no-timer', score: Infinity }
  const elapsed = now - started
  if (elapsed < LIMITS.minFillMs) return { action: 'drop', reason: 'too-fast', score: Infinity }
  if (elapsed > LIMITS.maxFillMs) return { action: 'reject', reason: 'expired' }

  if (!input.name || !input.message || !input.subject) return { action: 'reject', reason: 'missing-fields' }
  if (!EMAIL_RE.test(input.email)) return { action: 'reject', reason: 'invalid-email' }
  if (input.message.length < 10) return { action: 'reject', reason: 'message-too-short' }

  let score = 0
  const urls = extractUrls(`${input.subject} ${input.message} ${input.name}`)
  if (urls.length >= 2) score += 2
  else if (urls.length === 1) score += 1
  if (extractUrls(input.name).length > 0) score += 2

  const emailHost = input.email.split('@')[1]?.toLowerCase() ?? ''
  if (hasRiskyTld(emailHost)) score += 2
  if (urls.some(u => hasRiskyTld(hostOf(u)))) score += 2

  if (score >= LIMITS.dropScore) return { action: 'drop', reason: 'score', score }
  return { action: 'send', score, suspicious: score > 0 }
}
