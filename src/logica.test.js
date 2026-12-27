import { test } from 'node:test'
import assert from 'node:assert/strict'
import { abrirCapsula } from './logica.js'

test('una cápsula por día, sin pasarse del total', () => {
  const uno = abrirCapsula(null, '2026-01-01', 2)
  assert.equal(uno.abiertas, 1)
  assert.equal(abrirCapsula(uno, '2026-01-01', 2).abiertas, 1)
  const dos = abrirCapsula(uno, '2026-01-02', 2)
  assert.equal(dos.abiertas, 2)
  assert.equal(abrirCapsula(dos, '2026-01-03', 2).abiertas, 2)
})
