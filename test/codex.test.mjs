import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { plainRepo, cli, cleanup, writeQueue, SCRIPT } from './helpers.mjs'

test('install skills locally and identify the Codex coordinator', t => {
  const root = plainRepo()
  t.after(() => cleanup(root))
  const dest = path.join(root, '.agents', 'skills')
  const install = () => execFileSync(process.execPath, [path.join(path.dirname(SCRIPT), 'install.mjs'), dest])
  install()
  install()
  assert.equal(fs.readdirSync(dest).length, 12)
  assert.match(fs.readFileSync(path.join(dest, 'queue-start', 'SKILL.md'), 'utf8'), /The tool root is "/)
  const env = { CODEX_THREAD_ID: 'test-thread' }
  assert.equal(cli(['init'], root).code, 0)
  assert.equal(cli(['lock', 'acquire'], root, '', env).code, 0)
  writeQueue(root, ['[notes] omit'], ['[running] example', '> branch: queue/demo'])
  const panel = cli(['panel'], root, '', env).out
  assert.match(panel, /this thread/)
  assert.match(panel, /1\/4 running/)
  assert.match(panel, /example queue\/demo/)
  assert.doesNotMatch(panel, /omit/)
  assert.match(cli(['panel'], root).out, /test-thread/)
})
