/* eslint-disable @typescript-eslint/no-explicit-any */
// src/utils/localStorage.ts

export const LocalStorageService = {
    // Save an item
    setItem: (key: string, value: any): void => {
      try {
        const serializedValue = JSON.stringify(value);
        localStorage.setItem(key, serializedValue);
      } catch (error) {
        console.error(`Error saving ${key} to localStorage:`, error);
      }
    },
  
    // Retrieve an item
    getItem: <T = any>(key: string): T | null => {
      try {
        const value = localStorage.getItem(key);
        return value ? JSON.parse(value) : null;
      } catch (error) {
        console.error(`Error reading ${key} from localStorage:`, error);
        return null;
      }
    },
  
    // Remove an item
    removeItem: (key: string): void => {
      try {
        localStorage.removeItem(key);
      } catch (error) {
        console.error(`Error removing ${key} from localStorage:`, error);
      }
    },
  
    // Clear all items
    clear: (): void => {
      try {
        localStorage.clear();
      } catch (error) {
        console.error("Error clearing localStorage:", error);
      }
    },
  };
  