<script setup>
import { ref, nextTick, onUnmounted } from 'vue'
import gsap from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { capsulas } from '../textos'
import { abrirCapsula } from '../logica'

gsap.registerPlugin(SplitText)

const CLAVE = 'capsulas'
const SEGUNDOS_POR_LETRA = 0.07 // más alto = más lento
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
let animacion

async function abrir() {
  // En modo prueba (?prueba) cada toque cuenta como un día nuevo.
  const hoy = prueba ? String(Date.now()) : new Date().toLocaleDateString('sv')
  estado.value = abrirCapsula(estado.value, hoy, capsulas.length)
  localStorage.setItem(CLAVE, JSON.stringify(estado.value))
  animacion?.revert()
  texto.value = capsulas[estado.value.abiertas - 1]
  toque.value++
  await nextTick()
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
  animacion = gsap.context(() => {
    // Las letras ocupan su sitio desde el principio: la cápsula no cambia de tamaño.
    const { chars } = new SplitText(mensaje.value.firstElementChild, { type: 'words,chars' })
    gsap
      .timeline()
      .from(mensaje.value, { y: -40, opacity: 0, duration: 0.9, ease: 'power2.out' })
      .from(chars, { opacity: 0, duration: 0.3, ease: 'none', stagger: SEGUNDOS_POR_LETRA })
  })
}

onUnmounted(() => animacion?.revert())
</script>

<template>
  <article class="hoja text-center">
    <h1 class="titulo mb-6">Cápsulas</h1>
    <div class="flex min-h-40 items-center justify-center" aria-live="polite">
      <div v-if="texto" :key="toque" ref="mensaje" class="rounded-3xl border-4 border-stone-900 bg-red-200 p-5">
        <p>{{ texto }}</p>
      </div>
    </div>
    <button class="boton mt-6" @click="abrir">Sacar cápsula</button>
    <p class="mt-3 text-sm opacity-75">Una nueva cada día.</p>
  </article>
</template>
