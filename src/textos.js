// TODOS LOS TEXTOS ESTÁN AQUÍ. Cámbialos sin tocar el resto.

export const menu = [
  { ruta: 'expediente', titulo: 'Expediente confidencial', detalle: 'Un informe sobre ti.' },
  { ruta: 'test', titulo: 'Test de compatibilidad', detalle: 'Totalmente amañado.' },
  { ruta: 'capsulas', titulo: 'Máquina de cápsulas', detalle: 'Una al día. Sin trampas.' },
]

export const expediente = {
  titulo: 'Expediente 0417',
  sujeto: 'Sujeto: tú (sí, tú)',
  // oculto: lo que aparece al destapar el tachón.
  hallazgos: [
    { texto: 'Se ríe de sus propios chistes antes de terminarlos.', oculto: 'Es contagioso. Lamentablemente.' },
    { texto: 'Dice "cinco minutos" con total seguridad.', oculto: 'Ningún testigo ha visto cumplirse el plazo.' },
    { texto: 'Tiene buen gusto musical.', oculto: 'Salvo por aquella canción. Ya sabes cuál.' },
    { texto: 'Peligrosamente agradable de escuchar.', oculto: 'No comprobado. Se requiere más evidencia.' },
  ],
  sello: 'CASO ABIERTO',
  cierre: 'El investigador se retira. Si desea apelar, sabe dónde encontrarlo.',
}

export const test = {
  preguntas: [
    { p: '¿Pizza o sushi?', r: ['Pizza', 'Sushi'] },
    { p: '¿Contestas los mensajes rápido?', r: ['Obvio', 'Depende de quién'] },
    { p: '¿Quién elige la película?', r: ['Yo', 'Yo también, pero yo'] },
    // huye: índice del botón que se escapa.
    { p: '¿Admites que te caigo bien?', r: ['Un poco', 'Ni en sueños'], huye: 1 },
  ],
  resultado: 'Compatibilidad: 63 %',
  cierre: 'He visto peores. No muchos.',
}

export const capsulas = [
  'Reto: mándale a alguien la peor foto de tu galería. No tiene que ser a mí.',
  'Pregunta: ¿qué canción fingirías no conocer?',
  'Tienes buen criterio. Casi siempre.',
  'Reto: recomiéndame algo. Prometo juzgarlo con dureza.',
  'Hoy no hay cumplido. No te acostumbres.',
]
