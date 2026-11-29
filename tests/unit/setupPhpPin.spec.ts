/// <reference types="jest" />
/**
 * shivammathur/setup-php must be pinned to a release commit, with the version in
 * a comment: the mutable `v2` tag is flagged for CVE-2026-46420 /
 * GHSA-5wxr-w449-57cm, so whatever it resolves to today can change under every
 * workflow that uses it. The rest of the tree is pinned the same way; this keeps
 * setup-php from drifting back to the tag.
 *
 * Only the shape of the ref is checked: whether a commit exists cannot be known
 * offline, and a pin that does not resolve fails the job that uses it.
 */
import { readFileSync, readdirSync } from 'node:fs'
import { resolve } from 'node:path'

const WORKFLOWS = resolve(__dirname, '../../.github/workflows')
// GitHub resolves owner and repository names without regard to case, so the
// match does too.
const SETUP_PHP = /^(?:- )?uses:\s*shivammathur\/setup-php@([^\s#]+)(?:\s+#\s*v?\d+\.\d+\.\d+)?$/i
const CANDIDATE = /^(?:- )?uses:\s*shivammathur\/setup-php@/i
const COMMIT = /^[0-9a-f]{40}$/

/** setup-php pins that are not a commit carrying its version. */
function unpinnedPins(source: string): string[] {
  return source
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => CANDIDATE.test(line))
    .filter((line) => {
      const match = SETUP_PHP.exec(line)
      return !match || !COMMIT.test(match[1]) || !line.includes('# v')
    })
}

const workflows = readdirSync(WORKFLOWS).filter((name) => /\.ya?ml$/.test(name))

describe('unpinnedPins', () => {
  it('accepts a commit with its version', () => {
    expect(
      unpinnedPins(
        '        uses: shivammathur/setup-php@eb7c497e18156a6bbabfef1d3a82760b9eda3962 # v2.40.0',
      ),
    ).toEqual([])
  })

  it('reports the mutable tag', () => {
    expect(unpinnedPins('        uses: shivammathur/setup-php@v2 # v2.37.2')).toHaveLength(1)
  })

  it('reports the mutable tag under a differently cased owner', () => {
    expect(unpinnedPins('        uses: Shivammathur/setup-php@v2 # v2.37.2')).toHaveLength(1)
  })

  it('reports a commit without its version', () => {
    expect(
      unpinnedPins('        uses: shivammathur/setup-php@eb7c497e18156a6bbabfef1d3a82760b9eda3962'),
    ).toHaveLength(1)
  })
})

describe('setup-php pinning', () => {
  it('finds the workflows to check', () => {
    expect(workflows.length).toBeGreaterThan(0)
  })

  it.each(workflows)('%s pins setup-php to a commit with its version', (name) => {
    expect(unpinnedPins(readFileSync(resolve(WORKFLOWS, name), 'utf8'))).toEqual([])
  })
})
