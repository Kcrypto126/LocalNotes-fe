// src/stores/listStore.ts
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface Tag {
  id:number;
  business: string;
  tags:[];
  new_tags: string[];
  description: string;
}
interface Location {
  city:string;
  region:string;
  country:string;
  latitude:number;
  longitude:number;
}
interface Category{
  name: string;
  id:string;
}
interface StepOneData {
  name: string;
  location: Location;
  category: Category;
  items: Tag[];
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
  setItems: (tags: Tag[]) => void;
  resetStepOneData: () => void;
}

export const useListStore = create<ListStoreState>()(
  persist(
    (set) => ({
      stepOneData: {
        name: "List of good cafes in Paris",
        category: {
          name:"",
          id:""
        },
        location: {
          city:"",
          region:"",
          country:"",
          latitude:0,
          longitude:0
        },
        notes: [""],
        shareOption: "Public",
        allowComments: true,
        allowShare: true,
        specificUsers: [],
        items: [],
      },

      setStepOneData: (data) =>
        set((state) => ({
          stepOneData: { ...state.stepOneData, ...data },
        })),

      setNotes: (notes) =>
        set((state) => ({
          stepOneData: { ...state.stepOneData, notes },
        })),

      setItems: (items) =>
        set((state) => ({
          stepOneData: { ...state.stepOneData, items },
        })),

      resetStepOneData: () =>
        set({
          stepOneData: {
            name: "",
            category:{
              name:"",
              id:""
            },
            location: {
              city:"",
              region:"",
              country:"",
              latitude:0,
              longitude:0
            },
            notes: [""],
            shareOption: "",
            allowComments: true,
            allowShare: true,
            specificUsers: [],
            items: [],
          },
        }),
    }),
    { name: "list-store" }
  )
);
