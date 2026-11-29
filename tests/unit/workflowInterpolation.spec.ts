/// <reference types="jest" />
/**
 * GitHub substitutes `${{ … }}` into a `run:` script or a `github-script` body
 * before the shell or the JS engine parses it, so an interpolated `inputs.*` or
 * `github.event.*` value is code rather than data. Both are attacker-influenced:
 * the `/openapi` comment argument reached `command-openapi.yml`'s shell that way,
 * and `inputs.path` reached `git add` in `openapi.yml`.
 *
 * AGENTS.md states the rule: pass them through `env:` and read `$VAR` /
 * `process.env.VAR`. Guard it as the other config tests do. Values GitHub itself
 * sets (secrets, `github.repository`, the outputs of pinned actions) are left
 * alone: they are not attacker-influenced and the org templates interpolate
 * them freely.
 */
import { readFileSync, readdirSync } from 'node:fs'
import { resolve } from 'node:path'

const WORKFLOWS = resolve(__dirname, '../../.github/workflows')
const UNTRUSTED = /\$\{\{\s*(inputs\.[\w.-]+|github\.event\.[\w.-]+)/
const SCRIPT_KEY = /^(\s*)(?:run|script):(.*)$/

interface Line {
  number: number
  text: string
}

/**
 * Every value that reaches a shell or a `github-script` body: the body of a
 * `run:`/`script:` block scalar, and the inline form (`run: …` on one line).
 */
function scriptValues(source: string): Line[] {
  const lines = source.split('\n')
  const values: Line[] = []

  for (let index = 0; index < lines.length; index += 1) {
    const key = SCRIPT_KEY.exec(lines[index])
    if (!key) continue

    const inline = key[2].trim()
    if (!/^\|[-+]?$/.test(inline)) {
      if (inline !== '') values.push({ number: index + 1, text: inline })
      continue
    }

    const indent = key[1].length
    let body = index + 1
    while (body < lines.length) {
      const line = lines[body]
      if (line.trim() !== '' && line.length - line.trimStart().length <= indent) break
      values.push({ number: body + 1, text: line })
      body += 1
    }
    index = body
  }

  return values
}

const workflows = readdirSync(WORKFLOWS).filter((name) => /\.ya?ml$/.test(name))

describe('workflow script bodies', () => {
  it('finds the workflows to check', () => {
    expect(workflows.length).toBeGreaterThan(0)
  })

  it.each(workflows)('%s interpolates no inputs or event data into run/script', (name) => {
    const source = readFileSync(resolve(WORKFLOWS, name), 'utf8')
    const violations = scriptValues(source)
      .filter((line) => UNTRUSTED.test(line.text))
      .map((line) => `${name}:${line.number}: ${line.text.trim()}`)

    expect(violations).toEqual([])
  })
})
