import { create } from "zustand";
import { persist } from "zustand/middleware";
import { createUserSessionStorage } from "~/utils/helpers/userStorage";

export interface TraitSide {
  label: string;
  color: string;
  slug: string;
}

export interface Trait {
  id: string;
  left_side: TraitSide;
  right_side: TraitSide;
}

export interface TraitScore {
  trait: Trait;
  left_value: number;
  right_value: number;
}

export interface ColorBreakdown {
  [color: string]: number;
}

export interface PersonalityProfile {
  color_breakdown: ColorBreakdown;
  trait_scores: TraitScore[];
  tags:string;
  description:string;
}

interface PersonalityState {
  profile: PersonalityProfile | null;
  setProfile: (profile: PersonalityProfile) => void;
  updateProfile: (updates: Partial<PersonalityProfile>) => void;
}

export const usePersonalityStore = create<PersonalityState>()(
  persist(
    (set) => ({
      profile: null,
      
      setProfile: (profileData) =>
        set({
          profile: profileData,
        }),
 
      updateProfile: (updates) =>
        set((state) => ({
          profile: state.profile ? { ...state.profile, ...updates } : null,
        })),
    
    }),
    {
      name: "personality-store", 
      storage: createUserSessionStorage("personality-store"),
    }
  )
);