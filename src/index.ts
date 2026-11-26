/**
 * Host half of the soft gradient light skin: registration only.
 *
 * Every visual decision lives in the client module — the host entry exists so
 * the bundle patch has a row to insert and the package has a standard Node
 * entry point. It registers no styles, no settings and no runtime state.
 */

export function apply(): void {
  // Intentionally empty: appearance is entirely a client-side concern.
}
