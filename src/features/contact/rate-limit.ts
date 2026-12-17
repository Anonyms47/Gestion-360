/**
 * Limitation des envois par client (fenêtre glissante, en mémoire).
 * Suffisant pour une instance unique ; derrière plusieurs instances
 * (serverless), à remplacer par un stockage partagé (voir docs/SECURITY.md).
 */
const hits = new Map<string, number[]>();

export function rateLimit(key: string, { limit = 3, windowMs = 10 * 60 * 1000, now = Date.now() } = {}) {
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= limit) {
    hits.set(key, recent);
    return { ok: false as const, retryAfterMs: windowMs - (now - recent[0]) };
  }
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) {
    for (const [k, v] of hits) if (v.every((t) => now - t >= windowMs)) hits.delete(k);
  }
  return { ok: true as const };
}

export function __resetRateLimit() {
  hits.clear();
}
