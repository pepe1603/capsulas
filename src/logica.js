// Una cápsula nueva por día; la de hoy se puede volver a ver.
export function abrirCapsula(estado, hoy, total) {
  if (estado?.dia === hoy) return estado
  return { dia: hoy, abiertas: Math.min((estado?.abiertas ?? 0) + 1, total) }
}
