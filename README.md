# Soft gradient light skin

Nine light vertical-gradient themes for the DeepSeek Harness web UI — flat
`linear-gradient` backgrounds that run top to bottom (lighter above, a touch
deeper below), no texture, no noise, no patterns, no animation, no glow.

![Nine light gradient theme swatches on a neutral backdrop](docs/preview.svg)

Pick one from the sidebar foot: it applies instantly (no refresh) and the
choice is remembered in this browser. One click on **Reset to native** returns
the original Harness look.

中文说明见 [README.zh.md](README.zh.md)。

## The nine themes

| id | 中文名 | English | Gradient (top → bottom) |
|---|---|---|---|
| `apricot` | 奶白杏 | Milk apricot | `#fffbf5 → #fff3e6` |
| `mistblue` | 浅雾蓝 | Mist blue | `#f5faff → #e8f2ff` |
| `mint` | 薄荷奶绿 | Mint green | `#f5fff9 → #e6f7ee` |
| `peach` | 淡桃粉 | Soft peach | `#fff5f7 → #ffe8ed` |
| `taro` | 浅芋紫 | Light taro | `#f9f5ff → #f0e8ff` |
| `seasalt` | 海盐灰 | Sea salt grey | `#f7f9fb → #edf1f5` |
| `gooseyellow` | 浅鹅黄 | Goose yellow | `#fffdf2 → #fff6d9` |
| `celadon` | 浅青瓷 | Pale celadon | `#f4fafa → #e4f2f2` |
| `beanpaste` | 浅豆沙 | Light bean paste | `#fbf5f5 → #f7e8e8` |

Every theme also carries a matching text palette, borders, card fills and
sidebar tint derived from its gradient; all text pairings are verified against
WCAG AA (worst measured ratio 4.5:1, primary text 7:1 on the darkest surface).
Re-audit any time with `npm run check:contrast`.

## Install

**Command (DSH Web):**

```sh
dsh plugin --profile web add "dsh-soft-gradient-light-skin@latest"
```

**In the app (official Desktop or Web):** open **Plugins → Add plugin** and
enter:

```text
dsh-soft-gradient-light-skin@latest
```

**From a local directory:** clone this repository (or copy the package folder),
then **Plugins → Add plugin** and point it at the directory that contains
`package.json`.

## Switch

1. Look at the bottom of the left sidebar — the palette-icon row labeled
   **Soft gradient skin** (in the 56px rail it is icon-only; hover shows the
   name).
2. Click it: a picker opens with a live gradient preview, a **Theme** dropdown
   listing the nine skins plus *Native default (follow system appearance)*,
   and a **Reset to native** button.
3. Choosing a skin switches the whole UI immediately — no page refresh — and
   writes the choice to `localStorage` (`dsh.soft-gradient-light-skin`), so it
   survives reloads and restarts.

## Reset / uninstall

- **Reset to native** (in the picker) clears the stored choice and restores
  the Harness theme preference that was active when the page loaded.
- **Uninstalling or disabling the plugin** restores everything automatically:
  the nine theme registrations are disposed, the fixup stylesheet and the
  `data-soft-skin` body marker are removed, and the native theme preference is
  restored — no global style pollution, no residual CSS.
- The `localStorage` record itself is plain data and may remain after
  uninstall; reinstalling the plugin picks the previous choice up again.
  Remove it by pressing Reset before uninstalling if you want it gone.
- A corrupt or unknown stored record is dropped on load and the page starts
  native (spec: 配置损坏自动回退原生主题).

## What it touches (and what it does not)

- **Tokens only.** Each skin overrides base semantic aliases — background
  (the gradient lives in `--dsw-alias-bg-base`), layers, cards, labels,
  borders, hover, sidebar fill — **plus the entity surfaces** the native
  design keeps on `--dsw-specific-*` tokens (composer/input card, menus &
  dialogs, selects, tips, message bubbles, sidebar nav states), through the
  official `ctx.theme` extension point (`colorScheme: 'light'`, so native
  dark mode switches to the full light palette instead of leaving dark
  leftovers).
- **Three stylesheet fixups**, all scoped to `body[data-soft-skin]`, for the
  places a gradient cannot be a color: the body `background-color`, the
  composer seat's `color-mix()` fade, and the stats fail-pill text color.
  With no skin active the sheet matches nothing.
- **Never** modifies interaction logic, layout, components, or the session
  pipeline. No external resources, no CDN, no fonts, no scripts — all CSS is
  inline/local.

## Compatibility

- **DSH:** `>=0.2.2-rc.1` (`engines.dsh`); developed and verified against
  `0.2.2-rc.5`.
- **DSH Web** and the official **Desktop** build (both serve the same web
  client).
- React 18 comes from the browser module table — the only runtime import is
  `react`.

## Development

```sh
npm install          # devDependencies: esbuild, typescript, @types/react
npm run build        # src/ -> client.js (ModuleLoader factory) + index.js
npm test             # 12-case smoke test against the built client.js
npm run typecheck    # tsc --noEmit
npm run check:contrast   # WCAG audit of the nine palettes
```

`client.js` and `index.js` are committed build artifacts; rebuild after any
`src/` change.

## Market listing notes

For submission to [dsh-skin-market](https://github.com/kingOfSoySauce/dsh-skin-market)
(community skins) the repository must provide:

- public GitHub repo with topic **`dsh-plugin`**;
- `package.json` with `name`, `version`, `license`, and `dsh.client` — all
  present here (v0.1.2, MIT);
- `cordis.patch.yml` with a loader row whose `name` equals the package name —
  present (`soft-gradient-light-skin` / `dsh-soft-gradient-light-skin`);
- a README declaring DSH version ranges **and** containing one
  `dsh plugin add` install command — this file;
- raster preview images (png/jpg/webp/gif) referenced from the README or the
  registry entry's `screenshots` field (see below);
- one thin registry PR that only adds
  `registry/skins/<owner>__<repo>.yml` with the allowed fields
  (`url` required, plus optional `name.zh`/`name.en`, `author`,
  `description`, `category`, `tags`, `modes`, `screenshots`), then run
  `npm run registry:check` in the market repo.

### Preview screenshot instructions

The plugin's in-app detail image is `docs/preview.svg` (self-contained,
text-free, works on light and dark backdrops — no action needed). For the
market listing, capture raster screenshots from a running Harness:

1. Install the plugin, expand the sidebar, open the picker (footer palette
   row) — screenshot the open panel over the full window → `screenshots/picker.png`.
2. Select **奶白杏 apricot** — screenshot the full window (sidebar + a
   conversation) → `screenshots/apricot.png`.
3. Repeat for at least two more contrasting skins (e.g. **浅雾蓝 mistblue**,
   **浅芋紫 taro**) → `screenshots/mistblue.png`, `screenshots/taro.png`.
4. Keep them at the window's native resolution, PNG, no retouching; reference
   them in the README image list and/or the registry `screenshots` field.

## License

[MIT](LICENSE)
