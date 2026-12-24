/// <reference types="jest" />
/**
 * fast-xml-parser <= 5.11.2 scans a stop node's body in O(n^2) when no closing
 * '>' follows (CWE-407, advisory #36). It reaches the app only transitively,
 * through @nextcloud/files -> webdav, so nothing in package.json holds the
 * patched version in place: drop the pnpm-workspace.yaml override and a lockfile
 * regeneration silently restores the vulnerable parser, with every other check
 * still green.
 *
 * The overrides for element-plus, vue and three each fell behind package.json
 * this way before they were caught by hand, so guard the floor in both files.
 * They are read as text, as the other config guards do.
 */
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { atLeast, declaredFloor, resolvedVersions } from './support/versionFloor'

const PATCHED = '5.12.0'

const workspaceSource = readFileSync(resolve(__dirname, '../../pnpm-workspace.yaml'), 'utf8')
const lockfileSource = readFileSync(resolve(__dirname, '../../pnpm-lock.yaml'), 'utf8')

describe('fast-xml-parser security override', () => {
  it('pins a floor at or above the patched version', () => {
    const floor = declaredFloor(workspaceSource, 'fast-xml-parser')
    expect(floor).not.toBeNull()
    expect(atLeast(floor!, PATCHED)).toBe(true)
  })

  it.each(resolvedVersions(lockfileSource, 'fast-xml-parser'))('resolves %s at or above the patched version', (version) => {
    expect(atLeast(version, PATCHED)).toBe(true)
  })

  it('resolves at least one entry, so the assertions above are not vacuous', () => {
    expect(resolvedVersions(lockfileSource, 'fast-xml-parser').length).toBeGreaterThan(0)
  })
})
