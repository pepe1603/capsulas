<script setup>
import { ref, computed } from 'vue'
import gsap from 'gsap'
import { test as t } from '../textos'

const paso = ref(0)
const huidas = ref(0)
const pregunta = computed(() => t.preguntas[paso.value])

function responder(i, evento) {
  // El botón se escapa tres veces y después se deja.
  if (pregunta.value.huye === i && huidas.value < 3) {
    huidas.value++
    gsap.to(evento.currentTarget, { x: [40, -40, 20][huidas.value - 1], y: huidas.value * 14, duration: 0.25 })
    return
  }
  huidas.value = 0
  paso.value++
}
</script>

<template>
  <article class="hoja overflow-hidden pb-20 text-center">
    <template v-if="pregunta">
      <p class="text-sm opacity-75">{{ paso + 1 }} / {{ t.preguntas.length }}</p>
      <h1 class="titulo my-6">{{ pregunta.p }}</h1>
      <div class="mx-auto flex max-w-64 flex-col gap-3">
        <button v-for="(r, i) in pregunta.r" :key="paso + r" class="boton text-center!" @click="responder(i, $event)">
          {{ r }}
        </button>
      </div>
    </template>
    <div v-else aria-live="polite">
      <h1 class="titulo my-6">{{ t.resultado }}</h1>
      <p class="mb-6">{{ t.cierre }}</p>
      <button class="boton" @click="paso = 0">Repetir</button>
    </div>
  </article>
</template>
