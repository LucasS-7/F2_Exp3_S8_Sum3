export const entrenamientos = [
  { id: 1, titulo: "CARDIO MATINAL", duracion: 30, categoria: "Cardio" },
  { id: 2, titulo: "HIIT EXPRESS", duracion: 20, categoria: "Cardio" },
  { id: 3, titulo: "FUERZA TREN SUPERIOR", duracion: 45, categoria: "Fuerza" },
  { id: 4, titulo: "FUERZA TREN INFERIOR", duracion: 50, categoria: "Fuerza" },
  { id: 5, titulo: "YOGA PARA DESPERTAR", duracion: 25, categoria: "Flexibilidad" },
  { id: 6, titulo: "CORE EN CASA", duracion: 20, categoria: "Fuerza" },
  { id: 7, titulo: "BICICLETA SUAVE", duracion: 40, categoria: "Cardio" },
  { id: 8, titulo: "ESTIRAMIENTOS POST ENTRENO", duracion: 15, categoria: "Flexibilidad" },
];

export const detalles = [
  {
    ...entrenamientos[0],
    calorias: 260,
    ejercicios: [
      { nombre: "Trote suave", series: 3, repeticiones: "5 minutos" },
      { nombre: "Saltos de tijera", series: 3, repeticiones: "30 segundos" },
      { nombre: "Rodillas al pecho", series: 3, repeticiones: "30 segundos" },
    ],
  },
  {
    ...entrenamientos[1],
    calorias: 240,
    ejercicios: [
      { nombre: "Burpees", series: 4, repeticiones: "10 repeticiones" },
      { nombre: "Saltos de tijera", series: 4, repeticiones: "40 segundos" },
      { nombre: "Escaladores", series: 4, repeticiones: "30 segundos" },
      { nombre: "Sentadillas con salto", series: 4, repeticiones: "12 repeticiones" },
    ],
  },
  {
    ...entrenamientos[2],
    calorias: 320,
    ejercicios: [
      { nombre: "Flexiones", series: 3, repeticiones: "12 repeticiones" },
      { nombre: "Remo con mancuerna", series: 4, repeticiones: "10 repeticiones" },
      { nombre: "Press de hombros", series: 3, repeticiones: "10 repeticiones" },
      { nombre: "Fondos en silla", series: 3, repeticiones: "12 repeticiones" },
    ],
  },
  {
    ...entrenamientos[3],
    calorias: 380,
    ejercicios: [
      { nombre: "Sentadillas", series: 4, repeticiones: "12 repeticiones" },
      { nombre: "Zancadas", series: 3, repeticiones: "10 repeticiones por pierna" },
      { nombre: "Peso muerto", series: 4, repeticiones: "8 repeticiones" },
      { nombre: "Elevación de talones", series: 3, repeticiones: "15 repeticiones" },
    ],
  },
  {
    ...entrenamientos[4],
    calorias: 110,
    ejercicios: [
      { nombre: "Saludo al sol", series: 3, repeticiones: "5 repeticiones" },
      { nombre: "Postura del gato y la vaca", series: 2, repeticiones: "10 repeticiones" },
      { nombre: "Perro boca abajo", series: 3, repeticiones: "30 segundos" },
    ],
  },
  {
    ...entrenamientos[5],
    calorias: 150,
    ejercicios: [
      { nombre: "Plancha", series: 3, repeticiones: "40 segundos" },
      { nombre: "Abdominales", series: 3, repeticiones: "15 repeticiones" },
      { nombre: "Bicicleta en el aire", series: 3, repeticiones: "20 repeticiones" },
    ],
  },
  {
    ...entrenamientos[6],
    calorias: 300,
    ejercicios: [
      { nombre: "Calentamiento", series: 1, repeticiones: "5 minutos" },
      { nombre: "Pedaleo constante", series: 1, repeticiones: "30 minutos" },
      { nombre: "Enfriamiento", series: 1, repeticiones: "5 minutos" },
    ],
  },
  {
    ...entrenamientos[7],
    calorias: 60,
    ejercicios: [
      { nombre: "Estiramiento de cuádriceps", series: 2, repeticiones: "30 segundos" },
      { nombre: "Estiramiento de isquiotibiales", series: 2, repeticiones: "30 segundos" },
      { nombre: "Rotación de hombros", series: 2, repeticiones: "10 repeticiones" },
    ],
  },
];
