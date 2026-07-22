// ─── Auth Store (Zustand) ─────────────────────────────────────────────────────
// Persists JWT and user info to localStorage.
// Role hierarchy: devotee < staff < admin < super_admin

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { api } from "@/lib/api";

export type UserRole = "devotee" | "staff" | "admin" | "super_admin";

export interface AuthUser {
  id: string;
  full_name: string;
  email: string;
  phone?: string;
  role: UserRole;
  is_active: boolean;
}

interface AuthState {
  token: string | null;
  user: AuthUser | null;
  isLoading: boolean;
  error: string | null;

  // Actions
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  clearError: () => void;
  setToken: (token: string, user: AuthUser) => void;

  // Computed helpers
  isAuthenticated: () => boolean;
  isAdmin: () => boolean;
  isSuperAdmin: () => boolean;
  isStaff: () => boolean;
  hasAdminAccess: () => boolean; // staff | admin | super_admin
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      token: null,
      user: null,
      isLoading: false,
      error: null,

      login: async (email: string, password: string) => {
        set({ isLoading: true, error: null });
        try {
          // POST /api/v1/auth/login
          const res = await api.post<{
            access_token: string;
            token_type: string;
            user: AuthUser;
          }>("/api/v1/auth/login", { email, password });

          set({
            token: res.access_token,
            user: res.user,
            isLoading: false,
            error: null,
          });
        } catch (err: unknown) {
          const message =
            err instanceof Error ? err.message : "Login failed. Please try again.";
          set({ isLoading: false, error: message, token: null, user: null });
          throw err;
        }
      },

      logout: () => {
        set({ token: null, user: null, error: null });
      },

      clearError: () => set({ error: null }),

      setToken: (token: string, user: AuthUser) => {
        set({ token, user, isLoading: false, error: null });
      },

      // Computed
      isAuthenticated: () => !!get().token && !!get().user,
      isAdmin: () => get().user?.role === "admin" || get().user?.role === "super_admin",
      isSuperAdmin: () => get().user?.role === "super_admin",
      isStaff: () => get().user?.role === "staff",
      hasAdminAccess: () =>
        ["staff", "admin", "super_admin"].includes(get().user?.role ?? ""),
    }),
    {
      name: "smvd-auth",
      // Only persist token and user — not loading/error state
      partialize: (state) => ({ token: state.token, user: state.user }),
    }
  )
);
