/**
 * Style coverage for the skin.
 *
 * Two sheets live here:
 *
 * 1. `FIX_CSS` — a plugin-owned global sheet injected once at activation and
 *    removed on unload. It only carries rules the token system cannot express:
 *    `--dsw-alias-bg-base` holds a gradient while a skin is active, and three
 *    native consumers need a real colour there (body background-color, the
 *    composer-seat fade's color-mix(), the stats fail-pill text colour). Every
 *    rule is scoped to `body[data-soft-skin]`, so with no skin active the sheet
 *    matches nothing and the native document is untouched.
 *
 * 2. `PANEL_CSS` — component-local styles for the sidebar entry and its panel,
 *    rendered as a <style> element inside the component so unmounting removes
 *    every rule with it. Only `--dsw-alias-*` tokens are read, so the entry
 *    follows the host theme in both palettes.
 *
 * No animations, no gradients beyond the skin background itself, no external
 * resources: everything is inline and local.
 */

/**
 * Global fixups, active only while `body[data-soft-skin]` is present.
 *
 * Specificity note: the composer-seat rule must outrank the native
 * `.root[data-phase='active'] .composerSeat` (three class-level selectors), so
 * it carries three attribute selectors of its own.
 */
export const FIX_CSS = `
body[data-soft-skin] {
  background-color: var(--sgl-solid, #ffffff);
  background-image: var(--dsw-alias-bg-base, none);
}
body[data-soft-skin] [class*="_composerSeat"][class*="composer"] {
  background: linear-gradient(180deg, rgba(0, 0, 0, 0) 0px, var(--sgl-solid, #ffffff) 36px);
}
body[data-soft-skin] [class*="failPill"] {
  color: var(--sgl-solid, #ffffff);
}
`

/** Component-local sheet for the sidebar trigger and the picker panel. */
export const PANEL_CSS = `
.sgl-root { position: relative; display: block; width: 100%; }
.sgl-root--rail { width: 36px; }
.sgl-trigger {
  display: flex; align-items: center; justify-content: center; gap: 6px;
  width: 100%; height: 32px; padding: 0 8px; box-sizing: border-box;
  border: 0; border-radius: 8px; background: transparent;
  color: var(--dsw-alias-label-secondary);
  font: inherit; font-size: 13px; line-height: 20px; cursor: pointer;
}
.sgl-trigger:hover { background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-primary); }
.sgl-trigger:focus-visible {
  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: 2px;
}
.sgl-trigger--wide { justify-content: flex-start; }
.sgl-trigger--rail { width: 36px; padding: 0; margin: 0 auto; }
.sgl-label { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.sgl-panel {
  position: fixed; z-index: 30;
  width: 264px; max-width: calc(100vw - 24px);
  max-height: calc(100vh - 140px); overflow: auto;
  display: flex; flex-direction: column; gap: 8px;
  padding: 12px; box-sizing: border-box;
  background: var(--dsw-alias-bg-layer-1);
  border: 0.5px solid var(--dsw-alias-border-l2);
  border-radius: var(--dsw-radius-md, 12px);
  box-shadow: var(--dsw-elevation-prominent, 0 4px 16px rgba(0, 0, 0, 0.08));
  color: var(--dsw-alias-label-primary);
  font-size: 13px; line-height: 20px;
}
.sgl-title { margin: 0; font-size: 13px; font-weight: 600; color: var(--dsw-alias-label-primary); }
.sgl-preview {
  height: 24px; border-radius: var(--dsw-radius-sm, 8px);
  border: 0.5px solid var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-base);
}
.sgl-field { display: flex; flex-direction: column; gap: 4px; }
.sgl-field-label { font-size: 12px; color: var(--dsw-alias-label-secondary); }
.sgl-select {
  width: 100%; height: 32px; padding: 0 8px; box-sizing: border-box;
  border: 0.5px solid var(--dsw-alias-border-l2);
  border-radius: var(--dsw-radius-sm, 8px);
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-primary);
  font: inherit; font-size: 13px; cursor: pointer;
}
.sgl-select:focus-visible {
  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: 1px;
}
.sgl-reset {
  height: 30px; padding: 0 12px; box-sizing: border-box;
  border: 0.5px solid var(--dsw-alias-border-l1);
  border-radius: 15px; background: transparent;
  color: var(--dsw-alias-label-secondary);
  font: inherit; font-size: 13px; cursor: pointer;
}
.sgl-reset:hover:not(:disabled) { background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-primary); }
.sgl-reset:focus-visible {
  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: 2px;
}
.sgl-reset:disabled { opacity: 0.45; cursor: default; }
.sgl-hint { margin: 0; font-size: 11px; line-height: 16px; color: var(--dsw-alias-label-tertiary); }
`

/**
 * Inject the global fixup sheet once; returns its disposer.
 * Owned by a ctx.effect so unload removes the element — no residual CSS.
 */
export function installFixStyles(): () => void {
  const style = document.createElement('style')
  style.dataset.sglFixups = ''
  style.textContent = FIX_CSS
  document.head.append(style)
  return () => {
    style.remove()
  }
}
