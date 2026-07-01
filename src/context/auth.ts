import { createContext } from 'react'

export interface UserProfile {
  name: string
  role: string
}

export interface AuthContextValue {
  user: UserProfile | null
  isAuthenticated: boolean
  login: () => void
  logout: () => void
}

export const AuthContext = createContext<AuthContextValue>({
  user: null,
  isAuthenticated: false,
  login: () => undefined,
  logout: () => undefined,
})
