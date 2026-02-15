// store/userStore.ts
import { create } from "zustand";
import type { signInDAO } from "~/http/auth-api/types";
import type { profileItemDAO } from "~/http/account-api/types";
import { persist, createJSONStorage } from "zustand/middleware";
import { createUserSessionStorage, clearAllUserStores } from "~/utils/helpers/userStorage";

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
  id?: string;
  bio?: string;
  list_count?: string;
  profile_image_url:string;
};

interface UserState {
  user: CombinedUser | null;
  setUser: (user: Partial<CombinedUser>) => void;
  updateUser: (updates: Partial<CombinedUser>) => void;
  clearUser: () => void;
  email:string;
  setEmail:(email:string)=> void;
    code:string;
  setCode:(code:string)=> void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      user: null,
      email:"",
      code:"",
      
      setUser: (userData) => {
        const previousUserId = get().user?.id;
        const newUserId = (userData as CombinedUser)?.id;
        
        set((state) => ({
          user: state.user ? { ...state.user, ...userData } : (userData as CombinedUser),
        }));

        if (newUserId && newUserId !== previousUserId && previousUserId) {
          const oldUserKey = `user-store-${previousUserId}`;
          if (sessionStorage.getItem(oldUserKey)) {
            sessionStorage.removeItem(oldUserKey);
          }
        }
      },

      
      // Update specific user fields
      updateUser: (updates) =>
        set((state) => ({
          user: state.user ? { ...state.user, ...updates } : null,
        })),
      
      // Clear user
      clearUser: () => {
        clearAllUserStores(); 
        set({ user: null })

      },
      setEmail:(email)=> set({email}),
      setCode:(code)=> set({code})
    }),
    {
      name: "user-storage",
     storage: createUserSessionStorage<UserState>("user"),
    }
  )
);