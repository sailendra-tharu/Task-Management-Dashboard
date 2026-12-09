export class ApiClientError extends Error {
  readonly status: number

  constructor(message: string, status: number) {
    super(message)
    this.name = "ApiClientError"
    this.status = status
  }
}

export function getApiErrorMessage(error: unknown, action = "complete this request"): string {
  if (error instanceof ApiClientError) {
    if (error.status === 404) return "The requested task could not be found. Refresh the page and try again."
    if (error.status >= 500) return "The server is unavailable right now. Please try again shortly."
    return `The request could not be completed (${error.status}). Please try again.`
  }

  if (error instanceof TypeError) {
    return `Unable to connect to the API. Check that JSON Server is running, then try to ${action}.`
  }

  return `Unable to ${action}. Please try again.`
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
    throw new ApiClientError(
      `Request failed with status ${response.status}.`,
      response.status,
    )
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
