/// <reference types="jest" />
/**
 * Three runtime dependencies are only held at their patched versions by the
 * pnpm-workspace.yaml overrides:
 *
 * - postcss-selector-parser: quadratic selector parsing below 7.1.8
 *   (GHSA-67xj-gfww-g738). stylelint 18.2 itself declares ^7.2.1, so the floor
 *   has to clear both.
 * - domutils: quadratic / stack-overflow parsing of deeply nested documents at or
 *   below 4.0.2.
 * - webdav: reaches the runtime through @nextcloud/files, and 5.12.0 is published
 *   with "critical vulnerabilities: upgrade to at least 5.12.1".
 *
 * Nothing in package.json pins them, so dropping an override and regenerating the
 * lockfile silently restores the vulnerable version with every other check green.
 * The files are read as text, like the other config guards.
 */
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { atLeast, declaredFloor, resolvedVersions } from './support/versionFloor'

const FLOORS: { name: string; patched: string }[] = [
  { name: 'postcss-selector-parser', patched: '7.2.1' },
  { name: 'domutils', patched: '4.1.0' },
  { name: 'webdav', patched: '5.12.1' },
]

const workspaceSource = readFileSync(resolve(__dirname, '../../pnpm-workspace.yaml'), 'utf8')
const lockfileSource = readFileSync(resolve(__dirname, '../../pnpm-lock.yaml'), 'utf8')

describe('patched dependency overrides', () => {
  it.each(FLOORS)('$name pins a floor at or above the patched version', ({ name, patched }) => {
    const floor = declaredFloor(workspaceSource, name)
    expect(floor).not.toBeNull()
    expect(atLeast(floor!, patched)).toBe(true)
  })

  it.each(FLOORS)('$name resolves at or above the patched version', ({ name, patched }) => {
    const versions = resolvedVersions(lockfileSource, name)
    expect(versions.length).toBeGreaterThan(0)
    versions.forEach(version => expect(atLeast(version, patched)).toBe(true))
  })
})
