/// <reference types="jest" />
/**
 * The mlightcad viewer packages ship as one family: cad-viewer declares its
 * siblings (cad-simple-viewer, the plugins, three-renderer) as exact peers, so a
 * lockfile that resolves cad-viewer 1.7.8 next to cad-simple-viewer 1.8.0 runs
 * the 1.7.8 viewer on 1.8.0 children. #1781 did exactly that, because Renovate
 * bumped the plugin pins while cad-viewer had no 1.8.x release, and webpack
 * failed on a missing @mlightcad/three-renderer and on data-model exports that
 * only 1.8.0 code uses.
 *
 * Renovate is held at 1.7.x by renovate.json; this guard covers the manual bump
 * and any ranged sibling (cad-simple-viewer is ^1.5.8, cad-agent-plugin ^1.7.4)
 * that floats ahead. Read as text, as the other config guards do.
 */
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

const lockfile = readFileSync(resolve(__dirname, '../../pnpm-lock.yaml'), 'utf8')

/** Package keys look like `  '@mlightcad/cad-viewer@1.7.8':`, peers and all. */
const FAMILY_KEY = /^ {2}'@mlightcad\/(cad-[a-z0-9-]+)@(\d+\.\d+\.\d+)/

function resolvedFamily(): Map<string, Set<string>> {
  const family: Map<string, Set<string>> = new Map()

  for (const line of lockfile.split('\n')) {
    const match = FAMILY_KEY.exec(line)
    if (!match) continue

    const [, name, version] = match
    const versions: Set<string> = family.get(name) ?? new Set()
    versions.add(version)
    family.set(name, versions)
  }

  return family
}

describe('mlightcad viewer family', () => {
  const family = resolvedFamily()
  const viewerVersions = [...(family.get('cad-viewer') ?? [])]

  it('resolves cad-viewer', () => {
    expect(viewerVersions).toHaveLength(1)
  })

  it('resolves every cad-* sibling at the version cad-viewer resolves', () => {
    const [viewer] = viewerVersions
    const mismatched = [...family]
      .filter(([, versions]) => [...versions].some((version) => version !== viewer))
      .map(([name, versions]) => `${name}: ${[...versions].join(', ')} (cad-viewer ${viewer})`)

    expect(mismatched).toEqual([])
  })
})
