import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type User = {
  id: string
  role: 'PATIENT' | 'DOCTOR'
}

type Store = {
  user: User | null
  token: string | null
  setUser: (user: User, token?: string) => void
  clearUser: () => void
}

export const useStore = create<Store>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      setUser: (user, token) => set({ user, token: token || null }),
      clearUser: () => set({ user: null, token: null }),
    }),
    { name: 'auth-storage' }
  )
)
