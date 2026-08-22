import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { User, AuthState } from '../types'
import { apiClient } from '../api/client'

interface AuthStore extends AuthState {
  setAuth: (user: User, token: string) => void
  clearAuth: () => void
  checkAuth: () => Promise<void>
  updateUser: (user: Partial<User>) => void
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,

      setAuth: (user, token) => {
        set({ user, token, isAuthenticated: true })
        localStorage.setItem('token', token)
      },

      clearAuth: () => {
        set({ user: null, token: null, isAuthenticated: false })
        localStorage.removeItem('token')
      },

      checkAuth: async () => {
        const token = localStorage.getItem('token')
        if (!token) {
          get().clearAuth()
          return
        }

        try {
          set({ isLoading: true })
          const response = await apiClient.get<{ data: User }>('/auth/me')
          set({ user: response.data.data, token, isAuthenticated: true })
        } catch (error) {
          get().clearAuth()
        } finally {
          set({ isLoading: false })
        }
      },

      updateUser: (userData) => {
        const currentUser = get().user
        if (currentUser) {
          set({ user: { ...currentUser, ...userData } })
        }
      },
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
)
