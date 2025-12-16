import {type  PersistStorage } from 'zustand/middleware';

/**
 * Creates a user-specific session storage for Zustand persist middleware
 * @param storeName - The base name of the store (e.g., 'smartPick', 'cart', 'favorites')
 */
export const createUserSessionStorage = <T>(storeName: string): PersistStorage<T> => {
  return {
    getItem: (key: string): StorageValue<T> | Promise<StorageValue<T> | null> | null => {
      try {
      
        const keys = Object.keys(sessionStorage);

        const userKeys = keys.filter(key => {
          const pattern = new RegExp(`^${storeName}-(.+)$`);
          return pattern.test(key);
        });
        
        if (userKeys.length > 0) {
          const item = sessionStorage.getItem(userKeys[0]);
          if (item) {
            try {
              return JSON.parse(item);
            } catch (e) {
              console.error(`Error parsing ${storeName} storage:`, e);
              return null;
            }
          }
        }
        
        return null;
      } catch (error) {
        console.error(`Error getting ${storeName} storage:`, error);
        return null;
      }
    },
    
    setItem: (key: string, value: StorageValue<T>): void | Promise<void> => {
      try {
        const state = value.state as any;
        const userId = state?.user?.id;

        const storageKey = userId 
          ? `${storeName}-${userId}`
          : `${storeName}-anonymous`;
        
        // Save to sessionStorage
        sessionStorage.setItem(storageKey, JSON.stringify(value));
        
        // Clean up old anonymous data if we now have a user ID
        if (userId) {
          const anonymousKey = `${storeName}-anonymous`;
          if (sessionStorage.getItem(anonymousKey)) {
            sessionStorage.removeItem(anonymousKey);
          }
        }
      } catch (error) {
        console.error(`Error setting ${storeName} storage:`, error);
      }
    },
    
    removeItem: (key: string): void | Promise<void> => {
      try {
        // Remove all variations of this store
        const keys = Object.keys(sessionStorage);
        keys.forEach(storageKey => {
          if (storageKey.startsWith(`${storeName}-`)) {
            sessionStorage.removeItem(storageKey);
          }
        });
      } catch (error) {
        console.error(`Error removing ${storeName} storage:`, error);
      }
    },
  };
};

/**
 * StorageValue type definition to match Zustand's persist middleware
 */
interface StorageValue<T> {
  state: T;
  version?: number;
}

/**
 * Clears all user-specific data from sessionStorage
 */
export const clearAllUserStores = (): void => {
  try {
    const keys = Object.keys(sessionStorage);
    
    // Find current user ID
    let currentUserId: string | null = null;
    const userStoreKey = keys.find(key => key.startsWith('user-') && !key.endsWith('-anonymous'));
    
    if (userStoreKey) {
      const match = userStoreKey.match(/^user-(.+)$/);
      if (match && match[1] && match[1] !== 'anonymous') {
        currentUserId = match[1];
      }
    }
    
    // Remove all storage for the current user
    if (currentUserId) {
      keys.forEach(key => {
        if (key.includes(`-${currentUserId}`)) {
          sessionStorage.removeItem(key);
        }
      });
    }
    
    // Also clear anonymous data
    keys.forEach(key => {
      if (key.endsWith('-anonymous')) {
        sessionStorage.removeItem(key);
      }
    });
  } catch (error) {
    console.error('Error clearing user stores:', error);
  }
};