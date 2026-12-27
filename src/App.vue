<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { menu } from './textos'
import Expediente from './paginas/Expediente.vue'
import Test from './paginas/Test.vue'
import Capsulas from './paginas/Capsulas.vue'

// Rutas por hash: funcionan en cualquier hosting. Para dejar solo la favorita,
// cambia `pagina` por ese componente.
const paginas = { expediente: Expediente, test: Test, capsulas: Capsulas }
const ruta = ref('')
const leer = () => (ruta.value = location.hash.slice(2))
const pagina = computed(() => paginas[ruta.value])

onMounted(() => {
  leer()
  addEventListener('hashchange', leer)
})
onUnmounted(() => removeEventListener('hashchange', leer))
</script>

<template>
  <main class="min-h-dvh px-4 py-6 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
    <template v-if="pagina">
      <a href="#/" class="mx-auto mb-4 block w-full max-w-xl text-amber-50">‹ Menú</a>
      <component :is="pagina" />
    </template>
    <nav v-else class="hoja flex flex-col gap-3">
      <h1 class="titulo">Elige un archivo</h1>
      <a v-for="(m, i) in menu" :key="m.ruta" :href="'#/' + m.ruta" class="boton">
        <strong>{{ i + 1 }}. {{ m.titulo }}</strong>
        <span class="block text-sm opacity-75">{{ m.detalle }}</span>
      </a>
    </nav>
  </main>
</template>
