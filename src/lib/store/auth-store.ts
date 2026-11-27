'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Profile } from '@/types/queue';
import { DEMO_ACCOUNTS, DEMO_PASSWORD, IS_DEMO_MODE } from '@/lib/demo-data';

interface AuthState {
  user: Profile | null;
  isLoading: boolean;
  error: string | null;
  isDemoMode: boolean;

  login: (email: string, password: string) => Promise<Profile>;
  logout: () => Promise<void>;
  updatePreferences: (prefs: Partial<Pick<Profile, 'preferred_language' | 'preferred_theme'>>) => void;
  clearError: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isLoading: false,
      error: null,
      isDemoMode: IS_DEMO_MODE,

      login: async (email: string, password: string) => {
        set({ isLoading: true, error: null });
        try {
          // Demo mode: check against demo accounts
          if (get().isDemoMode) {
            await new Promise(r => setTimeout(r, 600)); // Simulate network
            const account = DEMO_ACCOUNTS.find(
              a => a.email.toLowerCase() === email.toLowerCase()
            );
            if (!account) {
              throw new Error('Account not found. Use a demo account email.');
            }
            if (password !== DEMO_PASSWORD) {
              throw new Error(`Incorrect password. Demo password is: ${DEMO_PASSWORD}`);
            }
            set({ user: account, isLoading: false });
            return account;
          }
          // Cloud mode (Supabase) - placeholder
          throw new Error('Cloud auth not configured. Please use demo accounts.');
        } catch (err) {
          const message = err instanceof Error ? err.message : 'Login failed';
          set({ error: message, isLoading: false });
          throw err;
        }
      },

      logout: async () => {
        set({ user: null, error: null });
      },

      updatePreferences: (prefs) => {
        const { user } = get();
        if (user) {
          set({ user: { ...user, ...prefs } });
        }
      },

      clearError: () => set({ error: null }),
    }),
    {
      name: 'mediturn-auth',
      partialize: (state) => ({ user: state.user }),
    }
  )
);
