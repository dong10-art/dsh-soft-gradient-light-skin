/**
 * Minimal structural types for the host surface this plugin consumes.
 *
 * Declared locally (like dsh-bloom-theme's `src/typing.ts`) instead of
 * importing `@deepseek-ai/*` type packages, so a rebuild only needs react /
 * typescript / esbuild and never drifts with host versions. The runtime object
 * supplied by the Loader is structurally compatible with these shapes.
 */

/** Native theme preferences the host accepts. */
export type NativePreference = 'light' | 'dark' | 'system'

/** Persisted record: the chosen skin id. The native preference is read live from `ctx.theme`. */
export interface StoredSkin {
  /** One of the nine theme ids. */
  skin: string
}

/** The slice of the theme service this plugin uses. */
export interface ThemeServiceLike {
  /** Current immutable theme snapshot. */
  getTheme(): {
    preference: string
    active: { colorScheme: 'light' | 'dark' }
    themes: readonly { id: string }[]
  }
  /**
   * Register a third-party light theme with alias-token overrides.
   * Returns its disposer; disposing the active theme resets the preference.
   */
  register(definition: { id: string; colorScheme: 'light'; tokens: Record<string, string> }): () => void
  /** Switch the host theme preference (builtin ids and registered ids). */
  setTheme(id: string): void
}

/** The slice of the locale service this plugin uses. */
export interface LocaleServiceLike {
  /** Register a namespace dictionary; returns its disposer. */
  register(namespace: string, dictionaries: Record<string, Record<string, string>>): () => void
  /** Bind a namespace to a translate function. */
  bind(namespace: string): (key: string, params?: Record<string, string | number>) => string
}

/** Registration options consumed by this plugin's slot call. */
export interface SlotRegisterOptions {
  name: string
  id: string
  order?: number
  locale?: string
  label?: string | (() => string)
  inject?: () => object
}

/** The slice of the slot registry this plugin uses. */
export interface SlotsServiceLike {
  /** Contribute into a slot for each of its declaration lifetimes. */
  inject(key: string, callback: () => () => void): void
  /** Register one cell; returns its disposer. */
  register(options: SlotRegisterOptions, component: unknown): () => void
}

/** The theme-change event payload this plugin reads. */
export interface ThemeChangeSnapshot {
  preference: string
  active: { colorScheme: 'light' | 'dark' }
}

/**
 * Injected face of the sidebar picker: a tiny external store over the active
 * skin id plus the two actions. Flat members — the slot renderer spreads the
 * face into the component's props (the host's own footer panels work the same
 * way).
 */
export interface SkinFace {
  /** Current skin id, or null while the native theme is active. */
  getSnapshot: () => string | null
  /** Store subscription for `useSyncExternalStore`. */
  subscribe: (onStoreChange: () => void) => () => void
  /** Activate a skin: hot-switch, persist to localStorage. */
  select: (id: string) => void
  /** Back to the native Harness theme: clears the stored choice. */
  reset: () => void
}

/** The client Cordis context slice this plugin consumes. */
export interface SoftCtx {
  /** Register a cleanup tied to the plugin's lifetime. */
  effect(cleanup: () => void, label?: string): void
  /** Subscribe to a host event; returns the unsubscribe function. */
  on(event: 'theme/change', handler: (snapshot: ThemeChangeSnapshot) => void): () => void
  locale: LocaleServiceLike
  slots: SlotsServiceLike
  theme: ThemeServiceLike
}
