export class ApiClientError extends Error {
  readonly status: number

  constructor(message: string, status: number) {
    super(message)
    this.name = "ApiClientError"
    this.status = status
  }
}

async function request<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, {
    ...init,
    headers: {
      Accept: "application/json",
      ...init?.headers,
    },
  })

  if (!response.ok) {
    let message = `Request failed with status ${response.status}.`

    try {
      const contentType = response.headers.get("content-type") ?? ""
      if (contentType.includes("application/json")) {
        const body = await response.json() as { message?: string; error?: string }
        message = body.message || body.error || message
      } else {
        const body = await response.text()
        if (body.trim()) message = body.trim()
      }
    } catch {
      // Keep the status-based fallback message.
    }

    throw new ApiClientError(message, response.status)
  }

  if (response.status === 204) {
    return undefined as T
  }

  return response.json() as Promise<T>
}

export const apiClient = {
  get: <T>(url: string, init?: RequestInit) => request<T>(url, init),
  post: <T>(url: string, body: unknown, init?: RequestInit) =>
    request<T>(url, {
      ...init,
      method: "POST",
      body: JSON.stringify(body),
      headers: { "Content-Type": "application/json", ...init?.headers },
    }),
  patch: <T>(url: string, body: unknown, init?: RequestInit) =>
    request<T>(url, {
      ...init,
      method: "PATCH",
      body: JSON.stringify(body),
      headers: { "Content-Type": "application/json", ...init?.headers },
    }),
  delete: (url: string, init?: RequestInit) =>
    request<void>(url, { ...init, method: "DELETE" }),
}
