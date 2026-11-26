/**
 * Client half of the soft gradient light skin.
 *
 * Lifecycle:
 *
 * 1. register the locale dictionaries and the fixup stylesheet;
 * 2. register the nine light themes with the host theme service — the
 *    registered definitions carry `colorScheme: 'light'`, so a native dark
 *    preference switches to the full light base palette instead of leaving
 *    dark leftovers under the gradient;
 * 3. restore the stored skin (the storage reader already dropped a corrupt
 *    record, so a damaged value starts native — spec: 配置损坏自动回退原生);
 * 4. guard the preference: the host re-adopts the durable native preference
 *    on settings resyncs, which silently drops a third-party id — re-assert
 *    the skin on that drift, but yield when another registered theme took over;
 * 5. contribute the sidebar footer entry (the picker lives entirely here);
 * 6. on unload restore the native preference, unregister the themes, remove
 *    the fixup sheet and the body marker — no global pollution, no residue.
 *
 * The host preference is only ever changed in memory: third-party ids are not
 * written to settings, so a page reload starts from the durable native value
 * and step 3 re-applies the stored skin.
 */

import { SkinSwitcher } from './SkinSwitcher.tsx'
import { en, zh } from './locales.ts'
import { clearStoredSkin, isNativePreference, readStoredSkin, writeStoredSkin } from './storage.ts'
import { installFixStyles } from './styles.ts'
import { SOFT_THEMES, isSoftThemeId } from './themes.ts'
import type { SkinFace, SoftCtx } from './types.ts'

/** Client locale namespace owned by this plugin. */
const NS = 'settings.softGradient'

/** Slot cell id within `sidebar.footer.action`. */
const SLOT_ID = 'soft-gradient-skin'

export const inject = ['slots', 'locale', 'theme']

export function apply(ctx: SoftCtx): void {
  ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'soft-gradient: dictionaries')
  ctx.effect(installFixStyles, 'soft-gradient: fix styles')

  const registrations = SOFT_THEMES.map((theme) =>
    ctx.theme.register({ id: theme.id, colorScheme: 'light', tokens: theme.tokens }))

  // The native preference as the page loaded it: reset and unload restore
  // exactly this. A stale skin id left by an instance that never cleaned up
  // must not become the reset target, so it falls back to the default.
  const captured = ctx.theme.getTheme().preference
  const nativePreference = isSoftThemeId(captured) ? 'system' : captured

  let activeId: string | null = null
  const listeners = new Set<() => void>()
  const notify = (): void => { for (const listener of listeners) listener() }

  /** Hand the store back to native without touching the preference — used when another registered theme takes over. */
  const yieldSkin = (): void => {
    if (activeId === null) return
    activeId = null
    delete document.body.dataset.softSkin
    clearStoredSkin()
    notify()
  }

  /**
   * Activate a skin: marker first (the presenter reads computed body styles
   * on the change event this triggers, and the fixup rules key off the
   * marker), then the hot switch, then persistence.
   */
  const activate = (id: string, persist: boolean): void => {
    if (!isSoftThemeId(id)) return
    document.body.dataset.softSkin = id
    try {
      ctx.theme.setTheme(id)
    } catch (_error) {
      // Not registered (only possible if the registrations were torn down):
      // never leave a half-applied marker behind.
      delete document.body.dataset.softSkin
      if (activeId === id) yieldSkin()
      return
    }
    activeId = id
    if (persist) writeStoredSkin({ skin: id })
    notify()
  }

  const reset = (): void => {
    if (activeId === null) return
    activeId = null
    clearStoredSkin()
    delete document.body.dataset.softSkin
    try {
      ctx.theme.setTheme(nativePreference)
    } catch (_error) {
      // The captured preference's theme may be gone; the registration
      // disposers below fall back to the built-in default anyway.
    }
    notify()
  }

  // The picker's face: one stable object so the store subscription identity
  // never churns across renders.
  const face: SkinFace = {
    getSnapshot: () => activeId,
    subscribe: (onStoreChange) => {
      listeners.add(onStoreChange)
      return () => { listeners.delete(onStoreChange) }
    },
    select: (id) => { activate(id, true) },
    reset,
  }

  // Restore the stored skin; the reader already dropped a corrupt record.
  const stored = readStoredSkin()
  if (stored !== null) activate(stored.skin, false)

  ctx.effect(() => ctx.on('theme/change', (snapshot) => {
    if (activeId === null || snapshot.preference === activeId) return
    if (isNativePreference(snapshot.preference)) {
      // Settings adoption drifted the preference back to native: re-assert.
      activate(activeId, false)
    } else {
      // Another registered theme owns the preference now: yield cleanly.
      yieldSkin()
    }
  }), 'soft-gradient: preference drift guard')

  ctx.slots.inject('sidebar.footer.action', () => ctx.slots.register({
    name: 'sidebar.footer.action',
    id: SLOT_ID,
    order: 10,
    locale: NS,
    inject: () => face,
  }, SkinSwitcher))

  ctx.effect(() => () => {
    const wasActive = activeId !== null
    activeId = null
    delete document.body.dataset.softSkin
    if (wasActive) {
      try {
        ctx.theme.setTheme(nativePreference)
      } catch (_error) {
        // Disposers below reset an active third-party preference anyway.
      }
    }
    for (const dispose of registrations) dispose()
  }, 'soft-gradient: theme registrations')
}
