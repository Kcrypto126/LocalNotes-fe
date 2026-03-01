import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { createUserSessionStorage } from "~/utils/helpers/userStorage";

export interface Location {
  city: string;
  region: string;
  country: string;
  latitude: number;
  longitude: number;
}

export interface Business {
  id: string;
  name: string;
  location: Location | null;
  status: 'Unclaimed' | 'Claimed' | 'Verified' | string; // You can add more statuses
  business_type: string;
  contact_email: string;
  phone_number: string;
  logo: string;
}

export interface ConversationResult {
  business: Business | null;
  unverified_business: { name: string } | null;
  description: string;
  id: string;
  ranking: number;
}

export interface LinkedUser {
name: string; 
id: string; 
profile_image_url: string | null
}

export type SenderType = 'SMART_PICK' | 'USER' | 'SYSTEM';
export type MessageType = 'OCCASION' | 'RESPONSE' | 'QUERY' | 'CONFIRMATION' | string;
export type OrientationType = 'PERSONALITY' | 'LOCATION' | 'PRICE' | 'CUISINE' | string;

export interface ConversationMessage {
  message: string;
  created_at: string; // ISO date string
  id: string;
  sender: SenderType;
  message_type: MessageType;
}

export interface DetailedConversation {
  id: string;
  messages: ConversationMessage[];
  linked_users?: LinkedUser[];
  result_label: string;
  results: ConversationResult[];
  is_free_text: boolean;
}

export interface PreviousConversation {
  id: string;
  label: string;
  created_at: string; 
}

export interface ConversationRequest {
  occasion: string;
  time_of_day: string;
  orientation: OrientationType;
  personality: string | null;
  vibe: string | null;
  linked_users: string[]; 
  is_free_text: boolean;
}

interface ConversationStoreState {

  previousConversations: PreviousConversation[];
  currentConversation: DetailedConversation | null;
  detailedConversation: DetailedConversation | null;
  chatMode: "options" | "conversation";
  loading: boolean;
  error: string | null;
  success: boolean;
  
  setPreviousConversations: (conversations: PreviousConversation[]) => void;

    setCurrentConversation: (conversation: DetailedConversation | null) => void;
  setDetailedConversation: (conversation: DetailedConversation | null) => void;
   setChatMode: (mode: "options" | "conversation") => void;
    
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setSuccess: (success: boolean) => void;
  
}


export const useSmartPickStore = create<ConversationStoreState>()(
  persist(
    (set, get) => ({
      previousConversations: [],
      currentConversation: null,
      detailedConversation: null,
      chatMode:"options",

      loading: false,
      error: null,
      success: false,
      setPreviousConversations: (conversations) =>
        set({ previousConversations: conversations }),

      setCurrentConversation: (conversation) =>
        set({ currentConversation: conversation }),
      setDetailedConversation: (conversation) =>
        set({ detailedConversation: conversation }),

      setLoading: (loading) => set({ loading }),
      setError: (error) => set({ error }),
      setSuccess: (success) => set({ success }),
      setChatMode:(mode)=>set({chatMode: mode}),

      resetCurrentConversation: () =>
        set({ currentConversation: null }),


      resetStore: () =>
        set({
          previousConversations: [],
          currentConversation: null,
          loading: false,
          error: null,
          success: false
        })
    }),
    {
      name: "smartPick-store",
      storage: createUserSessionStorage("smartPick-store"),
      partialize: (state) => ({
        previousConversations: state.previousConversations,
        detailedConversation: state.detailedConversation,
        currentConversation: state.currentConversation
      }),
    }
  )
);