// /lib/useLocalStorage.ts

import { useState, useEffect } from 'react';
import { Page } from './types'; // Assuming 'Page' type is imported here

/**
 * A custom hook to synchronize state with localStorage.
 * @param key The key to use for localStorage.
 * @param initialValue The initial value if nothing is in localStorage.
 */
export function useLocalStorage<T>(key: string, initialValue: T): [T, (value: T | ((val: T) => T)) => void] {
  
  const [storedValue, setStoredValue] = useState<T>(() => {
    if (typeof window === 'undefined') {
      return initialValue;
    }
    try {
      const item = window.localStorage.getItem(key);
      let parsedItem: T = item ? JSON.parse(item) : initialValue;

      // === FIX: Schema Migration ===
      // Ensure the loaded data conforms to the expected structure
      if (Array.isArray(parsedItem)) {
        parsedItem = parsedItem.map((page: any) => {
            return { 
                ...page, 
                // Ensure these properties exist, defaulting to []
                images: page.images || [], 
                blocks: page.blocks || (page.content ? [{ id: '0', type: 'text', text: page.content }] : []), // Basic migration from old 'content' string
            } as Page;
        }) as T;
      }
      // ===========================
      
      return parsedItem;

    } catch (error) {
      console.error('Error reading localStorage:', error);
      return initialValue;
    }
  });

  // useEffect to update local storage when the state changes
  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(key, JSON.stringify(storedValue));
      } catch (error) {
        // Log error when quota is exceeded
        console.error('Error writing to localStorage:', error);
      }
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
}