const API_BASE_URL = import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, '')

export const AUTH_ENDPOINTS = {
  login: '/auth/login',
  signup: '/auth/signup',
  verifyEmail: '/auth/verify-email',
} as const

const TOKEN_KEY = 'hub.accessToken'

export interface LoginRequest {
  email: string
  password: string
}

export interface SignupRequest extends LoginRequest {
  name: string
  phone: string
}

export interface LoginResponse {
  accessToken: string
}

export interface MessageResponse {
  message: string
}

/** Its message is written for the person using the form. */
export class AuthError extends Error {}

function errorMessage(status: number, message?: string | string[]) {
  if (status === 429) return 'Too many tries. Wait a minute, then try again.'
  // A bare 500 says nothing useful to the person.
  if (status === 500 || !message) return 'Something went wrong. Please try again.'
  return Array.isArray(message) ? message.join('. ') : message
}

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

  // Errors come as { message: string | string[] }, a list for validation failures.
  const data = await response.json().catch(() => null)
  if (!response.ok || !data) {
    throw new AuthError(errorMessage(response.status, data?.message))
  }
  return data as T
}

export async function login(body: LoginRequest) {
  const { accessToken } = await post<LoginResponse>(AUTH_ENDPOINTS.login, body)
  // Cleared when the tab closes, so it does not linger on a shared computer.
  sessionStorage.setItem(TOKEN_KEY, accessToken)
}

export const signup = (body: SignupRequest) => post<MessageResponse>(AUTH_ENDPOINTS.signup, body)

export const verifyEmail = (token: string) =>
  post<MessageResponse>(AUTH_ENDPOINTS.verifyEmail, { token })
