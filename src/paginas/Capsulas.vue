<script setup>
import { ref, nextTick } from 'vue'
import gsap from 'gsap'
import { capsulas } from '../textos'
import { abrirCapsula } from '../logica'

const CLAVE = 'capsulas'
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

async function abrir() {
  // En modo prueba (?prueba) cada toque cuenta como un día nuevo.
  const hoy = prueba ? String(Date.now()) : new Date().toLocaleDateString('sv')
  estado.value = abrirCapsula(estado.value, hoy, capsulas.length)
  localStorage.setItem(CLAVE, JSON.stringify(estado.value))
  texto.value = capsulas[estado.value.abiertas - 1]
  await nextTick()
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches)
    gsap.from('.capsula', { y: -80, rotate: -12, opacity: 0, duration: 0.8, ease: 'bounce.out' })
}
</script>

<template>
  <article class="hoja text-center">
    <h1 class="titulo mb-6">Cápsulas</h1>
    <div class="flex min-h-40 items-center justify-center" aria-live="polite">
      <p v-if="texto" class="capsula rounded-3xl border-4 border-stone-900 bg-red-200 p-5">{{ texto }}</p>
    </div>
    <button class="boton mt-6" @click="abrir">Sacar cápsula</button>
    <p class="mt-3 text-sm opacity-75">Una nueva cada día.</p>
  </article>
</template>
