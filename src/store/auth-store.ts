import { create } from "zustand";
import type { User } from "@/types/auth";

const TOKEN_KEY = "auth_token";
const USER_KEY = "auth_user";

function setCookie(name: string, value: string) {
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${name}=${encodeURIComponent(value)}; path=/; SameSite=Lax${secure}`;
}

function getCookie(name: string): string | null {
  const prefix = `${name}=`;
  const match = document.cookie
    .split("; ")
    .find((cookie) => cookie.startsWith(prefix));

  if (!match) return null;
  return decodeURIComponent(match.slice(prefix.length));
}

function removeCookie(name: string) {
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${name}=; path=/; max-age=0; SameSite=Lax${secure}`;
}

interface AuthStore {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
  hydrate: () => void;
}

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  token: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,

  login: async (username, password) => {
    set({ isLoading: true, error: null });

    await new Promise((r) => setTimeout(r, 800));

    if (password.length < 4) {
      set({ isLoading: false, error: "Invalid credentials" });
      return;
    }

    const token = btoa(`${username}:${Date.now()}`);
    const user: User = { username, email: `${username}@example.com` };

    setCookie(TOKEN_KEY, token);
    setCookie(USER_KEY, JSON.stringify(user));

    set({ user, token, isAuthenticated: true, isLoading: false, error: null });
  },

  logout: () => {
    removeCookie(TOKEN_KEY);
    removeCookie(USER_KEY);
    set({ user: null, token: null, isAuthenticated: false, error: null });
  },

  hydrate: () => {
    const token = getCookie(TOKEN_KEY);
    const userStr = getCookie(USER_KEY);
    if (token && userStr) {
      try {
        const user = JSON.parse(userStr) as User;
        set({ user, token, isAuthenticated: true });
      } catch {
        removeCookie(TOKEN_KEY);
        removeCookie(USER_KEY);
      }
    }
  },
}));
