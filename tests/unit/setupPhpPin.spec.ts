/// <reference types="jest" />
/**
 * shivammathur/setup-php must be pinned to a release commit, with the version in
 * a comment: the mutable `v2` tag is flagged for CVE-2026-46420 /
 * GHSA-5wxr-w449-57cm, so whatever it resolves to today can change under every
 * workflow that uses it. The rest of the tree is pinned the same way; this keeps
 * setup-php from drifting back to the tag.
 */
import { readFileSync, readdirSync } from 'node:fs'
import { resolve } from 'node:path'

const WORKFLOWS = resolve(__dirname, '../../.github/workflows')
const SETUP_PHP = /^(?:- )?uses:\s*shivammathur\/setup-php@([^\s#]+)(?:\s+#\s*v?\d+\.\d+\.\d+)?$/
const COMMIT = /^[0-9a-f]{40}$/

const workflows = readdirSync(WORKFLOWS).filter((name) => /\.ya?ml$/.test(name))

describe('setup-php pinning', () => {
  it('finds the workflows to check', () => {
    expect(workflows.length).toBeGreaterThan(0)
  })

  it.each(workflows)('%s pins setup-php to a commit with its version', (name) => {
    const unpinned = readFileSync(resolve(WORKFLOWS, name), 'utf8')
      .split('\n')
      .map((line) => line.trim())
      .filter((line) => line.includes('shivammathur/setup-php@'))
      .filter((line) => {
        const match = SETUP_PHP.exec(line)
        return !match || !COMMIT.test(match[1]) || !line.includes('# v')
      })

    expect(unpinned).toEqual([])
  })
})
