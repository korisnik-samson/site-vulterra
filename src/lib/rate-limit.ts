/**
 * In-memory sliding-window rate limiter.
 * Fine for a single container; use Redis if you ever run several replicas.
 */
const hits = new Map<string, number[]>()

export function rateLimit(key: string, limit: number, windowMs: number) {
    const now = Date.now()
    const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs)

    if (recent.length >= limit) {
        hits.set(key, recent)
        return false
    }

    recent.push(now)
    hits.set(key, recent)

    if (hits.size > 10_000) hits.clear() // memory cap

    return true
}