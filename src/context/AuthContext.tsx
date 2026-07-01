import type { ReactNode } from 'react'
import { useState } from 'react'
import { AuthContext, type UserProfile } from './auth'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>({
    name: 'Admin Thư viện',
    role: 'Quản trị viên',
  })

  const login = () => {
    setUser({ name: 'Admin Thư viện', role: 'Quản trị viên' })
  }

  const logout = () => {
    setUser(null)
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}
