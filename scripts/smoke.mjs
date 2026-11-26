/**
 * Smoke test for the built artifacts — no dependencies, plain Node.
 *
 * Loads the shipped `client.js` in a vm sandbox with stubbed window/document/
 * localStorage/react, runs `apply()` against a mock Cordis context, and asserts
 * the behaviors the spec requires: nine light themes registered, storage
 * persistence with corrupt-record fallback, hot switch + reset, preference
 * drift handling, slot/face wiring, and zero residue on unload.
 *
 * Run: `npm test` (node scripts/smoke.mjs)
 */

import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import vm from 'node:vm'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')

const THEME_IDS = [
  'apricot', 'mistblue', 'mint', 'peach', 'taro',
  'seasalt', 'gooseyellow', 'celadon', 'beanpaste',
]
const STORAGE_KEY = 'dsh.soft-gradient-light-skin'

// ---------------------------------------------------------------- stubs ----

function makeStorage() {
  const map = new Map()
  return {
    getItem: (key) => (map.has(key) ? map.get(key) : null),
    setItem: (key, value) => { map.set(key, String(value)) },
    removeItem: (key) => { map.delete(key) },
    clear: () => { map.clear() },
    _map: map,
  }
}

function makeBrokenStorage() {
  return {
    getItem() { throw new Error('storage disabled') },
    setItem() { throw new Error('storage disabled') },
    removeItem() { throw new Error('storage disabled') },
  }
}

function makeDocument() {
  const headChildren = []
  return {
    head: {
      append(el) { headChildren.push(el) },
    },
    body: { dataset: {} },
    createElement: (tag) => ({
      tag,
      dataset: {},
      textContent: '',
      remove() {
        const index = headChildren.indexOf(this)
        if (index >= 0) headChildren.splice(index, 1)
      },
    }),
    addEventListener() {},
    removeEventListener() {},
    _headChildren: headChildren,
  }
}

const reactStub = {
  createElement: () => null,
  Fragment: Symbol('Fragment'),
  useState: (initial) => [typeof initial === 'function' ? initial() : initial, () => {}],
  useEffect() {},
  useLayoutEffect() {},
  useRef: (value) => ({ current: value }),
  useId: () => 'stub-id',
  useSyncExternalStore: () => null,
}

/** Build a fresh sandbox, load client.js, and return the captured module. */
async function loadClient({ storage = makeStorage(), preference = 'light' } = {}) {
  const documentStub = makeDocument()
  const windowStub = {
    localStorage: storage,
    innerHeight: 800,
    addEventListener() {},
    removeEventListener() {},
    __ModuleLoader__: {
      load(definition) { windowStub._loaded = definition },
    },
  }
  // The context keeps its own intrinsics; only host globals are injected.
  const sandbox = {
    window: windowStub,
    document: documentStub,
    console,
  }
  const code = await readFile(join(root, 'client.js'), 'utf8')
  vm.runInNewContext(code, sandbox, { filename: 'client.js' })

  assert.ok(windowStub._loaded, 'client.js must register into window.__ModuleLoader__')
  const moduleDefinition = windowStub._loaded
  const plugin = moduleDefinition.factory((id) => {
    if (id === 'react') return reactStub
    throw new Error(`unexpected require("${id}") — only react may come from the module table`)
  })
  return { plugin, moduleDefinition, documentStub, windowStub, storage, initialPreference: preference }
}

/** Mock Cordis context mirroring the real service contracts this plugin uses. */
function makeCtx(initialPreference = 'light') {
  const state = {
    preference: initialPreference,
    registered: [],
    disposed: [],
  }
  const cleanups = []
  const listeners = new Map()
  const localeCalls = []
  const slotInjects = []
  const slotRegisters = []

  const resolveScheme = (id) => {
    if (id === 'dark') return 'dark'
    if (id === 'light') return 'light'
    if (id === 'system') return 'light' // stub prefers light
    const def = state.registered.find((t) => t.id === id)
    return def === undefined ? 'light' : def.colorScheme
  }

  const emit = (event, payload) => {
    for (const handler of [...(listeners.get(event) ?? [])]) handler(payload)
  }

  const snapshot = () => ({
    preference: state.preference,
    active: { colorScheme: resolveScheme(state.preference) },
    themes: state.registered,
  })

  const ctx = {
    effect(callback, label) {
      const disposer = callback()
      cleanups.push({ disposer, label })
    },
    on(event, handler) {
      const list = listeners.get(event) ?? []
      list.push(handler)
      listeners.set(event, list)
      return () => {
        const index = list.indexOf(handler)
        if (index >= 0) list.splice(index, 1)
      }
    },
    locale: {
      register(namespace, dictionaries) {
        localeCalls.push({ namespace, dictionaries })
        return () => {}
      },
      bind: (namespace) => (key) => `${namespace}:${key}`,
    },
    slots: {
      inject(key, callback) {
        slotInjects.push({ key, callback })
      },
      register(options, component) {
        slotRegisters.push({ options, component })
        return () => {}
      },
    },
    theme: {
      getTheme: snapshot,
      register(definition) {
        if (state.registered.some((t) => t.id === definition.id)) {
          throw new Error(`theme "${definition.id}" is already registered`)
        }
        state.registered.push(Object.freeze({ ...definition }))
        return () => {
          const index = state.registered.findIndex((t) => t.id === definition.id)
          if (index < 0) return
          state.registered.splice(index, 1)
          state.disposed.push(definition.id)
          if (state.preference === definition.id) state.preference = 'system'
        }
      },
      setTheme(id) {
        const known = id === 'system' || id === 'light' || id === 'dark'
          || state.registered.some((t) => t.id === id)
        if (!known) throw new Error(`theme "${id}" is not registered`)
        if (state.preference === id) return
        state.preference = id
        emit('theme/change', snapshot())
      },
    },
    /** test helper: simulate the host adopting a durable preference */
    _adopt(preference) {
      state.preference = preference
      emit('theme/change', snapshot())
    },
    _state: state,
    _cleanups: cleanups,
    _localeCalls: localeCalls,
    _slotInjects: slotInjects,
    _slotRegisters: slotRegisters,
  }
  return ctx
}

/** The slot renderer invokes the inject callback when the cell renders; do the same, then take the face. */
function slotFace(ctx) {
  if (ctx._slotRegisters.length === 0) ctx._slotInjects[0].callback()
  return ctx._slotRegisters[0].options.inject()
}

// ---------------------------------------------------------------- tests ----

const results = []
function test(name, fn) {
  results.push({ name, fn })
}

test('client.js registers the module with the package id', async () => {
  const { moduleDefinition, plugin } = await loadClient()
  assert.equal(moduleDefinition.id, 'dsh-soft-gradient-light-skin')
  assert.deepEqual([...plugin.inject], ['slots', 'locale', 'theme'])
  assert.equal(typeof plugin.apply, 'function')
})

test('built client carries no external URLs, eval, or animations', async () => {
  const code = await readFile(join(root, 'client.js'), 'utf8')
  assert.ok(!/https?:\/\//.test(code), 'no external URLs')
  assert.ok(!/\beval\s*\(/.test(code), 'no eval')
  assert.ok(!/animation\s*:/.test(code), 'no CSS animation')
  assert.ok(!/transition\s*:/.test(code), 'no CSS transition')
  assert.ok(!/@keyframes/.test(code), 'no keyframes')
})

test('apply registers locale, fix styles, nine light themes, and the slot', async () => {
  const { plugin, documentStub } = await loadClient()
  const ctx = makeCtx('light')
  plugin.apply(ctx)

  // locale namespace with complete zh/en dictionaries
  assert.equal(ctx._localeCalls.length, 1)
  const { namespace, dictionaries } = ctx._localeCalls[0]
  assert.equal(namespace, 'settings.softGradient')
  const zhKeys = Object.keys(dictionaries.zh).sort()
  const enKeys = Object.keys(dictionaries.en).sort()
  assert.deepEqual(enKeys, zhKeys, 'en dictionary must cover every zh key')
  for (const id of THEME_IDS) assert.ok(zhKeys.includes(`theme.${id}`), `zh name for ${id}`)

  // fixup stylesheet installed, every rule scoped to the skin marker
  assert.equal(documentStub._headChildren.length, 1)
  const fixCss = documentStub._headChildren[0].textContent
  assert.ok(documentStub._headChildren[0].dataset.sglFixups !== undefined)
  const selectors = fixCss.split('}').map((chunk) => chunk.split('{')[0].trim()).filter(Boolean)
  assert.ok(selectors.length >= 3, 'expected at least three fixup rules')
  for (const selector of selectors) {
    assert.ok(selector.includes('body[data-soft-skin]'), `rule must be scoped: ${selector}`)
  }
  assert.ok(fixCss.includes('_composerSeat'), 'composer-seat fade fixup')
  assert.ok(fixCss.includes('failPill'), 'fail-pill colour fixup')

  // nine themes registered as light with gradient bg-base + solid companion
  const registered = ctx._state.registered
  assert.equal(registered.length, 9)
  assert.deepEqual(registered.map((t) => t.id), THEME_IDS)
  for (const theme of registered) {
    assert.equal(theme.colorScheme, 'light')
    const gradient = theme.tokens['--dsw-alias-bg-base']
    assert.match(gradient, /^linear-gradient\(180deg, #[0-9a-f]{6} 0%, #[0-9a-f]{6} 100%\)$/)
    const bottom = gradient.match(/(#[0-9a-f]{6}) 100%\)$/)[1]
    assert.equal(theme.tokens['--sgl-solid'], bottom, `${theme.id}: --sgl-solid is the gradient bottom`)
    assert.ok(theme.tokens['--dsw-alias-label-primary'], `${theme.id}: primary text token`)
    // Entity surfaces must follow the skin too, or the composer card, menus
    // and dialogs stay flat native white under a tinted page.
    for (const token of [
      '--dsw-specific-input-major', '--dsw-specific-menu', '--dsw-specific-selector',
      '--dsw-specific-bubble', '--dsw-specific-sidebar-nav-item-active',
    ]) {
      assert.ok(theme.tokens[token], `${theme.id}: ${token} must be themed`)
    }
    assert.notEqual(theme.tokens['--dsw-specific-input-major'], '#ffffff', `${theme.id}: input card must not stay native white`)
    assert.notEqual(theme.tokens['--dsw-specific-menu'], '#ffffff', `${theme.id}: menus must not stay native white`)
  }

  // slot registered into the sidebar footer
  assert.equal(ctx._slotInjects.length, 1)
  assert.equal(ctx._slotInjects[0].key, 'sidebar.footer.action')
  const disposeSlot = ctx._slotInjects[0].callback()
  assert.equal(typeof disposeSlot, 'function')
  assert.equal(ctx._slotRegisters.length, 1)
  const { options, component } = ctx._slotRegisters[0]
  assert.equal(options.name, 'sidebar.footer.action')
  assert.equal(options.id, 'soft-gradient-skin')
  assert.equal(options.locale, 'settings.softGradient')
  assert.equal(typeof options.order, 'number')
  assert.equal(typeof component, 'function')
})

test('empty storage starts native with no body marker', async () => {
  const { plugin, documentStub } = await loadClient()
  const ctx = makeCtx('system')
  plugin.apply(ctx)
  assert.equal(documentStub.body.dataset.softSkin, undefined)
  assert.equal(ctx._state.preference, 'system')
})

test('a stored skin is restored on load (hot, no refresh needed)', async () => {
  const storage = makeStorage()
  storage.setItem(STORAGE_KEY, JSON.stringify({ v: 1, skin: 'mint' }))
  const { plugin, documentStub } = await loadClient({ storage })
  const ctx = makeCtx('light')
  plugin.apply(ctx)
  assert.equal(documentStub.body.dataset.softSkin, 'mint')
  assert.equal(ctx._state.preference, 'mint')
  assert.equal(ctx._state.registered.length, 9, 'themes still registered after restore')
})

test('corrupt or unknown stored records fall back to native and are removed', async () => {
  for (const raw of ['not-json{', JSON.stringify({ v: 2, skin: 'mint' }), JSON.stringify({ v: 1, skin: 'neon' })]) {
    const storage = makeStorage()
    storage.setItem(STORAGE_KEY, raw)
    const { plugin, documentStub } = await loadClient({ storage })
    const ctx = makeCtx('light')
    plugin.apply(ctx)
    assert.equal(documentStub.body.dataset.softSkin, undefined, `no marker for ${raw}`)
    assert.equal(ctx._state.preference, 'light', `native preference for ${raw}`)
    assert.equal(storage.getItem(STORAGE_KEY), null, `record removed for ${raw}`)
  }
})

test('unavailable storage degrades to native without throwing', async () => {
  const { plugin, documentStub } = await loadClient({ storage: makeBrokenStorage() })
  const ctx = makeCtx('light')
  plugin.apply(ctx)
  assert.equal(documentStub.body.dataset.softSkin, undefined)
  assert.equal(ctx._state.preference, 'light')
})

test('face.select hot-switches and persists; face.reset restores native', async () => {
  const storage = makeStorage()
  const { plugin, documentStub } = await loadClient({ storage })
  const ctx = makeCtx('dark')
  plugin.apply(ctx)
  const face = slotFace(ctx)

  assert.equal(face.getSnapshot(), null, 'starts native')
  face.select('taro')
  assert.equal(face.getSnapshot(), 'taro')
  assert.equal(documentStub.body.dataset.softSkin, 'taro')
  assert.equal(ctx._state.preference, 'taro')
  assert.equal(JSON.parse(storage.getItem(STORAGE_KEY)).skin, 'taro')
  assert.equal(ctx.theme.getTheme().active.colorScheme, 'light', 'skin forces the light palette')

  face.select('apricot')
  assert.equal(face.getSnapshot(), 'apricot')
  assert.equal(JSON.parse(storage.getItem(STORAGE_KEY)).skin, 'apricot')

  face.reset()
  assert.equal(face.getSnapshot(), null)
  assert.equal(documentStub.body.dataset.softSkin, undefined)
  assert.equal(storage.getItem(STORAGE_KEY), null)
  assert.equal(ctx._state.preference, 'dark', 'reset restores the loaded native preference')

  // store subscription fires on every change
  const seen = []
  const unsubscribe = face.subscribe(() => seen.push(face.getSnapshot()))
  face.select('seasalt')
  assert.deepEqual(seen, ['seasalt'])
  unsubscribe()
  face.reset()
  assert.deepEqual(seen, ['seasalt'], 'unsubscribed listener stops firing')
})

test('settings adoption drift back to native re-asserts the skin', async () => {
  const storage = makeStorage()
  const { plugin, documentStub } = await loadClient({ storage })
  const ctx = makeCtx('light')
  plugin.apply(ctx)
  const face = slotFace(ctx)
  face.select('peach')

  ctx._adopt('light') // host resync dropped the third-party id
  assert.equal(ctx._state.preference, 'peach', 'skin re-asserted')
  assert.equal(documentStub.body.dataset.softSkin, 'peach')
  assert.equal(storage.getItem(STORAGE_KEY) !== null, true, 'choice still persisted')
})

test('another registered theme taking over yields the skin cleanly', async () => {
  const storage = makeStorage()
  const { plugin, documentStub } = await loadClient({ storage })
  const ctx = makeCtx('light')
  plugin.apply(ctx)
  const face = slotFace(ctx)
  face.select('celadon')

  ctx._adopt('other-plugin-theme') // not a native preference: not ours to fight
  assert.equal(face.getSnapshot(), null, 'skin yielded')
  assert.equal(documentStub.body.dataset.softSkin, undefined)
  assert.equal(storage.getItem(STORAGE_KEY), null, 'stored choice cleared')
  assert.equal(ctx._state.preference, 'other-plugin-theme', 'other theme keeps the preference')
})

test('unload restores native, disposes themes, and leaves no residue', async () => {
  const storage = makeStorage()
  storage.setItem(STORAGE_KEY, JSON.stringify({ v: 1, skin: 'gooseyellow' }))
  const { plugin, documentStub } = await loadClient({ storage })
  const ctx = makeCtx('light')
  plugin.apply(ctx)
  assert.equal(documentStub.body.dataset.softSkin, 'gooseyellow')

  // run cleanups in reverse registration order (Cordis teardown semantics)
  for (const entry of [...ctx._cleanups].reverse()) entry.disposer()

  assert.equal(documentStub.body.dataset.softSkin, undefined, 'body marker removed')
  assert.equal(documentStub._headChildren.length, 0, 'fixup stylesheet removed')
  assert.equal(ctx._state.registered.length, 0, 'all nine themes unregistered')
  assert.ok(ctx._state.disposed.includes('gooseyellow'))
  assert.equal(ctx._state.preference, 'light', 'native preference restored')
  assert.equal(storage.getItem(STORAGE_KEY) !== null, true, 'stored choice survives unload (next load restores it)')
})

test('host index.js exposes an inert apply()', async () => {
  const host = await import(pathToFileURL(join(root, 'index.js')).href)
  assert.equal(typeof host.apply, 'function')
  host.apply() // registration-only: must not throw or touch anything
})

// ---------------------------------------------------------------- runner ----

let failed = 0
for (const { name, fn } of results) {
  try {
    await fn()
    console.log(`  ok  ${name}`)
  } catch (error) {
    failed += 1
    console.error(`FAIL  ${name}`)
    console.error(String(error.stack ?? error).split('\n').map((line) => `      ${line}`).join('\n'))
  }
}
console.log(`\n${results.length - failed}/${results.length} passed`)
if (failed > 0) process.exitCode = 1
