// store/userStore.ts
import { create } from "zustand";
import type { signInDAO } from "~/http/auth-api/types";
import type { profileItemDAO } from "~/http/account-api/types";
import { persist } from "zustand/middleware";

// Combined user type
export type CombinedUser = {
  // From signInDAO
  name: string;
  email: string;
  account_type: string;
  website?: string;
  followers_count: number;
  followed_count: number;
  total_likes: number;
  token: string;
  has_completed_walkthrough: boolean;
  
  // From profileItemDAO (getUserAPI)
  id?: string;
  bio?: string;
  list_count?: string;
};

interface UserState {
  user: CombinedUser | null;
  setUser: (user: Partial<CombinedUser>) => void;
  updateUser: (updates: Partial<CombinedUser>) => void;
  clearUser: () => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      user: null,
      
      // Set user (merges with existing data if available)
      setUser: (userData) =>
        set((state) => ({
          user: state.user ? { ...state.user, ...userData } : (userData as CombinedUser),
        })),
      
      // Update specific user fields
      updateUser: (updates) =>
        set((state) => ({
          user: state.user ? { ...state.user, ...updates } : null,
        })),
      
      // Clear user
      clearUser: () => set({ user: null }),
    }),
    {
      name: "user-storage", // key in localStorage
    }
  )
);