import { test } from 'node:test'
import assert from 'node:assert/strict'
import { abrirCapsula, otroAlAzar } from './logica.js'
import { capsulas } from './textos.js'
import { iconos } from './iconos.js'

test('hay al menos 25 mensajes sin repetir', () => {
  const textos = new Set(capsulas.map((c) => c.texto))
  assert.ok(textos.size >= 25)
  assert.equal(textos.size, capsulas.length)
})

test('cada mensaje usa un icono que existe', () => {
  for (const c of capsulas) assert.ok(iconos[c.icono], c.icono)
})

test('la transición nunca repite la anterior y siempre está en rango', () => {
  for (let anterior = -1; anterior < 10; anterior++)
    for (const r of [0, 0.5, 0.999]) {
      const i = otroAlAzar(anterior, 10, () => r)
      assert.ok(i >= 0 && i < 10 && i !== anterior)
    }
})

test('una cápsula por día, sin pasarse del total', () => {
  const uno = abrirCapsula(null, '2026-01-01', 2)
  assert.equal(uno.abiertas, 1)
  assert.equal(abrirCapsula(uno, '2026-01-01', 2).abiertas, 1)
  const dos = abrirCapsula(uno, '2026-01-02', 2)
  assert.equal(dos.abiertas, 2)
  assert.equal(abrirCapsula(dos, '2026-01-03', 2).abiertas, 2)
})
