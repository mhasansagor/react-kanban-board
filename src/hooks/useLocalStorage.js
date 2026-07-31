// ============================================================
// useLocalStorage — generic reactive localStorage hook
// ============================================================

import { useEffect, useState } from 'react'
import { loadFromStorage, saveToStorage } from '../utils/storage'

/**
 * React state synced with localStorage.
 * @param {string} key - localStorage key
 * @param {any} initialValue - default value if key is empty
 */
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => loadFromStorage(key, initialValue))

  useEffect(() => {
    saveToStorage(key, value)
  }, [key, value])

  return [value, setValue]
}
