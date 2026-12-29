const API_BASE_URL = import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, '')

export const AUTH_ENDPOINTS = {
  login: '/auth/login',
  signup: '/auth/signup',
  verifyEmail: '/auth/verify-email',
} as const

const TOKEN_KEY = 'hub.accessToken'
const EMAIL_KEY = 'hub.email'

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

export interface User {
  name: string
  email: string
  imageUrl?: string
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

export const getToken = () => sessionStorage.getItem(TOKEN_KEY)

export function logout() {
  sessionStorage.removeItem(TOKEN_KEY)
  sessionStorage.removeItem(EMAIL_KEY)
}

function readClaims(token: string): Partial<User> {
  try {
    const base64 = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')
    const bytes = Uint8Array.from(atob(base64), (char) => char.charCodeAt(0))
    return JSON.parse(new TextDecoder().decode(bytes))
  } catch {
    return {}
  }
}

// There is no profile endpoint, so this reads the token and falls back to the typed email.
export function getUser(): User {
  const claims = readClaims(getToken() ?? '')
  const email = claims.email ?? sessionStorage.getItem(EMAIL_KEY) ?? ''
  return { email, name: claims.name ?? email }
}

/** Sends a POST when there is a body, otherwise a GET. */
export async function request<T>(path: string, body?: unknown): Promise<T> {
  if (!API_BASE_URL) {
    throw new AuthError('This form is not connected yet. Please try again later.')
  }

  const token = getToken()
  let response: Response
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      method: body ? 'POST' : 'GET',
      headers: {
        ...(body ? { 'Content-Type': 'application/json' } : {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: body ? JSON.stringify(body) : undefined,
    })
  } catch {
    throw new AuthError('We could not reach Test todo list. Check your connection and try again.')
  }

  // An expired or rejected token ends the session.
  if (response.status === 401 && token) {
    logout()
    window.location.assign('/login')
  }

  // Errors come as { message: string | string[] }, a list for validation failures.
  const data = await response.json().catch(() => null)
  if (!response.ok || !data) {
    throw new AuthError(errorMessage(response.status, data?.message))
  }
  return data as T
}

export async function login(body: LoginRequest) {
  logout()
  const { accessToken } = await request<LoginResponse>(AUTH_ENDPOINTS.login, body)
  // Cleared when the tab closes, so it does not linger on a shared computer.
  sessionStorage.setItem(TOKEN_KEY, accessToken)
  sessionStorage.setItem(EMAIL_KEY, body.email)
}

export const signup = (body: SignupRequest) => request<MessageResponse>(AUTH_ENDPOINTS.signup, body)

export const verifyEmail = (token: string) =>
  request<MessageResponse>(AUTH_ENDPOINTS.verifyEmail, { token })
