/**
 * Cliente HTTP para el backend. La URL base se define en `.env` como `VITE_API_BASE_URL`.
 * Usa los métodos estándar HTTP (GET, POST, PUT, PATCH, DELETE) contra esa base.
 */

const baseUrl = () => {
  const u = import.meta.env.VITE_API_BASE_URL
  if (!u) {
    console.warn(
      '[api] VITE_API_BASE_URL no está definida; las peticiones fallarán hasta configurar .env',
    )
    return ''
  }
  return u.replace(/\/$/, '')
}

const timeoutMs = () => {
  const raw = import.meta.env.VITE_API_TIMEOUT_MS
  const n = raw ? Number.parseInt(raw, 10) : 30_000
  return Number.isFinite(n) && n > 0 ? n : 30_000
}

export type ApiRequestInit = Omit<RequestInit, 'body'> & {
  body?: unknown
}

async function request<T>(
  path: string,
  method: string,
  init: ApiRequestInit = {},
): Promise<T> {
  const { body, headers: hdrs, signal, ...rest } = init
  const url = `${baseUrl()}${path.startsWith('/') ? path : `/${path}`}`
  const headers = new Headers(hdrs)
  let bodyInit: BodyInit | undefined
  if (body !== undefined && body !== null) {
    if (
      typeof body === 'string' ||
      body instanceof Blob ||
      body instanceof FormData ||
      body instanceof URLSearchParams
    ) {
      bodyInit = body
    } else {
      if (!headers.has('Content-Type')) {
        headers.set('Content-Type', 'application/json')
      }
      bodyInit = JSON.stringify(body)
    }
  }

  const controller = new AbortController()
  const t = window.setTimeout(() => controller.abort(), timeoutMs())
  if (signal) {
    if (signal.aborted) controller.abort()
    else signal.addEventListener('abort', () => controller.abort(), { once: true })
  }

  try {
    const res = await fetch(url, {
      ...rest,
      method,
      headers,
      body: bodyInit,
      signal: controller.signal,
    })
    if (!res.ok) {
      const text = await res.text().catch(() => '')
      throw new Error(
        `HTTP ${res.status} ${res.statusText}${text ? `: ${text}` : ''}`,
      )
    }
    if (res.status === 204) {
      return undefined as T
    }
    const ct = res.headers.get('content-type')
    if (ct?.includes('application/json')) {
      const text = await res.text()
      if (!text) return undefined as T
      return JSON.parse(text) as T
    }
    return undefined as T
  } finally {
    window.clearTimeout(t)
  }
}

export const api = {
  get: <T>(path: string, init?: ApiRequestInit) =>
    request<T>(path, 'GET', init),

  post: <T>(path: string, body?: unknown, init?: ApiRequestInit) =>
    request<T>(path, 'POST', { ...init, body }),

  put: <T>(path: string, body?: unknown, init?: ApiRequestInit) =>
    request<T>(path, 'PUT', { ...init, body }),

  patch: <T>(path: string, body?: unknown, init?: ApiRequestInit) =>
    request<T>(path, 'PATCH', { ...init, body }),

  delete: <T>(path: string, init?: ApiRequestInit) =>
    request<T>(path, 'DELETE', init),
}
