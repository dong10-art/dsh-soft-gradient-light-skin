/**
 * Sidebar footer trigger and the picker panel it opens.
 *
 * The footer projects only `{ wide }`; everything else is injected by the
 * registration: the locale seat (`t`) and the plugin face (skin store +
 * actions). The panel is `position: fixed` because the sidebar clips its
 * overflow — the same measured-anchor pattern the host's own footer popovers
 * use. It renders its own `<style>` element so unmounting removes every rule
 * with it, and reads only `--dsw-alias-*` tokens, so the entry itself follows
 * the host theme (or the active skin) in either palette.
 */

// React namespace: the classic JSX transform compiles to `React.createElement`.
import * as React from 'react'
import { useEffect, useId, useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react'
import { PANEL_CSS } from './styles.ts'
import { SOFT_THEMES } from './themes.ts'
import type { SoftKey } from './locales.ts'
import type { SkinFace } from './types.ts'

/** Props composed by the `sidebar.footer.action` slot: owner + locale seat + injected face. */
export interface SkinSwitcherProps {
  /** Sidebar fold state: wide row vs 56px rail. */
  wide: boolean
  /** Locale seat bound to this plugin's namespace. */
  t: (key: SoftKey, params?: Record<string, string | number>) => string
  /** Injected skin store: current id + subscribe. */
  getSnapshot: SkinFace['getSnapshot']
  subscribe: SkinFace['subscribe']
  /** Switch to a skin (hot, persisted). */
  select: SkinFace['select']
  /** Back to the native Harness theme (cleared from storage). */
  reset: SkinFace['reset']
}

/** Palette glyph of the trigger; inherits the row's color. */
function PaletteIcon({ size }: { size: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      aria-hidden="true"
      style={{ display: 'block', flex: 'none' }}
    >
      <path
        d="M12 3.5c-4.7 0-8.5 3.4-8.5 7.6 0 4.2 3.4 6.9 7.4 6.9 1.5 0 2.4-.9 2.4-2 0-1.4-1.2-1.7-1.2-2.9 0-1 .8-1.7 1.9-1.7h1.6c3 0 5.4-2 5.4-4.4C21 6.2 17 3.5 12 3.5Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <circle cx="7.6" cy="10.2" r="1.1" fill="currentColor" />
      <circle cx="10.4" cy="7.4" r="1.1" fill="currentColor" />
      <circle cx="14.4" cy="7.4" r="1.1" fill="currentColor" />
    </svg>
  )
}

/** The sidebar entry: trigger button + fixed picker panel. */
export function SkinSwitcher({
  wide, t, getSnapshot, subscribe, select, reset,
}: SkinSwitcherProps) {
  const [open, setOpen] = useState(false)
  const current = useSyncExternalStore(subscribe, getSnapshot, getSnapshot)
  const rootRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const titleId = useId()
  const [anchor, setAnchor] = useState<{ left: number; bottom: number }>()

  // The panel is position: fixed, so it hugs the trigger through a measured
  // offset instead of document flow (re-measured whenever the sidebar moves).
  useLayoutEffect(() => {
    if (!open) return
    const place = (): void => {
      const rect = rootRef.current?.getBoundingClientRect()
      if (rect !== undefined) {
        setAnchor({ left: rect.left, bottom: window.innerHeight - rect.top + 8 })
      }
    }
    place()
    window.addEventListener('resize', place)
    return () => { window.removeEventListener('resize', place) }
  }, [open])

  // Dismiss on outside pointer or Escape; focus returns to the trigger.
  useEffect(() => {
    if (!open) return
    const onPointerDown = (event: PointerEvent): void => {
      const target = event.target
      if (target instanceof Node && rootRef.current !== null && !rootRef.current.contains(target)) {
        setOpen(false)
      }
    }
    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key !== 'Escape') return
      setOpen(false)
      triggerRef.current?.focus()
    }
    document.addEventListener('pointerdown', onPointerDown, true)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown, true)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  const active = SOFT_THEMES.find((theme) => theme.id === current)
  const previewStyle = active === undefined
    ? { background: 'var(--dsw-alias-bg-base)' }
    : { background: active.tokens['--dsw-alias-bg-base'] }

  const onPick = (value: string): void => {
    if (value === '') reset()
    else select(value)
  }

  return (
    <div ref={rootRef} className={wide ? 'sgl-root' : 'sgl-root sgl-root--rail'}>
      <style>{PANEL_CSS}</style>
      <button
        ref={triggerRef}
        type="button"
        className={wide ? 'sgl-trigger sgl-trigger--wide' : 'sgl-trigger sgl-trigger--rail'}
        aria-label={t('entry')}
        aria-expanded={open}
        aria-haspopup="true"
        title={t('entry')}
        onClick={() => { setOpen(value => !value) }}
      >
        <PaletteIcon size={wide ? 16 : 18} />
        {wide && <span className="sgl-label">{t('entry')}</span>}
      </button>
      {open && anchor !== undefined && (
        <section
          className="sgl-panel"
          style={anchor}
          aria-labelledby={titleId}
        >
          <h2 className="sgl-title" id={titleId}>{t('panel.title')}</h2>
          <div className="sgl-preview" style={previewStyle} aria-hidden="true" />
          <div className="sgl-field">
            <label className="sgl-field-label" htmlFor={`${titleId}-select`}>{t('select.label')}</label>
            <select
              id={`${titleId}-select`}
              className="sgl-select"
              value={current ?? ''}
              onChange={(event) => { onPick(event.target.value) }}
            >
              <option value="">{t('select.native')}</option>
              {SOFT_THEMES.map((theme) => (
                <option key={theme.id} value={theme.id}>{t(theme.nameKey)}</option>
              ))}
            </select>
          </div>
          <button
            type="button"
            className="sgl-reset"
            disabled={current === null}
            onClick={() => { reset() }}
          >
            {t('reset')}
          </button>
          <p className="sgl-hint">{t('panel.hint')}</p>
        </section>
      )}
    </div>
  )
}
