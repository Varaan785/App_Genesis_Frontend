const BASE = import.meta.env.VITE_API_URL ?? ''

async function http<T>(input: RequestInfo, init?: RequestInit): Promise<T> {
  const res = await fetch(input, {
    headers: { 'Content-Type': 'application/json', ...(init?.headers || {}) },
    ...init,
  })
  if (!res.ok) {
    const text = await res.text().catch(() => '')
    throw new Error(`HTTP ${res.status}: ${text || res.statusText}`)
  }
  return res.json() as Promise<T>
}

export const api = {
  get: <T>(path: string) => http<T>(BASE + path),
  post: <T>(path: string, body?: unknown) =>
    http<T>(BASE + path, { method: 'POST', body: JSON.stringify(body) }),
}
