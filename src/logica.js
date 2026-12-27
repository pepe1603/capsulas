// Índice al azar en [0, total) distinto del anterior.
export function otroAlAzar(anterior, total, azar = Math.random) {
  if (anterior < 0) return Math.floor(azar() * total)
  return (anterior + 1 + Math.floor(azar() * (total - 1))) % total
}

// Una cápsula nueva por día; la de hoy se puede volver a ver.
export function abrirCapsula(estado, hoy, total) {
  if (estado?.dia === hoy) return estado
  return { dia: hoy, abiertas: Math.min((estado?.abiertas ?? 0) + 1, total) }
}
