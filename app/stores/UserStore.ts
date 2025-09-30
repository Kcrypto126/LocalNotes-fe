// store/userStore.ts
import { create } from "zustand";
import type { signInDAO } from "~/http/auth-api/types";
import {persist} from "zustand/middleware"

interface UserState {
  user: signInDAO | null;
  setUser: (user: signInDAO) => void;
  clearUser: ()=> void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      user: null,
      setUser: (user) => set({ user }),
      clearUser: () => set({ user: null }),
    }),
    {
      name: "user-storage", // key in localStorage
    }
  )
);
