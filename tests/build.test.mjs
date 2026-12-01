import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { build } from 'vitepress'

test('production build includes semester pages, assets and the course catalog', { timeout: 600000 }, async () => {
  const root = fileURLToPath(new URL('../', import.meta.url))
  await build(root)
  const home = await fs.readFile(new URL('../.vitepress/dist/index.html', import.meta.url), 'utf8')
  assert.match(home, /找一门课/)
  assert.match(home, /\/my_note\/cute\.gif/)
  assert.match(home, /\/my_note\/indexPerson\.png/)
  assert.match(home, /\/my_note\/Guide\/semester\.html/)
  assert.doesNotMatch(home, /\/Lab\/\.html/)
  const semester = await fs.readFile(new URL('../.vitepress/dist/Guide/semester.html', import.meta.url), 'utf8')
  assert.match(semester, /2026 秋冬/)
  const manifest = JSON.parse(await fs.readFile(new URL('../docs/content/2026-autumn-sources.json', import.meta.url), 'utf8'))
  for (const { dest } of manifest.entries) {
    const output = new URL('../.vitepress/dist/' + dest.replace(/\.md$/, '.html'), import.meta.url)
    assert.ok((await fs.stat(output)).size > 0, dest)
  }
  const images = await fs.readdir(new URL('../public/semester-2026/', import.meta.url))
  assert.ok(images.length > 0)
  for (const image of images) {
    const original = await fs.readFile(new URL('../public/semester-2026/' + image, import.meta.url))
    const published = await fs.readFile(new URL('../.vitepress/dist/semester-2026/' + image, import.meta.url))
    assert.deepEqual(published, original, image)
  }
})
