/**
 * dsh-soft-gradient-light-skin v0.1.2 — client half, built from src/ by scripts/build.mjs.
 * Do not edit by hand; edit src/client/ and rebuild.
 * React comes from the browser module table (factory `require`).
 */
window.__ModuleLoader__.load({
  id: "dsh-soft-gradient-light-skin",
  factory(require) {
    var module = { exports: {} };
    var exports = module.exports;
"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/client/index.ts
var index_exports = {};
__export(index_exports, {
  apply: () => apply,
  inject: () => inject
});
module.exports = __toCommonJS(index_exports);

// src/client/SkinSwitcher.tsx
var React = __toESM(require("react"), 1);
var import_react = require("react");

// src/client/styles.ts
var FIX_CSS = `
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
`;
var PANEL_CSS = `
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
`;
function installFixStyles() {
  const style = document.createElement("style");
  style.dataset.sglFixups = "";
  style.textContent = FIX_CSS;
  document.head.append(style);
  return () => {
    style.remove();
  };
}

// src/client/themes.ts
var SOFT_THEMES = [
  {
    id: "apricot",
    nameKey: "theme.apricot",
    tokens: {
      "--dsw-alias-bg-base": "linear-gradient(180deg, #fffbf5 0%, #fff3e6 100%)",
      "--sgl-solid": "#fff3e6",
      "--dsw-alias-bg-layer-1": "#fffdfa",
      "--dsw-alias-bg-layer-2": "#fffdfa",
      "--dsw-alias-bg-layer-3": "#fffdfa",
      "--dsw-alias-bg-overlay": "#f2e7db",
      "--dsw-alias-card-fill": "#fffefc",
      "--dsw-alias-card-fill-hover": "#fff8f1",
      "--dsw-alias-label-primary": "#4a3927",
      "--dsw-alias-label-secondary": "#5d4832",
      "--dsw-alias-label-tertiary": "#69553f",
      "--dsw-alias-border-l1": "rgba(74, 57, 39, 0.1)",
      "--dsw-alias-border-l2": "rgba(74, 57, 39, 0.16)",
      "--dsw-alias-border-l3": "rgba(74, 57, 39, 0.22)",
      "--dsw-alias-interactive-bg-hover": "rgba(74, 57, 39, 0.06)",
      "--dsw-specific-sidebar-fill": "#f5e9dd",
      "--dsw-specific-input-major": "#fff5ea",
      "--dsw-specific-login-input": "#fff5ea",
      "--dsw-specific-menu": "#fff5ea",
      "--dsw-specific-selector": "#f2e7db",
      "--dsw-specific-tip": "#f2e7db",
      "--dsw-specific-bubble": "#f8ebdd",
      "--dsw-specific-bubble-highlight": "#efe1d1",
      "--dsw-specific-sidebar-nav-item-hover": "#ede1d3",
      "--dsw-specific-sidebar-nav-item-active": "#e5d7c8",
      "--dsw-specific-sidebar-nav-item-active-accent": "#dccdbc"
    }
  },
  {
    id: "mistblue",
    nameKey: "theme.mistblue",
    tokens: {
      "--dsw-alias-bg-base": "linear-gradient(180deg, #f5faff 0%, #e8f2ff 100%)",
      "--sgl-solid": "#e8f2ff",
      "--dsw-alias-bg-layer-1": "#fafdff",
      "--dsw-alias-bg-layer-2": "#fafdff",
      "--dsw-alias-bg-layer-3": "#fafdff",
      "--dsw-alias-bg-overlay": "#dce6f2",
      "--dsw-alias-card-fill": "#fcfeff",
      "--dsw-alias-card-fill-hover": "#f2f8ff",
      "--dsw-alias-label-primary": "#2a3a4e",
      "--dsw-alias-label-secondary": "#364a63",
      "--dsw-alias-label-tertiary": "#435670",
      "--dsw-alias-border-l1": "rgba(42, 58, 78, 0.1)",
      "--dsw-alias-border-l2": "rgba(42, 58, 78, 0.16)",
      "--dsw-alias-border-l3": "rgba(42, 58, 78, 0.22)",
      "--dsw-alias-interactive-bg-hover": "rgba(42, 58, 78, 0.06)",
      "--dsw-specific-sidebar-fill": "#dfe8f5",
      "--dsw-specific-input-major": "#ebf4ff",
      "--dsw-specific-login-input": "#ebf4ff",
      "--dsw-specific-menu": "#ebf4ff",
      "--dsw-specific-selector": "#dce6f2",
      "--dsw-specific-tip": "#dce6f2",
      "--dsw-specific-bubble": "#dfeaf8",
      "--dsw-specific-bubble-highlight": "#d3dfef",
      "--dsw-specific-sidebar-nav-item-hover": "#d5dfed",
      "--dsw-specific-sidebar-nav-item-active": "#c9d5e5",
      "--dsw-specific-sidebar-nav-item-active-accent": "#becbdc"
    }
  },
  {
    id: "mint",
    nameKey: "theme.mint",
    tokens: {
      "--dsw-alias-bg-base": "linear-gradient(180deg, #f5fff9 0%, #e6f7ee 100%)",
      "--sgl-solid": "#e6f7ee",
      "--dsw-alias-bg-layer-1": "#fafffc",
      "--dsw-alias-bg-layer-2": "#fafffc",
      "--dsw-alias-bg-layer-3": "#fafffc",
      "--dsw-alias-bg-overlay": "#dbebe2",
      "--dsw-alias-card-fill": "#fcfffd",
      "--dsw-alias-card-fill-hover": "#f1fbf6",
      "--dsw-alias-label-primary": "#294235",
      "--dsw-alias-label-secondary": "#335241",
      "--dsw-alias-label-tertiary": "#3b604d",
      "--dsw-alias-border-l1": "rgba(41, 66, 53, 0.1)",
      "--dsw-alias-border-l2": "rgba(41, 66, 53, 0.16)",
      "--dsw-alias-border-l3": "rgba(41, 66, 53, 0.22)",
      "--dsw-alias-interactive-bg-hover": "rgba(41, 66, 53, 0.06)",
      "--dsw-specific-sidebar-fill": "#ddede4",
      "--dsw-specific-input-major": "#eaf8f1",
      "--dsw-specific-login-input": "#eaf8f1",
      "--dsw-specific-menu": "#eaf8f1",
      "--dsw-specific-selector": "#dbebe2",
      "--dsw-specific-tip": "#dbebe2",
      "--dsw-specific-bubble": "#ddf1e6",
      "--dsw-specific-bubble-highlight": "#d1e8dc",
      "--dsw-specific-sidebar-nav-item-hover": "#d3e6dc",
      "--dsw-specific-sidebar-nav-item-active": "#c8ded2",
      "--dsw-specific-sidebar-nav-item-active-accent": "#bcd6c8"
    }
  },
  {
    id: "peach",
    nameKey: "theme.peach",
    tokens: {
      "--dsw-alias-bg-base": "linear-gradient(180deg, #fff5f7 0%, #ffe8ed 100%)",
      "--sgl-solid": "#ffe8ed",
      "--dsw-alias-bg-layer-1": "#fffafb",
      "--dsw-alias-bg-layer-2": "#fffafb",
      "--dsw-alias-bg-layer-3": "#fffafb",
      "--dsw-alias-bg-overlay": "#f2dce1",
      "--dsw-alias-card-fill": "#fffcfd",
      "--dsw-alias-card-fill-hover": "#fff2f5",
      "--dsw-alias-label-primary": "#502b33",
      "--dsw-alias-label-secondary": "#673742",
      "--dsw-alias-label-tertiary": "#73454f",
      "--dsw-alias-border-l1": "rgba(80, 43, 51, 0.1)",
      "--dsw-alias-border-l2": "rgba(80, 43, 51, 0.16)",
      "--dsw-alias-border-l3": "rgba(80, 43, 51, 0.22)",
      "--dsw-alias-interactive-bg-hover": "rgba(80, 43, 51, 0.06)",
      "--dsw-specific-sidebar-fill": "#f5dfe4",
      "--dsw-specific-input-major": "#ffebf0",
      "--dsw-specific-login-input": "#ffebf0",
      "--dsw-specific-menu": "#ffebf0",
      "--dsw-specific-selector": "#f2dce1",
      "--dsw-specific-tip": "#f2dce1",
      "--dsw-specific-bubble": "#f8dfe5",
      "--dsw-specific-bubble-highlight": "#efd3d9",
      "--dsw-specific-sidebar-nav-item-hover": "#edd5da",
      "--dsw-specific-sidebar-nav-item-active": "#e5c9cf",
      "--dsw-specific-sidebar-nav-item-active-accent": "#dcbec4"
    }
  },
  {
    id: "taro",
    nameKey: "theme.taro",
    tokens: {
      "--dsw-alias-bg-base": "linear-gradient(180deg, #f9f5ff 0%, #f0e8ff 100%)",
      "--sgl-solid": "#f0e8ff",
      "--dsw-alias-bg-layer-1": "#fcfaff",
      "--dsw-alias-bg-layer-2": "#fcfaff",
      "--dsw-alias-bg-layer-3": "#fcfaff",
      "--dsw-alias-bg-overlay": "#e4dcf2",
      "--dsw-alias-card-fill": "#fdfcff",
      "--dsw-alias-card-fill-hover": "#f7f2ff",
      "--dsw-alias-label-primary": "#3a2d53",
      "--dsw-alias-label-secondary": "#4b3a6c",
      "--dsw-alias-label-tertiary": "#584878",
      "--dsw-alias-border-l1": "rgba(58, 45, 83, 0.1)",
      "--dsw-alias-border-l2": "rgba(58, 45, 83, 0.16)",
      "--dsw-alias-border-l3": "rgba(58, 45, 83, 0.22)",
      "--dsw-alias-interactive-bg-hover": "rgba(58, 45, 83, 0.06)",
      "--dsw-specific-sidebar-fill": "#e6dff5",
      "--dsw-specific-input-major": "#f2ebff",
      "--dsw-specific-login-input": "#f2ebff",
      "--dsw-specific-menu": "#f2ebff",
      "--dsw-specific-selector": "#e4dcf2",
      "--dsw-specific-tip": "#e4dcf2",
      "--dsw-specific-bubble": "#e8dff8",
      "--dsw-specific-bubble-highlight": "#ddd3ef",
      "--dsw-specific-sidebar-nav-item-hover": "#ddd5ed",
      "--dsw-specific-sidebar-nav-item-active": "#d3c9e5",
      "--dsw-specific-sidebar-nav-item-active-accent": "#c8bedc"
    }
  },
  {
    id: "seasalt",
    nameKey: "theme.seasalt",
    tokens: {
      "--dsw-alias-bg-base": "linear-gradient(180deg, #f7f9fb 0%, #edf1f5 100%)",
      "--sgl-solid": "#edf1f5",
      "--dsw-alias-bg-layer-1": "#fbfcfd",
      "--dsw-alias-bg-layer-2": "#fbfcfd",
      "--dsw-alias-bg-layer-3": "#fbfcfd",
      "--dsw-alias-bg-overlay": "#e1e5e9",
      "--dsw-alias-card-fill": "#fdfdfe",
      "--dsw-alias-card-fill-hover": "#f5f7fa",
      "--dsw-alias-label-primary": "#303942",
      "--dsw-alias-label-secondary": "#3e4a56",
      "--dsw-alias-label-tertiary": "#495764",
      "--dsw-alias-border-l1": "rgba(48, 57, 66, 0.1)",
      "--dsw-alias-border-l2": "rgba(48, 57, 66, 0.16)",
      "--dsw-alias-border-l3": "rgba(48, 57, 66, 0.22)",
      "--dsw-alias-interactive-bg-hover": "rgba(48, 57, 66, 0.06)",
      "--dsw-specific-sidebar-fill": "#e4e7eb",
      "--dsw-specific-input-major": "#f0f3f7",
      "--dsw-specific-login-input": "#f0f3f7",
      "--dsw-specific-menu": "#f0f3f7",
      "--dsw-specific-selector": "#e1e5e9",
      "--dsw-specific-tip": "#e1e5e9",
      "--dsw-specific-bubble": "#e4e9ee",
      "--dsw-specific-bubble-highlight": "#d8dfe5",
      "--dsw-specific-sidebar-nav-item-hover": "#dadfe4",
      "--dsw-specific-sidebar-nav-item-active": "#ced5dc",
      "--dsw-specific-sidebar-nav-item-active-accent": "#c3cbd3"
    }
  },
  {
    id: "gooseyellow",
    nameKey: "theme.gooseyellow",
    tokens: {
      "--dsw-alias-bg-base": "linear-gradient(180deg, #fffdf2 0%, #fff6d9 100%)",
      "--sgl-solid": "#fff6d9",
      "--dsw-alias-bg-layer-1": "#fffef9",
      "--dsw-alias-bg-layer-2": "#fffef9",
      "--dsw-alias-bg-layer-3": "#fffef9",
      "--dsw-alias-bg-overlay": "#f2eace",
      "--dsw-alias-card-fill": "#fffefb",
      "--dsw-alias-card-fill-hover": "#fffaea",
      "--dsw-alias-label-primary": "#473e22",
      "--dsw-alias-label-secondary": "#564d2e",
      "--dsw-alias-label-tertiary": "#63593b",
      "--dsw-alias-border-l1": "rgba(71, 62, 34, 0.1)",
      "--dsw-alias-border-l2": "rgba(71, 62, 34, 0.16)",
      "--dsw-alias-border-l3": "rgba(71, 62, 34, 0.22)",
      "--dsw-alias-interactive-bg-hover": "rgba(71, 62, 34, 0.06)",
      "--dsw-specific-sidebar-fill": "#f5ecd0",
      "--dsw-specific-input-major": "#fff7df",
      "--dsw-specific-login-input": "#fff7df",
      "--dsw-specific-menu": "#fff7df",
      "--dsw-specific-selector": "#f2eace",
      "--dsw-specific-tip": "#f2eace",
      "--dsw-specific-bubble": "#f8efd1",
      "--dsw-specific-bubble-highlight": "#efe5c6",
      "--dsw-specific-sidebar-nav-item-hover": "#ede4c7",
      "--dsw-specific-sidebar-nav-item-active": "#e5dbbd",
      "--dsw-specific-sidebar-nav-item-active-accent": "#dcd2b2"
    }
  },
  {
    id: "celadon",
    nameKey: "theme.celadon",
    tokens: {
      "--dsw-alias-bg-base": "linear-gradient(180deg, #f4fafa 0%, #e4f2f2 100%)",
      "--sgl-solid": "#e4f2f2",
      "--dsw-alias-bg-layer-1": "#fafdfd",
      "--dsw-alias-bg-layer-2": "#fafdfd",
      "--dsw-alias-bg-layer-3": "#fafdfd",
      "--dsw-alias-bg-overlay": "#d9e6e6",
      "--dsw-alias-card-fill": "#fcfefe",
      "--dsw-alias-card-fill-hover": "#f0f8f8",
      "--dsw-alias-label-primary": "#2a3f3f",
      "--dsw-alias-label-secondary": "#344e4e",
      "--dsw-alias-label-tertiary": "#3d5c5c",
      "--dsw-alias-border-l1": "rgba(42, 63, 63, 0.1)",
      "--dsw-alias-border-l2": "rgba(42, 63, 63, 0.16)",
      "--dsw-alias-border-l3": "rgba(42, 63, 63, 0.22)",
      "--dsw-alias-interactive-bg-hover": "rgba(42, 63, 63, 0.06)",
      "--dsw-specific-sidebar-fill": "#dbe8e8",
      "--dsw-specific-input-major": "#e8f4f4",
      "--dsw-specific-login-input": "#e8f4f4",
      "--dsw-specific-menu": "#e8f4f4",
      "--dsw-specific-selector": "#d9e6e6",
      "--dsw-specific-tip": "#d9e6e6",
      "--dsw-specific-bubble": "#dcecec",
      "--dsw-specific-bubble-highlight": "#d0e3e3",
      "--dsw-specific-sidebar-nav-item-hover": "#d1e2e2",
      "--dsw-specific-sidebar-nav-item-active": "#c6dada",
      "--dsw-specific-sidebar-nav-item-active-accent": "#bbd2d2"
    }
  },
  {
    id: "beanpaste",
    nameKey: "theme.beanpaste",
    tokens: {
      "--dsw-alias-bg-base": "linear-gradient(180deg, #fbf5f5 0%, #f7e8e8 100%)",
      "--sgl-solid": "#f7e8e8",
      "--dsw-alias-bg-layer-1": "#fdfafa",
      "--dsw-alias-bg-layer-2": "#fdfafa",
      "--dsw-alias-bg-layer-3": "#fdfafa",
      "--dsw-alias-bg-overlay": "#ebdcdc",
      "--dsw-alias-card-fill": "#fefcfc",
      "--dsw-alias-card-fill-hover": "#fbf2f2",
      "--dsw-alias-label-primary": "#482d2d",
      "--dsw-alias-label-secondary": "#5e3b3b",
      "--dsw-alias-label-tertiary": "#6f4646",
      "--dsw-alias-border-l1": "rgba(72, 45, 45, 0.1)",
      "--dsw-alias-border-l2": "rgba(72, 45, 45, 0.16)",
      "--dsw-alias-border-l3": "rgba(72, 45, 45, 0.22)",
      "--dsw-alias-interactive-bg-hover": "rgba(72, 45, 45, 0.06)",
      "--dsw-specific-sidebar-fill": "#eddfdf",
      "--dsw-specific-input-major": "#f8ebeb",
      "--dsw-specific-login-input": "#f8ebeb",
      "--dsw-specific-menu": "#f8ebeb",
      "--dsw-specific-selector": "#ebdcdc",
      "--dsw-specific-tip": "#ebdcdc",
      "--dsw-specific-bubble": "#f1dfdf",
      "--dsw-specific-bubble-highlight": "#e8d3d3",
      "--dsw-specific-sidebar-nav-item-hover": "#e6d5d5",
      "--dsw-specific-sidebar-nav-item-active": "#dec9c9",
      "--dsw-specific-sidebar-nav-item-active-accent": "#d6bebe"
    }
  }
];
function isSoftThemeId(value) {
  return typeof value === "string" && SOFT_THEMES.some((theme) => theme.id === value);
}

// src/client/SkinSwitcher.tsx
function PaletteIcon({ size }) {
  return /* @__PURE__ */ React.createElement(
    "svg",
    {
      viewBox: "0 0 24 24",
      width: size,
      height: size,
      fill: "none",
      "aria-hidden": "true",
      style: { display: "block", flex: "none" }
    },
    /* @__PURE__ */ React.createElement(
      "path",
      {
        d: "M12 3.5c-4.7 0-8.5 3.4-8.5 7.6 0 4.2 3.4 6.9 7.4 6.9 1.5 0 2.4-.9 2.4-2 0-1.4-1.2-1.7-1.2-2.9 0-1 .8-1.7 1.9-1.7h1.6c3 0 5.4-2 5.4-4.4C21 6.2 17 3.5 12 3.5Z",
        stroke: "currentColor",
        strokeWidth: "1.4",
        strokeLinejoin: "round"
      }
    ),
    /* @__PURE__ */ React.createElement("circle", { cx: "7.6", cy: "10.2", r: "1.1", fill: "currentColor" }),
    /* @__PURE__ */ React.createElement("circle", { cx: "10.4", cy: "7.4", r: "1.1", fill: "currentColor" }),
    /* @__PURE__ */ React.createElement("circle", { cx: "14.4", cy: "7.4", r: "1.1", fill: "currentColor" })
  );
}
function SkinSwitcher({
  wide,
  t,
  getSnapshot,
  subscribe,
  select,
  reset
}) {
  const [open, setOpen] = (0, import_react.useState)(false);
  const current = (0, import_react.useSyncExternalStore)(subscribe, getSnapshot, getSnapshot);
  const rootRef = (0, import_react.useRef)(null);
  const triggerRef = (0, import_react.useRef)(null);
  const titleId = (0, import_react.useId)();
  const [anchor, setAnchor] = (0, import_react.useState)();
  (0, import_react.useLayoutEffect)(() => {
    if (!open) return;
    const place = () => {
      const rect = rootRef.current?.getBoundingClientRect();
      if (rect !== void 0) {
        setAnchor({ left: rect.left, bottom: window.innerHeight - rect.top + 8 });
      }
    };
    place();
    window.addEventListener("resize", place);
    return () => {
      window.removeEventListener("resize", place);
    };
  }, [open]);
  (0, import_react.useEffect)(() => {
    if (!open) return;
    const onPointerDown = (event) => {
      const target = event.target;
      if (target instanceof Node && rootRef.current !== null && !rootRef.current.contains(target)) {
        setOpen(false);
      }
    };
    const onKeyDown = (event) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      triggerRef.current?.focus();
    };
    document.addEventListener("pointerdown", onPointerDown, true);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown, true);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);
  const active = SOFT_THEMES.find((theme) => theme.id === current);
  const previewStyle = active === void 0 ? { background: "var(--dsw-alias-bg-base)" } : { background: active.tokens["--dsw-alias-bg-base"] };
  const onPick = (value) => {
    if (value === "") reset();
    else select(value);
  };
  return /* @__PURE__ */ React.createElement("div", { ref: rootRef, className: wide ? "sgl-root" : "sgl-root sgl-root--rail" }, /* @__PURE__ */ React.createElement("style", null, PANEL_CSS), /* @__PURE__ */ React.createElement(
    "button",
    {
      ref: triggerRef,
      type: "button",
      className: wide ? "sgl-trigger sgl-trigger--wide" : "sgl-trigger sgl-trigger--rail",
      "aria-label": t("entry"),
      "aria-expanded": open,
      "aria-haspopup": "true",
      title: t("entry"),
      onClick: () => {
        setOpen((value) => !value);
      }
    },
    /* @__PURE__ */ React.createElement(PaletteIcon, { size: wide ? 16 : 18 }),
    wide && /* @__PURE__ */ React.createElement("span", { className: "sgl-label" }, t("entry"))
  ), open && anchor !== void 0 && /* @__PURE__ */ React.createElement(
    "section",
    {
      className: "sgl-panel",
      style: anchor,
      "aria-labelledby": titleId
    },
    /* @__PURE__ */ React.createElement("h2", { className: "sgl-title", id: titleId }, t("panel.title")),
    /* @__PURE__ */ React.createElement("div", { className: "sgl-preview", style: previewStyle, "aria-hidden": "true" }),
    /* @__PURE__ */ React.createElement("div", { className: "sgl-field" }, /* @__PURE__ */ React.createElement("label", { className: "sgl-field-label", htmlFor: `${titleId}-select` }, t("select.label")), /* @__PURE__ */ React.createElement(
      "select",
      {
        id: `${titleId}-select`,
        className: "sgl-select",
        value: current ?? "",
        onChange: (event) => {
          onPick(event.target.value);
        }
      },
      /* @__PURE__ */ React.createElement("option", { value: "" }, t("select.native")),
      SOFT_THEMES.map((theme) => /* @__PURE__ */ React.createElement("option", { key: theme.id, value: theme.id }, t(theme.nameKey)))
    )),
    /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        className: "sgl-reset",
        disabled: current === null,
        onClick: () => {
          reset();
        }
      },
      t("reset")
    ),
    /* @__PURE__ */ React.createElement("p", { className: "sgl-hint" }, t("panel.hint"))
  ));
}

// src/client/locales.ts
var zh = {
  "entry": "\u6D45\u67D4\u6E10\u53D8\u76AE\u80A4",
  "panel.title": "\u9009\u62E9\u4E3B\u9898",
  "panel.hint": "\u9009\u4E2D\u5373\u65F6\u751F\u6548\uFF0C\u9009\u62E9\u4F1A\u4FDD\u5B58\u5728\u6B64\u6D4F\u89C8\u5668\u3002",
  "select.label": "\u4E3B\u9898",
  "select.native": "\u539F\u751F\u9ED8\u8BA4\uFF08\u8DDF\u968F\u7CFB\u7EDF\u5916\u89C2\uFF09",
  "reset": "\u91CD\u7F6E\u4E3A\u539F\u751F",
  "theme.apricot": "\u5976\u767D\u674F",
  "theme.mistblue": "\u6D45\u96FE\u84DD",
  "theme.mint": "\u8584\u8377\u5976\u7EFF",
  "theme.peach": "\u6DE1\u6843\u7C89",
  "theme.taro": "\u6D45\u828B\u7D2B",
  "theme.seasalt": "\u6D77\u76D0\u7070",
  "theme.gooseyellow": "\u6D45\u9E45\u9EC4",
  "theme.celadon": "\u6D45\u9752\u74F7",
  "theme.beanpaste": "\u6D45\u8C46\u6C99"
};
var en = {
  "entry": "Soft gradient skin",
  "panel.title": "Choose a theme",
  "panel.hint": "Applies instantly; the choice is saved in this browser.",
  "select.label": "Theme",
  "select.native": "Native default (follow system appearance)",
  "reset": "Reset to native",
  "theme.apricot": "Milk apricot",
  "theme.mistblue": "Mist blue",
  "theme.mint": "Mint green",
  "theme.peach": "Soft peach",
  "theme.taro": "Light taro",
  "theme.seasalt": "Sea salt grey",
  "theme.gooseyellow": "Goose yellow",
  "theme.celadon": "Pale celadon",
  "theme.beanpaste": "Light bean paste"
};

// src/client/storage.ts
var STORAGE_KEY = "dsh.soft-gradient-light-skin";
var NATIVE_PREFERENCES = ["light", "dark", "system"];
function isNativePreference(value) {
  return typeof value === "string" && NATIVE_PREFERENCES.includes(value);
}
function readStoredSkin() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === null) return null;
    const parsed = JSON.parse(raw);
    if (parsed.v !== 1 || !isSoftThemeId(parsed.skin)) throw new Error("invalid record");
    return { skin: parsed.skin };
  } catch (_error) {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch (_ignored) {
    }
    return null;
  }
}
function writeStoredSkin(record) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ v: 1, skin: record.skin }));
  } catch (_error) {
  }
}
function clearStoredSkin() {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch (_error) {
  }
}

// src/client/index.ts
var NS = "settings.softGradient";
var SLOT_ID = "soft-gradient-skin";
var inject = ["slots", "locale", "theme"];
function apply(ctx) {
  ctx.effect(() => ctx.locale.register(NS, { zh, en }), "soft-gradient: dictionaries");
  ctx.effect(installFixStyles, "soft-gradient: fix styles");
  const registrations = SOFT_THEMES.map((theme) => ctx.theme.register({ id: theme.id, colorScheme: "light", tokens: theme.tokens }));
  const captured = ctx.theme.getTheme().preference;
  const nativePreference = isSoftThemeId(captured) ? "system" : captured;
  let activeId = null;
  const listeners = /* @__PURE__ */ new Set();
  const notify = () => {
    for (const listener of listeners) listener();
  };
  const yieldSkin = () => {
    if (activeId === null) return;
    activeId = null;
    delete document.body.dataset.softSkin;
    clearStoredSkin();
    notify();
  };
  const activate = (id, persist) => {
    if (!isSoftThemeId(id)) return;
    document.body.dataset.softSkin = id;
    try {
      ctx.theme.setTheme(id);
    } catch (_error) {
      delete document.body.dataset.softSkin;
      if (activeId === id) yieldSkin();
      return;
    }
    activeId = id;
    if (persist) writeStoredSkin({ skin: id });
    notify();
  };
  const reset = () => {
    if (activeId === null) return;
    activeId = null;
    clearStoredSkin();
    delete document.body.dataset.softSkin;
    try {
      ctx.theme.setTheme(nativePreference);
    } catch (_error) {
    }
    notify();
  };
  const face = {
    getSnapshot: () => activeId,
    subscribe: (onStoreChange) => {
      listeners.add(onStoreChange);
      return () => {
        listeners.delete(onStoreChange);
      };
    },
    select: (id) => {
      activate(id, true);
    },
    reset
  };
  const stored = readStoredSkin();
  if (stored !== null) activate(stored.skin, false);
  ctx.effect(() => ctx.on("theme/change", (snapshot) => {
    if (activeId === null || snapshot.preference === activeId) return;
    if (isNativePreference(snapshot.preference)) {
      activate(activeId, false);
    } else {
      yieldSkin();
    }
  }), "soft-gradient: preference drift guard");
  ctx.slots.inject("sidebar.footer.action", () => ctx.slots.register({
    name: "sidebar.footer.action",
    id: SLOT_ID,
    order: 10,
    locale: NS,
    inject: () => face
  }, SkinSwitcher));
  ctx.effect(() => () => {
    const wasActive = activeId !== null;
    activeId = null;
    delete document.body.dataset.softSkin;
    if (wasActive) {
      try {
        ctx.theme.setTheme(nativePreference);
      } catch (_error) {
      }
    }
    for (const dispose of registrations) dispose();
  }, "soft-gradient: theme registrations");
}

    return module.exports;
  },
});
