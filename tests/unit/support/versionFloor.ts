/**
 * Shared helpers for the dependency-floor guards. Both the per-package override
 * specs and the multi-package guard read pnpm-workspace.yaml and pnpm-lock.yaml as
 * text, so the comparison logic lives here once.
 */

/** Compares dot-separated numeric versions, ignoring any prerelease suffix. */
export function atLeast(version: string, floor: string): boolean {
  const actual = version.split('-')[0].split('.').map(Number)
  const required = floor.split('-')[0].split('.').map(Number)
  for (let i = 0; i < 3; i += 1) {
    if ((actual[i] ?? 0) !== (required[i] ?? 0)) {
      return (actual[i] ?? 0) > (required[i] ?? 0)
    }
  }
  return true
}

/** Every version the lockfile resolves for `name`, from its `name@version:` keys. */
export function resolvedVersions(lockfileSource: string, name: string): string[] {
  const pattern = new RegExp(`^\\s+${name}@(\\d+\\.\\d+\\.\\d+)(?:\\(|:)`, 'gm')
  return [...lockfileSource.matchAll(pattern)].map(match => match[1])
}

/** The floor declared for `name` in the workspace overrides, with any range prefix stripped. */
export function declaredFloor(workspaceSource: string, name: string): string | null {
  const match = workspaceSource.match(new RegExp(`^\\s+'${name}':\\s*'([^']+)'`, 'm'))
  return match ? match[1].replace(/^[\^~>=]+/, '') : null
}
