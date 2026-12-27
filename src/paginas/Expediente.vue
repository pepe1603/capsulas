<script setup>
import { ref, computed, nextTick, onMounted, onUnmounted } from 'vue'
import gsap from 'gsap'
import { SplitText } from 'gsap/SplitText'
import confetti from 'canvas-confetti'
import { expediente as t } from '../textos'

gsap.registerPlugin(SplitText)
const raiz = ref(null)
const destapados = ref(new Set())
const completo = computed(() => destapados.value.size === t.hallazgos.length)
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches
let ctx

onMounted(() => {
  ctx = gsap.context(() => {
    if (quieto) return
    const titulo = new SplitText('.titulo', { type: 'chars' })
    gsap.from(titulo.chars, { opacity: 0, duration: 0.05, stagger: 0.07 })
    gsap.from('.hallazgo', { opacity: 0, y: 24, stagger: 0.25, delay: 0.8 })
  }, raiz.value)
})
onUnmounted(() => ctx?.revert())

async function destapar(i) {
  if (destapados.value.has(i)) return
  destapados.value.add(i)
  if (!completo.value) return
  await nextTick()
  if (quieto) return
  ctx.add(() => {
    gsap.from('.sello', { scale: 4, opacity: 0, rotate: 20, duration: 0.4, ease: 'power4.in' })
    gsap.from('.cierre', { opacity: 0, delay: 0.6 })
  })
  confetti({ particleCount: 90, spread: 70, origin: { y: 0.8 } })
}
</script>

<template>
  <article ref="raiz" class="hoja">
    <h1 class="titulo">{{ t.titulo }}</h1>
    <p class="mb-6 border-b-2 border-stone-900 pb-3">{{ t.sujeto }}</p>
    <p class="mb-4 text-sm opacity-75">Toca las barras negras para desclasificar.</p>
    <ol class="space-y-5">
      <li v-for="(h, i) in t.hallazgos" :key="i" class="hallazgo">
        <p>{{ h.texto }}</p>
        <button
          class="mt-1 min-h-11 w-full cursor-pointer rounded-sm px-2 py-1 text-left transition-colors duration-500"
          :class="destapados.has(i) ? 'bg-yellow-200' : 'bg-stone-900 text-transparent select-none'"
          :aria-label="destapados.has(i) ? h.oculto : 'Desclasificar nota ' + (i + 1)"
          @click="destapar(i)"
        >
          {{ h.oculto }}
        </button>
      </li>
    </ol>
    <div v-if="completo" class="mt-8 text-center" aria-live="polite">
      <p class="sello inline-block -rotate-6 border-4 border-red-700 px-4 py-1 text-2xl font-black text-red-700">
        {{ t.sello }}
      </p>
      <p class="cierre mt-4">{{ t.cierre }}</p>
    </div>
  </article>
</template>
