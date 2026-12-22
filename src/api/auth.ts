const API_BASE_URL = import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, '')

export const AUTH_ENDPOINTS = {
  login: '/auth/login',
  signup: '/auth/signup',
} as const

export interface LoginRequest {
  email: string
  password: string
}

export interface SignupRequest extends LoginRequest {
  name: string
}

export interface AuthResponse {
  token: string
  user: { id: string; name: string; email: string }
}

/** Its message is written for the person using the form. */
export class AuthError extends Error {}

async function post<T>(path: string, body: unknown): Promise<T> {
  if (!API_BASE_URL) {
    throw new AuthError('This form is not connected yet. Please try again later.')
  }

  let response: Response
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })
  } catch {
    throw new AuthError('We could not reach The Hub. Check your connection and try again.')
  }

  // Expects errors as { "message": "..." }
  const data = await response.json().catch(() => null)
  if (!response.ok || !data) {
    throw new AuthError(data?.message ?? 'Something went wrong. Please try again.')
  }
  return data as T
}

export const login = (body: LoginRequest) => post<AuthResponse>(AUTH_ENDPOINTS.login, body)

export const signup = (body: SignupRequest) => post<AuthResponse>(AUTH_ENDPOINTS.signup, body)
