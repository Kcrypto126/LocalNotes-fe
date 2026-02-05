// src/stores/listStore.ts
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { createUserSessionStorage } from "~/utils/helpers/userStorage";

interface Tag {
  id: number;
  business?: string;
  new_tags: string[];
  description: string;
  unverified_business?: string;
}

interface Location {
  city: string;
  region: string;
  country: string;
  latitude: number;
  longitude: number;
}

interface Category {
  name: string;
  id: string;
}

interface StepOneData {
  name: string;
  location: Location;
  category: Category;
  items: Tag[];
  notes: string;
  shareOption: string;
  allowComments: boolean;
  allowShare: boolean;
  specificUsers: string[];
}

interface ListStoreState {
  stepOneData: StepOneData;
  success: boolean;
  draftSuccess: boolean;
  setStepOneData: (data: Partial<StepOneData>) => void;
  setNotes: (notes: string) => void;
  setItems: (tags: Tag[]) => void;
  setSuccess: (success: boolean) => void;
  setDraftSuccess: (draftSuccess: boolean) => void;
  resetStepOneData: () => void;
  showPublishedModal: boolean;
  showDraftModal: boolean;
  modalListId?: string;
  showEditForm: boolean;
  editFormId?: string;
  openEditForm: (id: string) => void;
  closeEditForm: () => void;
  openPublishedModal: (id?: string) => void;
  openDraftModal: (id?: string) => void;
  closeModals: () => void;
}

const initialStepOneData: StepOneData = {
  name: "",
  category: {
    name: "",
    id: "",
  },
  location: {
    city: "",
    region: "",
    country: "",
    latitude: 0,
    longitude: 0,
  },
  notes: "",
  shareOption: "",
  allowComments: false,
  allowShare: false,
  specificUsers: [],
  items: [],
};

export const useListStore = create<ListStoreState>()(
  persist(
    (set) => ({
      // Initial state
      stepOneData: initialStepOneData,
      loading: false,
      success: false,
      draftSuccess: false,
      error: null,
      showPublishedModal: false,
      showDraftModal: false,
      modalListId: undefined,
      showEditForm: false,
      editFormId: undefined,

      // Data setters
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

      setSuccess: (success) => set({ success }),
      setDraftSuccess: (draftSuccess) => set({ draftSuccess }),
      resetStepOneData: () =>
        set({
          stepOneData: initialStepOneData,
        }),
      openPublishedModal: (id?) =>
        set({ showPublishedModal: true, modalListId: id }),
      openDraftModal: (id?) => set({ showDraftModal: true, modalListId: id }),
      closeModals: () =>
        set({
          showPublishedModal: false,
          showDraftModal: false,
          modalListId: undefined,
        }),
      openEditForm: (id: string) => set({ showEditForm: true, editFormId: id }),

      closeEditForm: () => set({ showEditForm: false, editFormId: undefined }),
    }),
    {
      name: "list-store",
      storage: createUserSessionStorage("list-store"),
      partialize: (state) => ({
        stepOneData: state.stepOneData,
      }),
    },
  ),
);
