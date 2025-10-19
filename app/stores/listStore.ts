// src/stores/listStore.ts
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface Cafe {
  id: number;
  name: string;
  tags: string[];
  description: string;
}

interface StepOneData {
  name: string;
  location: string;
  category: string;
  cafes: Cafe[];
  notes: string[];
  shareOption: string;
  allowComments: boolean;
  allowShare: boolean;
  specificUsers: string[];
}

interface ListStoreState {
  stepOneData: StepOneData;
  setStepOneData: (data: Partial<StepOneData>) => void;
  setNotes: (notes: string[]) => void;
  setCafes: (cafes: Cafe[]) => void;
  resetStepOneData: () => void;
}

export const useListStore = create<ListStoreState>()(
  persist(
    (set) => ({
      stepOneData: {
        name: "List of good cafes in Paris",
        category: "Coffee",
        location: "Paris",
        notes: [""],
        shareOption: "Public",
        allowComments: true,
        allowShare: true,
        specificUsers: [],
        cafes: [],
      },

      setStepOneData: (data) =>
        set((state) => ({
          stepOneData: { ...state.stepOneData, ...data },
        })),

      setNotes: (notes) =>
        set((state) => ({
          stepOneData: { ...state.stepOneData, notes },
        })),

      setCafes: (cafes) =>
        set((state) => ({
          stepOneData: { ...state.stepOneData, cafes },
        })),

      resetStepOneData: () =>
        set({
          stepOneData: {
            name: "",
            category: "",
            location: "",
            notes: [""],
            shareOption: "",
            allowComments: true,
            allowShare: true,
            specificUsers: [],
            cafes: [],
          },
        }),
    }),
    { name: "list-store" }
  )
);
