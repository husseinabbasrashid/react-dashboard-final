// ─── User ──────────────────────────────────────────────────────
export interface User {
  id: number
  email: string
  first_name: string
  last_name: string
  avatar: string
}

export interface UsersMeta {
  page: number
  total: number
  totalPages: number
}

export interface UsersResponse {
  data: User[]
  page: number
  total: number
  total_pages: number
}

// ─── Auth ──────────────────────────────────────────────────────
export interface LoginCredentials {
  email: string
  password: string
}

export interface LoginResponse {
  token: string
}

// ─── Form ──────────────────────────────────────────────────────
export interface LoginFormData {
  email: string
  password: string
}

export interface LoginFormErrors {
  email: string
  password: string
}

export interface ValidationResult {
  errors: LoginFormErrors
  isValid: boolean
}

// ─── Auth Context ──────────────────────────────────────────────
export interface AuthContextValue {
  token: string | null
  isAuthenticated: boolean
  login: (token: string) => void
  logout: () => void
}
