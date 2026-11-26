/** localStorage persistence for the active skin (browser-local by design). */
import { isSoftThemeId } from './themes.ts'
import type { NativePreference, StoredSkin } from './types.ts'

/** Storage key — namespaced so it never collides with another plugin. */
const STORAGE_KEY = 'dsh.soft-gradient-light-skin'

/** Native host preferences we can restore on reset/unload. */
const NATIVE_PREFERENCES = ['light', 'dark', 'system'] as const

/** Whether a value is one of the three native theme preferences. */
export function isNativePreference(value: unknown): value is NativePreference {
  return typeof value === 'string' && (NATIVE_PREFERENCES as readonly string[]).includes(value)
}

/**
 * Parse the stored record. A corrupt value is removed so the next load falls
 * back to the native theme (spec: 配置损坏自动回退原生主题).
 */
export function readStoredSkin(): StoredSkin | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (raw === null) return null
    const parsed = JSON.parse(raw) as { v?: unknown; skin?: unknown }
    if (parsed.v !== 1 || !isSoftThemeId(parsed.skin)) throw new Error('invalid record')
    return { skin: parsed.skin }
  } catch (_error) {
    // Corrupt or unavailable storage: forget it and start native.
    try {
      window.localStorage.removeItem(STORAGE_KEY)
    } catch (_ignored) {
      // Private mode: nothing to clean up.
    }
    return null
  }
}

/** Persist the active skin. Storage failures are non-fatal — the skin still works for this session. */
export function writeStoredSkin(record: StoredSkin): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ v: 1, skin: record.skin }))
  } catch (_error) {
    // Private browsing: in-memory only, next load starts native.
  }
}

/** Drop the stored skin (explicit reset). */
export function clearStoredSkin(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY)
  } catch (_error) {
    // Private browsing: nothing to clear.
  }
}
