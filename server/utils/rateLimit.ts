/**
 * Limite d'envois par IP, en mémoire (un seul conteneur, ça suffit).
 * Fenêtres : 3 envois / 10 min et 10 envois / 24 h.
 */
const WINDOWS = [
  { ms: 10 * 60 * 1000, max: 3 },
  { ms: 24 * 60 * 60 * 1000, max: 10 }
]
const MAX_WINDOW = Math.max(...WINDOWS.map(w => w.ms))
const hits = new Map<string, number[]>()

export function isRateLimited(key: string, now = Date.now()): boolean {
  const recent = (hits.get(key) ?? []).filter(t => now - t < MAX_WINDOW)
  const limited = WINDOWS.some(w => recent.filter(t => now - t < w.ms).length >= w.max)
  if (!limited) recent.push(now)
  hits.set(key, recent)

  if (hits.size > 5000) {
    for (const [k, list] of hits) {
      if (list.every(t => now - t >= MAX_WINDOW)) hits.delete(k)
    }
  }
  return limited
}

export function resetRateLimit(): void {
  hits.clear()
}
