<script setup>
import { ref, nextTick, onUnmounted } from 'vue'
import { animate, splitText, stagger } from 'animejs'
import { capsulas } from '../textos'
import { transiciones } from '../transiciones'
import { abrirCapsula, otroAlAzar } from '../logica'

const CLAVE = 'capsulas'
const MS_POR_LETRA = 70 // más alto = más lento
const prueba = new URLSearchParams(location.search).has('prueba')
const leer = () => {
  try {
    return JSON.parse(localStorage.getItem(CLAVE))
  } catch {
    return null
  }
}
const estado = ref(leer())
const texto = ref('')
const toque = ref(0) // clave del mensaje: cada toque estrena elemento
const mensaje = ref(null)
let transicion = -1
let activas = []

const limpiar = () => {
  activas.forEach((a) => a.revert())
  activas = []
}

async function abrir() {
  // En modo prueba (?prueba) cada toque cuenta como un día nuevo.
  const hoy = prueba ? String(Date.now()) : new Date().toLocaleDateString('sv')
  estado.value = abrirCapsula(estado.value, hoy, capsulas.length)
  localStorage.setItem(CLAVE, JSON.stringify(estado.value))
  limpiar()
  texto.value = capsulas[estado.value.abiertas - 1]
  toque.value++
  await nextTick()
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
  transicion = otroAlAzar(transicion, transiciones.length)
  // Las letras ocupan su sitio desde el principio: la cápsula no cambia de tamaño.
  const letras = splitText(mensaje.value.firstElementChild, { words: true, chars: true })
  activas = [
    animate(mensaje.value, { opacity: [0, 1], duration: 900, ...transiciones[transicion] }),
    animate(letras.chars, {
      opacity: [0, 1],
      duration: 300,
      ease: 'linear',
      delay: stagger(MS_POR_LETRA, { start: 600 }),
    }),
    letras,
  ]
}

onUnmounted(limpiar)
</script>

<template>
  <article class="hoja overflow-hidden text-center">
    <h1 class="titulo mb-6">Cápsulas 💊</h1>
    <div class="flex min-h-48 items-center justify-center perspective-distant" aria-live="polite">
      <div v-if="texto" :key="toque" ref="mensaje" class="rounded-3xl border-4 border-stone-900 bg-red-200 p-5">
        <p>{{ texto }}</p>
      </div>
    </div>
    <button class="boton mt-6" @click="abrir">Sacar cápsula</button>
    <p class="mt-3 text-sm opacity-75">Una nueva cada día.</p>
  </article>
</template>
