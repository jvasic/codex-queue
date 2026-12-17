import fs from 'node:fs'
import path from 'node:path'
import os from 'node:os'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../', import.meta.url))
const destination = path.resolve(process.argv[2] || path.join(os.homedir(), '.agents', 'skills'))
const marker = '<!-- Codex Queue source ' + root + ' -->'
const plan = fs.readdirSync(path.join(root, 'skills')).map(name => {
  const file = path.join(destination, name, 'SKILL.md')
  if (fs.existsSync(file) && !fs.readFileSync(file, 'utf8').includes(marker)) {
    throw new Error('Unrelated skill already exists at ' + file)
  }
  const source = fs.readFileSync(path.join(root, 'skills', name, 'SKILL.md'), 'utf8')
  const content = source.replace('The tool root is two directories above this SKILL.md unless an installed root is specified below.',
    () => 'The tool root is ' + JSON.stringify(root.replaceAll('\\', '/')) + '.')
  return { file, content }
})
for (const { file, content } of plan) {
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, content + '\n' + marker + '\n')
}
console.log('Installed', plan.length, 'Codex Queue skills in', destination)
