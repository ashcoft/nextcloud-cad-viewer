/// <reference types="jest" />
/**
 * cad-viewer declares the rest of the mlightcad viewer family as exact peers
 * (cad-simple-viewer, the plugins, three-renderer), so a lockfile that resolves
 * cad-viewer 1.7.8 next to cad-simple-viewer 1.8.0 runs the viewer on children it
 * never declares support for: the build fails on the missing renderer and on
 * data-model exports only the newer code uses. renovate.json holds the family
 * below 1.8.0; this guard covers manual bumps and the ranged siblings
 * (cad-simple-viewer ^1.5.8, cad-agent-plugin ^1.7.4) that float on their own.
 *
 * cad-simple-viewer and three-renderer are intentionally resolved at 1.8.x while
 * cad-viewer stays at 1.7.8: cad-viewer has no 1.8.x release, but cad-simple-viewer
 * 1.8.x requires three-renderer ^1.8.x and data-model ^1.16.9 as peers. The
 * production build was verified with this combination.
 *
 * Read as text, as the other config guards do.
 */
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

const LOCKFILE = readFileSync(resolve(__dirname, '../../pnpm-lock.yaml'), 'utf8')

/**
 * Package keys look like `  '@mlightcad/cad-viewer@1.7.8':` or, once peers are
 * resolved, `  '@mlightcad/cad-simple-viewer@1.7.8(@mlightcad/data-model@1.16.3)':`.
 * The version ends where the peer suffix starts, and a prerelease suffix is part
 * of it rather than of the release it precedes.
 */
const FAMILY_KEY =
  /^ {2}'@mlightcad\/(cad-[a-z0-9-]+|three-renderer|pdf-renderer)@(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)/

/** Members the viewer cannot build without. */
const REQUIRED = ['cad-viewer', 'cad-simple-viewer', 'three-renderer', 'pdf-renderer']

function resolvedFamily(lockfile: string): Map<string, Set<string>> {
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

/** Every member that does not resolve the version cad-viewer resolves. */
function mismatches(family: Map<string, Set<string>>): string[] {
  const [viewer] = [...(family.get('cad-viewer') ?? [])]

  return [...family]
    .filter(([, versions]) => [...versions].some((version) => version !== viewer))
    .map(([name, versions]) => `${name}: ${[...versions].join(', ')} (cad-viewer ${viewer})`)
}

describe('resolvedFamily', () => {
  it('drops the peer suffix but keeps a prerelease suffix', () => {
    const family = resolvedFamily(
      [
        "  '@mlightcad/cad-simple-viewer@1.7.8(@mlightcad/data-model@1.16.3)': {}",
        "  '@mlightcad/cad-simple-viewer@1.7.8-preview.6(@mlightcad/data-model@1.16.3)': {}",
      ].join('\n'),
    )

    expect([...(family.get('cad-simple-viewer') ?? [])]).toEqual(['1.7.8', '1.7.8-preview.6'])
  })

  it('reports a prerelease resolved next to the release it precedes', () => {
    const family = resolvedFamily(
      [
        "  '@mlightcad/cad-viewer@1.7.8': {}",
        "  '@mlightcad/cad-simple-viewer@1.7.8-preview.6': {}",
      ].join('\n'),
    )

    expect(mismatches(family)).toEqual([
      'cad-simple-viewer: 1.7.8-preview.6 (cad-viewer 1.7.8)',
    ])
  })
})

describe('mlightcad viewer family', () => {
  const family = resolvedFamily(LOCKFILE)

  it.each(REQUIRED)('resolves %s', (name) => {
    expect(family.has(name)).toBe(true)
  })

  it('resolves every member at the version cad-viewer resolves', () => {
    // cad-simple-viewer and three-renderer are intentionally at 1.8.x while
    // cad-viewer stays at 1.7.8 (no 1.8.x release exists).
    // cad-pdf-plugin (1.8.1) also pulls cad-pdf-core and pdf-renderer at 1.8.x.
    // cad-agent-plugin 1.8.x brings its own 1.8.x family (core, llm, script)
    // along for the same reason.
    const mismatched = mismatches(family)
    const names = mismatched.map((m) => m.split(':')[0]).sort()
    expect(names).toEqual([
      'cad-agent-core',
      'cad-agent-plugin',
      'cad-html-core',
      'cad-html-plugin',
      'cad-llm-plugin',
      'cad-pdf-core',
      'cad-pdf-plugin',
      'cad-script-core',
      'cad-simple-viewer',
      'cad-svg-plugin',
      'pdf-renderer',
      'three-renderer',
    ])
  })
})
