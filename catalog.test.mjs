import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'

const script = new URL('./catalog.mjs', import.meta.url)
function fixture(t) {
  const root = mkdtempSync(join(tmpdir(), 'template-check-'))
  t.after(() => rmSync(root, { recursive: true, force: true }))
  mkdirSync(join(root, 'templates'))
  copyFileSync(script, join(root, 'catalog.mjs'))
  const write = (item, file = 'draft') => writeFileSync(join(root, 'templates', file + '.json'), JSON.stringify(item))
  const run = (...args) => {
    const result = spawnSync(process.execPath, ['catalog.mjs', ...args], { cwd: root, encoding: 'utf8' })
    if (result.error) throw result.error
    return result
  }
  return { root, write, run }
}

const example = JSON.parse(readFileSync(new URL('./templates/decision-history.json', import.meta.url)))

test('writes deterministic text with common rules and detects drift without rewriting the target', t => {
  const { root, write, run } = fixture(t)
  write(example)
  const first = run()
  assert.equal(first.status, 0)
  assert.match(JSON.parse(first.stdout)[0].instructions, /Return a private report here/)
  const file = join(root, 'snapshot.json')
  writeFileSync(file, first.stdout)
  assert.equal(run(file).status, 0)
  write({ ...example, name: 'Changed' })
  assert.equal(run(file).status, 1)
  assert.equal(readFileSync(file, 'utf8'), first.stdout)
})

test('rejects authority fields, identity hints, missing review, oversize text and duplicate names', t => {
  const { write, run } = fixture(t)
  for (const change of [{ schedule: true }, { model: 'demo' }, { scope: 'user@example.invalid' }, { review: '' }, { instructions: 'x'.repeat(11000) }]) {
    write({ ...example, ...change })
    assert.equal(run().status, 1)
  }
  write(example)
  write(example, 'another')
  assert.equal(run().status, 1)
})
