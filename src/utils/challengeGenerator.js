// utils/challengeGenerator.js
// ============================================================
// MASSIVE DATA POOLS — Multi-subject, curated + procedural
// ============================================================

// --- EMPAREJAR (Matching) ---
const DATA_EMPAREJAR = [
  // MATEMÁTICAS
  { type: 'Mates', pairs: [{ q: '5 + 3', a: '8' }, { q: '10 - 4', a: '6' }, { q: '2 × 3', a: '6' }, { q: '9 + 1', a: '10' }] },
  { type: 'Mates', pairs: [{ q: '7 + 5', a: '12' }, { q: '15 - 8', a: '7' }, { q: '4 × 4', a: '16' }, { q: '20 ÷ 5', a: '4' }] },
  { type: 'Mates', pairs: [{ q: '3 × 7', a: '21' }, { q: '50 - 25', a: '25' }, { q: '8 + 9', a: '17' }, { q: '36 ÷ 6', a: '6' }] },
  { type: 'Mates', pairs: [{ q: '12 + 8', a: '20' }, { q: '45 - 20', a: '25' }, { q: '6 × 5', a: '30' }, { q: '100 ÷ 10', a: '10' }] },
  { type: 'Mates', pairs: [{ q: '11 + 11', a: '22' }, { q: '30 - 13', a: '17' }, { q: '9 × 9', a: '81' }, { q: '72 ÷ 8', a: '9' }] },
  // SINÓNIMOS
  { type: 'Sinónimos', pairs: [{ q: 'Feliz', a: 'Contento' }, { q: 'Rápido', a: 'Veloz' }, { q: 'Grande', a: 'Enorme' }, { q: 'Bonito', a: 'Hermoso' }] },
  { type: 'Sinónimos', pairs: [{ q: 'Triste', a: 'Melancólico' }, { q: 'Valiente', a: 'Audaz' }, { q: 'Frío', a: 'Gélido' }, { q: 'Antiguo', a: 'Viejo' }] },
  { type: 'Sinónimos', pairs: [{ q: 'Hablar', a: 'Conversar' }, { q: 'Caminar', a: 'Andar' }, { q: 'Mirar', a: 'Observar' }, { q: 'Empezar', a: 'Comenzar' }] },
  { type: 'Sinónimos', pairs: [{ q: 'Difícil', a: 'Complicado' }, { q: 'Fácil', a: 'Sencillo' }, { q: 'Pequeño', a: 'Diminuto' }, { q: 'Oscuro', a: 'Tenebroso' }] },
  { type: 'Sinónimos', pairs: [{ q: 'Lindo', a: 'Precioso' }, { q: 'Fuerte', a: 'Robusto' }, { q: 'Inteligente', a: 'Listo' }, { q: 'Cansado', a: 'Agotado' }] },
  // ANTÓNIMOS
  { type: 'Antónimos', pairs: [{ q: 'Día', a: 'Noche' }, { q: 'Arriba', a: 'Abajo' }, { q: 'Claro', a: 'Oscuro' }, { q: 'Largo', a: 'Corto' }] },
  { type: 'Antónimos', pairs: [{ q: 'Lleno', a: 'Vacío' }, { q: 'Duro', a: 'Blando' }, { q: 'Rápido', a: 'Lento' }, { q: 'Abrir', a: 'Cerrar' }] },
  { type: 'Antónimos', pairs: [{ q: 'Alegre', a: 'Triste' }, { q: 'Alto', a: 'Bajo' }, { q: 'Gordo', a: 'Flaco' }, { q: 'Nuevo', a: 'Viejo' }] },
  { type: 'Antónimos', pairs: [{ q: 'Caliente', a: 'Frío' }, { q: 'Seco', a: 'Mojado' }, { q: 'Dulce', a: 'Amargo' }, { q: 'Limpio', a: 'Sucio' }] },
  { type: 'Antónimos', pairs: [{ q: 'Amor', a: 'Odio' }, { q: 'Guerra', a: 'Paz' }, { q: 'Verdad', a: 'Mentira' }, { q: 'Entrada', a: 'Salida' }] },
  // EMOJI → PALABRA
  { type: 'Emojis', pairs: [{ q: '🐶', a: 'Perro' }, { q: '🐱', a: 'Gato' }, { q: '🍎', a: 'Manzana' }, { q: '🚗', a: 'Coche' }] },
  { type: 'Emojis', pairs: [{ q: '🌍', a: 'Tierra' }, { q: '🌊', a: 'Ola' }, { q: '🎸', a: 'Guitarra' }, { q: '🏔️', a: 'Montaña' }] },
  { type: 'Emojis', pairs: [{ q: '🦋', a: 'Mariposa' }, { q: '🐢', a: 'Tortuga' }, { q: '🌻', a: 'Girasol' }, { q: '🎨', a: 'Pintura' }] },
  { type: 'Emojis', pairs: [{ q: '🌈', a: 'Arcoíris' }, { q: '⚡', a: 'Rayo' }, { q: '🌪️', a: 'Tornado' }, { q: '❄️', a: 'Nieve' }] },
  { type: 'Emojis', pairs: [{ q: '🎭', a: 'Teatro' }, { q: '🏀', a: 'Baloncesto' }, { q: '🎯', a: 'Diana' }, { q: '🧲', a: 'Imán' }] },
  { type: 'Emojis', pairs: [{ q: '🦁', a: 'León' }, { q: '🐘', a: 'Elefante' }, { q: '🦒', a: 'Jirafa' }, { q: '🐍', a: 'Serpiente' }] },
  // CAPITALES
  { type: 'Capitales', pairs: [{ q: 'España', a: 'Madrid' }, { q: 'Francia', a: 'París' }, { q: 'Italia', a: 'Roma' }, { q: 'Alemania', a: 'Berlín' }] },
  { type: 'Capitales', pairs: [{ q: 'Portugal', a: 'Lisboa' }, { q: 'Japón', a: 'Tokio' }, { q: 'EE.UU.', a: 'Washington' }, { q: 'México', a: 'CDMX' }] },
  { type: 'Capitales', pairs: [{ q: 'Argentina', a: 'Buenos Aires' }, { q: 'Brasil', a: 'Brasilia' }, { q: 'Egipto', a: 'El Cairo' }, { q: 'Australia', a: 'Canberra' }] },
  { type: 'Capitales', pairs: [{ q: 'Colombia', a: 'Bogotá' }, { q: 'Perú', a: 'Lima' }, { q: 'Chile', a: 'Santiago' }, { q: 'Cuba', a: 'La Habana' }] },
  { type: 'Capitales', pairs: [{ q: 'China', a: 'Pekín' }, { q: 'India', a: 'Nueva Delhi' }, { q: 'Rusia', a: 'Moscú' }, { q: 'Canadá', a: 'Ottawa' }] },
  { type: 'Capitales', pairs: [{ q: 'Grecia', a: 'Atenas' }, { q: 'Suecia', a: 'Estocolmo' }, { q: 'Polonia', a: 'Varsovia' }, { q: 'Irlanda', a: 'Dublín' }] },
  // INGLÉS
  { type: 'Inglés', pairs: [{ q: 'Rojo', a: 'Red' }, { q: 'Azul', a: 'Blue' }, { q: 'Verde', a: 'Green' }, { q: 'Amarillo', a: 'Yellow' }] },
  { type: 'Inglés', pairs: [{ q: 'Gato', a: 'Cat' }, { q: 'Casa', a: 'House' }, { q: 'Libro', a: 'Book' }, { q: 'Agua', a: 'Water' }] },
  { type: 'Inglés', pairs: [{ q: 'Escuela', a: 'School' }, { q: 'Amigo', a: 'Friend' }, { q: 'Comida', a: 'Food' }, { q: 'Árbol', a: 'Tree' }] },
  { type: 'Inglés', pairs: [{ q: 'Perro', a: 'Dog' }, { q: 'Sol', a: 'Sun' }, { q: 'Luna', a: 'Moon' }, { q: 'Estrella', a: 'Star' }] },
  { type: 'Inglés', pairs: [{ q: 'Grande', a: 'Big' }, { q: 'Pequeño', a: 'Small' }, { q: 'Rápido', a: 'Fast' }, { q: 'Lento', a: 'Slow' }] },
  { type: 'Inglés', pairs: [{ q: 'Mano', a: 'Hand' }, { q: 'Pie', a: 'Foot' }, { q: 'Cabeza', a: 'Head' }, { q: 'Ojo', a: 'Eye' }] },
  { type: 'Inglés', pairs: [{ q: 'Uno', a: 'One' }, { q: 'Dos', a: 'Two' }, { q: 'Tres', a: 'Three' }, { q: 'Diez', a: 'Ten' }] },
  // MÚSICA
  { type: 'Música', pairs: [{ q: '🎹', a: 'Piano' }, { q: '🎻', a: 'Violín' }, { q: '🥁', a: 'Batería' }, { q: '🎺', a: 'Trompeta' }] },
  { type: 'Música', pairs: [{ q: '🎸', a: 'Guitarra' }, { q: '🪈', a: 'Flauta' }, { q: '🎷', a: 'Saxofón' }, { q: '🪗', a: 'Acordeón' }] },
  // GEOMETRÍA
  { type: 'Geometría', pairs: [{ q: '3 lados', a: 'Triángulo' }, { q: '4 lados iguales', a: 'Cuadrado' }, { q: 'Sin esquinas', a: 'Círculo' }, { q: '4 lados distintos', a: 'Rectángulo' }] },
  { type: 'Geometría', pairs: [{ q: '5 lados', a: 'Pentágono' }, { q: '6 lados', a: 'Hexágono' }, { q: '8 lados', a: 'Octágono' }, { q: '10 lados', a: 'Decágono' }] },
  // CIENCIA
  { type: 'Ciencia', pairs: [{ q: 'H₂O', a: 'Agua' }, { q: 'O₂', a: 'Oxígeno' }, { q: 'CO₂', a: 'Dióx. Carbono' }, { q: 'Fe', a: 'Hierro' }] },
  { type: 'Ciencia', pairs: [{ q: 'Au', a: 'Oro' }, { q: 'Ag', a: 'Plata' }, { q: 'Na', a: 'Sodio' }, { q: 'Cu', a: 'Cobre' }] },
  { type: 'Ciencia', pairs: [{ q: 'Watt', a: 'Potencia' }, { q: 'Metro', a: 'Longitud' }, { q: 'Kilo', a: 'Masa' }, { q: 'Segundo', a: 'Tiempo' }] },
  // HÁBITAT
  { type: 'Hábitat', pairs: [{ q: '🐟', a: 'Mar' }, { q: '🐒', a: 'Selva' }, { q: '🐫', a: 'Desierto' }, { q: '🐧', a: 'Polo Sur' }] },
  { type: 'Hábitat', pairs: [{ q: '🦅', a: 'Cielo' }, { q: '🐻‍❄️', a: 'Ártico' }, { q: '🦎', a: 'Desierto' }, { q: '🐊', a: 'Pantano' }] },
  // COMIDA
  { type: 'Comida', pairs: [{ q: '🍕', a: 'Pizza' }, { q: '🍣', a: 'Sushi' }, { q: '🌮', a: 'Taco' }, { q: '🥐', a: 'Croissant' }] },
  { type: 'Comida', pairs: [{ q: '🇪🇸 Tortilla', a: 'España' }, { q: '🇮🇹 Pasta', a: 'Italia' }, { q: '🇯🇵 Ramen', a: 'Japón' }, { q: '🇲🇽 Burrito', a: 'México' }] },
  // DEPORTES
  { type: 'Deportes', pairs: [{ q: '⚽', a: 'Fútbol' }, { q: '🏀', a: 'Baloncesto' }, { q: '🎾', a: 'Tenis' }, { q: '🏊', a: 'Natación' }] },
  // SISTEMA SOLAR
  { type: 'Espacio', pairs: [{ q: 'Planeta rojo', a: 'Marte' }, { q: 'Tiene anillos', a: 'Saturno' }, { q: 'Es el más grande', a: 'Júpiter' }, { q: 'Más cerca del Sol', a: 'Mercurio' }] },
];

// --- ORDENAR (Sequencing) ---
const DATA_ORDENAR = [
  // RUTINAS
  { desc: "Ordena los pasos de la mañana", steps: ["1. Despertar", "2. Desayunar", "3. Lavarse los dientes", "4. Ir al colegio"] },
  { desc: "Ordena las fases para hacer la cama", steps: ["1. Quitar la manta", "2. Estirar la sábana", "3. Colocar la almohada", "4. Poner la colcha"] },
  { desc: "Ordena cómo preparar un bocadillo", steps: ["1. Coger el pan", "2. Untar mantequilla", "3. Poner el jamón", "4. Cerrar el bocadillo"] },
  { desc: "Ordena cómo lavarse las manos", steps: ["1. Abrir el grifo", "2. Mojar las manos", "3. Echar jabón y frotar", "4. Aclarar y secar"] },
  { desc: "Ordena cómo preparar la mochila", steps: ["1. Mirar el horario", "2. Coger los libros", "3. Meter el estuche", "4. Cerrar la mochila"] },
  { desc: "Ordena la rutina antes de dormir", steps: ["1. Cenar", "2. Cepillarse los dientes", "3. Ponerse el pijama", "4. Apagar la luz"] },
  // NÚMEROS
  { desc: "Ordena de menor a mayor", steps: ["5", "12", "24", "48"] },
  { desc: "Ordena de menor a mayor", steps: ["3", "17", "42", "89"] },
  { desc: "Ordena de menor a mayor", steps: ["100", "250", "500", "1000"] },
  { desc: "Ordena de menor a mayor", steps: ["7", "33", "55", "128"] },
  { desc: "Ordena de mayor a menor", steps: ["99", "72", "45", "13"] },
  // TAMAÑOS
  { desc: "Ordena por tamaño (menor a mayor)", steps: ["Hormiga", "Gato", "Perro", "Elefante"] },
  { desc: "Ordena por tamaño (menor a mayor)", steps: ["Grano de arena", "Canica", "Pelota", "Globo aerostático"] },
  { desc: "Ordena por tamaño (menor a mayor)", steps: ["Ratón", "Conejo", "Caballo", "Ballena"] },
  { desc: "Ordena por peso (más ligero a más pesado)", steps: ["Pluma", "Manzana", "Ladrillo", "Coche"] },
  // NATURALEZA
  { desc: "Ordena el ciclo del agua", steps: ["1. Evaporación", "2. Condensación", "3. Precipitación", "4. Escorrentía"] },
  { desc: "Ordena el ciclo de una planta", steps: ["1. Semilla", "2. Brote", "3. Tallo con hojas", "4. Flor"] },
  { desc: "Ordena de más frío a más caliente", steps: ["Hielo", "Agua fría", "Agua tibia", "Agua hirviendo"] },
  { desc: "Ordena la cadena alimentaria", steps: ["1. Planta", "2. Insecto", "3. Rana", "4. Serpiente"] },
  { desc: "Ordena la metamorfosis de la mariposa", steps: ["1. Huevo", "2. Oruga", "3. Crisálida", "4. Mariposa"] },
  // TIEMPO / HISTORIA
  { desc: "Ordena los meses del año", steps: ["Enero", "Abril", "Julio", "Octubre"] },
  { desc: "Ordena las estaciones del año", steps: ["Primavera", "Verano", "Otoño", "Invierno"] },
  { desc: "Ordena las etapas de la vida", steps: ["Bebé", "Niño", "Adolescente", "Adulto"] },
  { desc: "Ordena los días de la semana", steps: ["Lunes", "Miércoles", "Viernes", "Domingo"] },
  { desc: "Ordena las partes del día", steps: ["Amanecer", "Mañana", "Tarde", "Noche"] },
  { desc: "Ordena las épocas históricas", steps: ["Prehistoria", "Edad Antigua", "Edad Media", "Edad Moderna"] },
  // ESPACIO
  { desc: "Ordena los planetas (más cerca del Sol)", steps: ["Mercurio", "Venus", "Tierra", "Marte"] },
  { desc: "Ordena del más pequeño al más grande", steps: ["Luna", "Marte", "Tierra", "Júpiter"] },
  { desc: "Ordena por distancia al Sol", steps: ["Tierra", "Júpiter", "Saturno", "Neptuno"] },
  // ALFABETO
  { desc: "Ordena alfabéticamente", steps: ["Avión", "Barco", "Coche", "Delfín"] },
  { desc: "Ordena alfabéticamente", steps: ["Luna", "Marte", "Neptuno", "Saturno"] },
  { desc: "Ordena alfabéticamente", steps: ["Elefante", "Foca", "Gaviota", "Hipopótamo"] },
  { desc: "Ordena alfabéticamente", steps: ["Iglú", "Jaula", "Kiwi", "Limón"] },
  // VELOCIDAD
  { desc: "Ordena del más lento al más rápido", steps: ["Tortuga", "Persona", "Caballo", "Guepardo"] },
  { desc: "Ordena del más lento al más rápido", steps: ["Caracol", "Bicicleta", "Coche", "Avión"] },
];

// --- PREGUNTA (Multiple Choice) ---
const DATA_PREGUNTA = [
  // ESPACIO
  { q: "¿Qué planeta es conocido como el planeta rojo?", options: ["Marte", "La Luna", "Saturno"], answer: "Marte" },
  { q: "¿Qué planeta tiene anillos visibles?", options: ["Júpiter", "Saturno", "Venus"], answer: "Saturno" },
  { q: "¿Cuál es la estrella más cercana a la Tierra?", options: ["Sirio", "El Sol", "Alfa Centauri"], answer: "El Sol" },
  { q: "¿Cuántos planetas tiene el sistema solar?", options: ["7", "8", "9"], answer: "8" },
  { q: "¿Qué planeta es el más grande?", options: ["Saturno", "Júpiter", "Neptuno"], answer: "Júpiter" },
  { q: "¿Cuál es el planeta más pequeño?", options: ["Marte", "Mercurio", "Plutón"], answer: "Mercurio" },
  { q: "¿Cómo se llama nuestro satélite natural?", options: ["Fobos", "La Luna", "Europa"], answer: "La Luna" },
  { q: "¿Qué es la Vía Láctea?", options: ["Una estrella", "Una galaxia", "Un cometa"], answer: "Una galaxia" },
  // GEOGRAFÍA
  { q: "¿En qué continente está España?", options: ["América", "Europa", "Asia"], answer: "Europa" },
  { q: "¿Cuál es el río más largo del mundo?", options: ["Nilo", "Amazonas", "Danubio"], answer: "Amazonas" },
  { q: "¿Cuál es el océano más grande?", options: ["Atlántico", "Pacífico", "Índico"], answer: "Pacífico" },
  { q: "¿En qué país está la Torre Eiffel?", options: ["Italia", "España", "Francia"], answer: "Francia" },
  { q: "¿Cuál es el desierto más grande del mundo?", options: ["Sahara", "Gobi", "Antártico"], answer: "Antártico" },
  { q: "¿Qué montaña es la más alta del mundo?", options: ["Mont Blanc", "Everest", "Kilimanjaro"], answer: "Everest" },
  { q: "¿Cuántos continentes hay?", options: ["5", "6", "7"], answer: "7" },
  { q: "¿Qué país tiene forma de bota?", options: ["España", "Italia", "Grecia"], answer: "Italia" },
  { q: "¿Dónde están las pirámides de Giza?", options: ["México", "Egipto", "India"], answer: "Egipto" },
  { q: "¿Qué océano está entre Europa y América?", options: ["Pacífico", "Atlántico", "Índico"], answer: "Atlántico" },
  // NATURALEZA
  { q: "¿Qué gas necesitan las plantas para la fotosíntesis?", options: ["Oxígeno", "CO₂", "Nitrógeno"], answer: "CO₂" },
  { q: "¿Cuántas patas tiene una araña?", options: ["6", "8", "10"], answer: "8" },
  { q: "¿De qué color es la clorofila?", options: ["Roja", "Verde", "Azul"], answer: "Verde" },
  { q: "¿Qué animal es el más rápido del mundo?", options: ["León", "Guepardo", "Águila"], answer: "Guepardo" },
  { q: "Los delfines son...", options: ["Peces", "Mamíferos", "Reptiles"], answer: "Mamíferos" },
  { q: "¿Cuántas patas tiene un insecto?", options: ["4", "6", "8"], answer: "6" },
  { q: "¿Qué animal construye embalses?", options: ["Oso", "Castor", "Nutria"], answer: "Castor" },
  { q: "Las abejas producen...", options: ["Leche", "Seda", "Miel"], answer: "Miel" },
  { q: "¿Qué fruta es típica de los monos?", options: ["Pera", "Plátano", "Naranja"], answer: "Plátano" },
  { q: "¿Qué animal cambia de color?", options: ["Iguana", "Camaleón", "Lagarto"], answer: "Camaleón" },
  { q: "¿Cuánto tarda la Tierra en dar una vuelta al Sol?", options: ["365 días", "30 días", "7 días"], answer: "365 días" },
  // CULTURA GENERAL
  { q: "¿Cuántos días tiene una semana?", options: ["5", "7", "10"], answer: "7" },
  { q: "¿Cuánto es la mitad de 10?", options: ["3", "5", "8"], answer: "5" },
  { q: "Lo opuesto a 'Caliente' es...", options: ["Frío", "Tibio", "Hervido"], answer: "Frío" },
  { q: "Elige la palabra intrusa", options: ["Manzana", "Pera", "Mesa", "Plátano"], answer: "Mesa" },
  { q: "¿Cuántos colores tiene el arcoíris?", options: ["5", "7", "9"], answer: "7" },
  { q: "¿Cuántos minutos tiene una hora?", options: ["30", "60", "100"], answer: "60" },
  { q: "¿Cuántos meses tiene un año?", options: ["10", "12", "14"], answer: "12" },
  { q: "¿Cuántos centímetros hay en un metro?", options: ["10", "100", "1000"], answer: "100" },
  // CUERPO HUMANO
  { q: "¿Cuántos huesos tiene un adulto (aprox.)?", options: ["106", "206", "306"], answer: "206" },
  { q: "¿Qué órgano bombea la sangre?", options: ["Pulmón", "Corazón", "Hígado"], answer: "Corazón" },
  { q: "¿Con qué sentido percibimos los olores?", options: ["Vista", "Olfato", "Tacto"], answer: "Olfato" },
  { q: "¿Cuántos sentidos tiene el ser humano?", options: ["3", "5", "7"], answer: "5" },
  { q: "¿Qué órgano usamos para pensar?", options: ["Corazón", "Cerebro", "Estómago"], answer: "Cerebro" },
  { q: "¿Para qué sirven los pulmones?", options: ["Respirar", "Digerir", "Ver"], answer: "Respirar" },
  // TECNOLOGÍA
  { q: "¿Qué significa 'www' en Internet?", options: ["World Wide Web", "Wifi World Web", "Web World Wide"], answer: "World Wide Web" },
  { q: "¿Quién creó el teléfono?", options: ["Edison", "Bell", "Tesla"], answer: "Bell" },
  { q: "¿Qué invento hizo Thomas Edison famoso?", options: ["Teléfono", "Bombilla eléctrica", "Radio"], answer: "Bombilla eléctrica" },
  { q: "¿Qué dispositivo se usa para escribir en un ordenador?", options: ["Ratón", "Teclado", "Pantalla"], answer: "Teclado" },
  // LENGUA
  { q: "¿Cuántas vocales hay en español?", options: ["4", "5", "6"], answer: "5" },
  { q: "¿Cuál de estas palabras es un verbo?", options: ["Casa", "Correr", "Azul"], answer: "Correr" },
  { q: "Un sustantivo propio se escribe con...", options: ["Minúscula", "Mayúscula", "Cursiva"], answer: "Mayúscula" },
  { q: "¿Qué signo se pone al final de una pregunta?", options: [".", "!", "?"], answer: "?" },
  { q: "¿Cuántas letras tiene el alfabeto español?", options: ["26", "27", "28"], answer: "27" },
  { q: "¿Qué tipo de palabra es 'rápidamente'?", options: ["Adjetivo", "Adverbio", "Sustantivo"], answer: "Adverbio" },
  { q: "¿Cuál es el plural de 'pez'?", options: ["Pezes", "Peces", "Pezs"], answer: "Peces" },
  // HISTORIA
  { q: "¿Quién pintó la Mona Lisa?", options: ["Picasso", "Da Vinci", "Van Gogh"], answer: "Da Vinci" },
  { q: "¿En qué continente surgieron los dinosaurios?", options: ["Todos", "América", "Asia"], answer: "Todos" },
  { q: "¿Quién descubrió América?", options: ["Magallanes", "Colón", "Elcano"], answer: "Colón" },
  { q: "¿Qué civilización construyó las pirámides?", options: ["Griega", "Romana", "Egipcia"], answer: "Egipcia" },
  { q: "¿En qué año llegó el hombre a la Luna?", options: ["1959", "1969", "1979"], answer: "1969" },
  // MÚSICA Y ARTE
  { q: "¿Cuántas notas musicales hay?", options: ["5", "7", "9"], answer: "7" },
  { q: "¿Qué colores se mezclan para hacer verde?", options: ["Rojo + Azul", "Azul + Amarillo", "Rojo + Amarillo"], answer: "Azul + Amarillo" },
  { q: "¿Qué colores se mezclan para hacer naranja?", options: ["Rojo + Azul", "Azul + Amarillo", "Rojo + Amarillo"], answer: "Rojo + Amarillo" },
  { q: "¿Quién compuso 'Para Elisa'?", options: ["Mozart", "Beethoven", "Bach"], answer: "Beethoven" },
];

// --- RADAR (Visual Discrimination) ---
const DATA_RADAR = [
  { target: "⭐", distractors: ["☀️", "🌙", "☁️", "⚡"], targetCount: 3 },
  { target: "🍎", distractors: ["🍓", "🍅", "🍒", "🌶️"], targetCount: 4 },
  { target: "🐶", distractors: ["🐺", "🐻", "🐱", "🦊"], targetCount: 3 },
  { target: "🌸", distractors: ["🌺", "🌻", "🌷", "🌹"], targetCount: 4 },
  { target: "🔵", distractors: ["🟣", "🟢", "🔴", "⚫"], targetCount: 5 },
  { target: "🐝", distractors: ["🐛", "🦗", "🐞", "🦟"], targetCount: 3 },
  { target: "🚀", distractors: ["✈️", "🛸", "🚁", "🛩️"], targetCount: 4 },
  { target: "🎈", distractors: ["🎁", "🎀", "🧶", "🪀"], targetCount: 3 },
  { target: "🐠", distractors: ["🐟", "🐡", "🦈", "🐬"], targetCount: 4 },
  { target: "🌕", distractors: ["🌑", "🌓", "🌗", "⭕"], targetCount: 3 },
  { target: "🔺", distractors: ["🔻", "🔷", "🔶", "⬛"], targetCount: 5 },
  { target: "🍋", distractors: ["🍊", "🍑", "🥭", "🍐"], targetCount: 4 },
  // Letras confusas (útil para TDAH/dislexia)
  { target: "b", distractors: ["d", "p", "q"], targetCount: 5 },
  { target: "d", distractors: ["b", "p", "q"], targetCount: 4 },
  { target: "p", distractors: ["b", "d", "q"], targetCount: 5 },
  { target: "q", distractors: ["b", "d", "p"], targetCount: 4 },
  // Números confusos
  { target: "6", distractors: ["9", "8", "0"], targetCount: 4 },
  { target: "3", distractors: ["8", "5", "E"], targetCount: 5 },
  { target: "9", distractors: ["6", "0", "8"], targetCount: 3 },
];

// --- CONTAR (Counting grids) ---
const DATA_CONTAR_THEMES = [
  { target: "💎", distractors: ["💫", "☄️", "🌑", "✨"] },
  { target: "🛸", distractors: ["✈️", "🚁", "🚀", "🪁"] },
  { target: "🪐", distractors: ["🌍", "🌙", "☀️", "⭐"] },
  { target: "🐟", distractors: ["🐙", "🦀", "🐚", "🌊"] },
  { target: "🌲", distractors: ["🌻", "🍄", "🪨", "🌾"] },
  { target: "🎈", distractors: ["🎁", "🎀", "🎊", "🎉"] },
  { target: "🐦", distractors: ["🦋", "🐝", "🌸", "🍃"] },
  { target: "🍎", distractors: ["🍐", "🍊", "🍋", "🥝"] },
  { target: "⚽", distractors: ["🏀", "🎾", "🏐", "🥎"] },
  { target: "🌙", distractors: ["⭐", "☀️", "💫", "✨"] },
  { target: "🐱", distractors: ["🐶", "🐰", "🐹", "🐻"] },
  { target: "❤️", distractors: ["💙", "💚", "💛", "💜"] },
];

// --- MEMORIA (Memory Match) ---
const EMOJI_POOL = [
  "🐶","🐱","🦊","🐻","🐯","🦁","🐸","🐵","🐧","🦉","🐙","🐝",
  "🦋","🐢","🐬","🦄","🐘","🐼","🦒","🐍","🦈","🐠","🐞","🦎",
  "🌸","🌻","🌵","🍄","🌈","⭐","🚀","🎸","🎨","🧩","🏀","⚽"
];

// --- COMBO Verdadero/Falso ---
const DATA_COMBO_EXTRA = [
  { q: "V/F: El Sol es una estrella", options: ["Verdadero", "Falso"], answer: "Verdadero" },
  { q: "V/F: Los peces son mamíferos", options: ["Verdadero", "Falso"], answer: "Falso" },
  { q: "V/F: Madrid es la capital de España", options: ["Verdadero", "Falso"], answer: "Verdadero" },
  { q: "V/F: Hay 5 continentes", options: ["Verdadero", "Falso"], answer: "Falso" },
  { q: "V/F: El agua hierve a 100°C", options: ["Verdadero", "Falso"], answer: "Verdadero" },
  { q: "V/F: Los murciélagos son ciegos", options: ["Verdadero", "Falso"], answer: "Falso" },
  { q: "V/F: La ballena azul es el animal más grande", options: ["Verdadero", "Falso"], answer: "Verdadero" },
  { q: "V/F: Un kilómetro tiene 100 metros", options: ["Verdadero", "Falso"], answer: "Falso" },
  { q: "V/F: El diamante es el mineral más duro", options: ["Verdadero", "Falso"], answer: "Verdadero" },
  { q: "V/F: Japón está en Europa", options: ["Verdadero", "Falso"], answer: "Falso" },
  { q: "V/F: Las plantas producen oxígeno", options: ["Verdadero", "Falso"], answer: "Verdadero" },
  { q: "V/F: El Sahara es el desierto más grande", options: ["Verdadero", "Falso"], answer: "Falso" },
  { q: "V/F: La Luna tiene luz propia", options: ["Verdadero", "Falso"], answer: "Falso" },
  { q: "V/F: El corazón bombea sangre", options: ["Verdadero", "Falso"], answer: "Verdadero" },
  { q: "V/F: Los osos polares viven en el Polo Sur", options: ["Verdadero", "Falso"], answer: "Falso" },
  { q: "V/F: El sonido viaja más rápido que la luz", options: ["Verdadero", "Falso"], answer: "Falso" },
  { q: "V/F: España tiene monarquía", options: ["Verdadero", "Falso"], answer: "Verdadero" },
  { q: "V/F: La Tierra es plana", options: ["Verdadero", "Falso"], answer: "Falso" },
  { q: "V/F: El ADN tiene forma de doble hélice", options: ["Verdadero", "Falso"], answer: "Verdadero" },
  { q: "V/F: Los pingüinos pueden volar", options: ["Verdadero", "Falso"], answer: "Falso" },
];

// ============================================================
// ADHD SPECIFIC COGNITIVE TRAINING POOLS
// ============================================================

// --- STROOP (Selective Attention) ---
const DATA_STROOP_WORDS = ["ROJO", "AZUL", "VERDE", "AMARILLO", "BLANCO", "NEGRO"];
const DATA_STROOP_COLORS = {
  "ROJO": "#ef4444",
  "AZUL": "#3b82f6",
  "VERDE": "#22c55e",
  "AMARILLO": "#eab308",
  "BLANCO": "#ffffff",
  "NEGRO": "#1e293b"
};

// --- GO NO-GO (Inhibitory Control) ---
const DATA_GONOGO_THEMES = [
  { go: "🚀", nogo: "☄️", desc: "Pulsa rápido los cohetes. ¡NO toques los meteoritos!" },
  { go: "🟢", nogo: "🔴", desc: "Pulsa el verde. ¡Esquiva el rojo!" },
  { go: "🐶", nogo: "🐺", desc: "Acaricia al perro. ¡Cuidado con el lobo!" },
  { go: "☀️", nogo: "⚡", desc: "Atrapa soles. ¡Evita los rayos!" },
];

// --- SECUENCIA (Working Memory / N-back) ---
// We generate sequences procedurally, using a simple 2x2 or 3x3 grid of planets.
const DATA_SECUENCIA_ICONS = ["🪐", "🌍", "🌕", "☀️", "☄️", "🚀"];

// ============================================================
// PROCEDURAL GENERATORS (infinite variety)
// ============================================================

const generateProceduralMath = () => {
  const ops = [
    () => { const a = randInt(2,20); const b = randInt(2,20); return { q: `${a} + ${b}`, a: `${a+b}` }; },
    () => { const a = randInt(10,50); const b = randInt(2, a); return { q: `${a} - ${b}`, a: `${a-b}` }; },
    () => { const a = randInt(2,12); const b = randInt(2,12); return { q: `${a} × ${b}`, a: `${a*b}` }; },
    () => { const b = randInt(2,12); const result = randInt(2,12); const a = b * result; return { q: `${a} ÷ ${b}`, a: `${result}` }; },
  ];
  const pairs = [];
  const usedOps = shuffleArray([...ops]).slice(0, 3);
  for (const op of usedOps) pairs.push(op());
  return { type: 'Mates (auto)', pairs };
};

const generateProceduralSequence = () => {
  const templates = [
    () => { const start = randInt(1, 50); const step = getRandomElement([2, 3, 5, 10]); return { desc: `Ordena de menor a mayor`, steps: [start, start+step, start+step*2, start+step*3].map(String) }; },
    () => { const start = randInt(50, 200); const step = getRandomElement([7, 11, 13, 15]); return { desc: `Ordena de menor a mayor`, steps: [start, start+step, start+step*2, start+step*3].map(String) }; },
    () => { const base = randInt(2, 5); return { desc: `Ordena de menor a mayor`, steps: [base, base*2, base*4, base*8].map(String) }; },
  ];
  const tmpl = getRandomElement(templates)();
  return { desc: tmpl.desc, steps: shuffleArray(tmpl.steps), correctOrder: tmpl.steps };
};

// ============================================================
// UTILITY FUNCTIONS
// ============================================================

const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const getRandomElement = (arr) => arr[Math.floor(Math.random() * arr.length)];

const shuffleArray = (array) => {
  const newArr = [...array];
  for (let i = newArr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArr[i], newArr[j]] = [newArr[j], newArr[i]];
  }
  return newArr;
};

// ============================================================
// CHALLENGE GENERATORS
// ============================================================

export const generateEmparejar = () => {
  const useProcedural = Math.random() < 0.25;
  const dataset = useProcedural ? generateProceduralMath() : getRandomElement(DATA_EMPAREJAR);
  const selectedPairs = shuffleArray(dataset.pairs).slice(0, 3);
  return {
    id: Date.now() + Math.random(),
    type: 'emparejar',
    desc: `Empareja correctamente (${dataset.type})`,
    data: selectedPairs
  };
};

export const generateOrdenar = () => {
  const useProcedural = Math.random() < 0.2;
  if (useProcedural) {
    const proc = generateProceduralSequence();
    if (proc.steps.join() === proc.correctOrder.join()) proc.steps.reverse();
    return { id: Date.now() + Math.random(), type: 'ordenar', desc: proc.desc, correctOrder: proc.correctOrder, initialSteps: proc.steps };
  }
  const dataset = getRandomElement(DATA_ORDENAR);
  const shuffledSteps = shuffleArray(dataset.steps);
  if (shuffledSteps.join() === dataset.steps.join()) shuffledSteps.reverse();
  return { id: Date.now() + Math.random(), type: 'ordenar', desc: dataset.desc, correctOrder: dataset.steps, initialSteps: shuffledSteps };
};

export const generatePregunta = () => {
  const dataset = getRandomElement(DATA_PREGUNTA);
  return { id: Date.now() + Math.random(), type: 'pregunta', desc: "Elige la respuesta correcta", question: dataset.q, options: shuffleArray(dataset.options), answer: dataset.answer };
};

export const generateRadar = () => {
  const dataset = getRandomElement(DATA_RADAR);
  const totalItems = 16;
  let items = [];
  for (let i = 0; i < dataset.targetCount; i++) items.push({ id: `t-${i}`, icon: dataset.target, isTarget: true });
  for (let i = 0; i < (totalItems - dataset.targetCount); i++) items.push({ id: `d-${i}`, icon: getRandomElement(dataset.distractors), isTarget: false });
  return { id: Date.now() + Math.random(), type: 'radar', desc: `Radar de atención: Encuentra todos los "${dataset.target}"`, targetCount: dataset.targetCount, grid: shuffleArray(items) };
};

export const generateCombo = () => {
  const allQuestions = [...DATA_PREGUNTA, ...DATA_COMBO_EXTRA];
  const questions = shuffleArray(allQuestions).slice(0, 3).map(d => ({ question: d.q, options: shuffleArray(d.options), answer: d.answer }));
  return { id: Date.now() + Math.random(), type: 'combo', desc: "Combo Flash: Responde rápido", questions };
};

export const generateMemoria = () => {
  const selectedEmojis = shuffleArray(EMOJI_POOL).slice(0, 3);
  const deck = [...selectedEmojis, ...selectedEmojis];
  const items = shuffleArray(deck).map((icon, idx) => ({ id: `card-${idx}`, icon }));
  return { id: Date.now() + Math.random(), type: 'memoria', desc: "Memoria: Encuentra las parejas", deck: items, pairCount: 3 };
};

export const generateContar = () => {
  const theme = getRandomElement(DATA_CONTAR_THEMES);
  const targetCount = randInt(4, 7);
  let grid = [];
  for (let i = 0; i < targetCount; i++) grid.push({ icon: theme.target, isTarget: true });
  for (let i = 0; i < (16 - targetCount); i++) grid.push({ icon: getRandomElement(theme.distractors), isTarget: false });
  const fakeOptions = [targetCount - 2, targetCount - 1, targetCount, targetCount + 1, targetCount + 2];
  const wrongOptions = fakeOptions.filter(x => x !== targetCount && x > 0);
  const finalOptions = shuffleArray([targetCount, ...shuffleArray(wrongOptions).slice(0, 2)]);
  return { id: Date.now() + Math.random(), type: 'contar', desc: `¿Cuántos ${theme.target} hay en pantalla?`, grid: shuffleArray(grid), answer: targetCount, options: finalOptions };
};

export const generateGoNoGo = () => {
  const theme = getRandomElement(DATA_GONOGO_THEMES);
  const sequenceLength = 12; // Modest length so it doesn't take forever, but enough to trigger impulses
  const sequence = [];
  // Ensure about 25-30% of items are No-Go targets
  for (let i = 0; i < sequenceLength; i++) {
    const isNoGo = Math.random() < 0.25;
    sequence.push({ id: `item-${i}`, icon: isNoGo ? theme.nogo : theme.go, isNoGo });
  }
  // Ensure the explicitly first element is a GO to establish the pattern
  sequence[0] = { id: `item-0`, icon: theme.go, isNoGo: false };
  
  return { id: Date.now() + Math.random(), type: 'gonogo', desc: theme.desc, sequence };
};

export const generateStroop = () => {
  const word = getRandomElement(DATA_STROOP_WORDS);
  let colorName = word;
  // Guarantee a conflict (word != color)
  while (colorName === word) {
    colorName = getRandomElement(DATA_STROOP_WORDS);
  }
  
  const hexColor = DATA_STROOP_COLORS[colorName];
  
  // Options: The actual color name, the word itself (distractor), and a random third.
  const distractors = DATA_STROOP_WORDS.filter(w => w !== colorName && w !== word);
  const options = shuffleArray([colorName, word, getRandomElement(distractors)]);

  return { 
    id: Date.now() + Math.random(), 
    type: 'stroop', 
    desc: "Suprime el instinto: ¿De qué COLOR está PINTADA la palabra?", 
    word, 
    hexColor,
    options,
    answer: colorName 
  };
};

export const generateSecuencia = () => {
  const gridIcons = shuffleArray(DATA_SECUENCIA_ICONS).slice(0, 4); // 2x2 grid of buttons
  const sequenceLength = randInt(3, 4); // Start easy
  const sequence = [];
  
  for (let i = 0; i < sequenceLength; i++) {
    sequence.push(getRandomElement(gridIcons));
  }
  
  return {
    id: Date.now() + Math.random(),
    type: 'secuencia',
    desc: "Secuencia Estelar: Repite el patrón en el mismo orden",
    grid: gridIcons,
    sequence
  };
};

// ============================================================
// MISSION CONSTRUCTOR
// ============================================================

const MISSION_NAMES = [
  "Exploración espacial", "Recolección de cristales", "Mantenimiento de la base",
  "Patrulla estelar", "Análisis de nebulosa", "Rescate de satélite",
  "Cartografía lunar", "Misión diplomática", "Rastreo de cometas",
  "Calibración del telescopio", "Defensa de asteroides", "Expedición a Marte",
  "Reconocimiento orbital", "Búsqueda de señales", "Revisión del casco",
  "Reabastecimiento de oxígeno", "Estudio de auroras", "Navegación interestelar"
];

export const generateMission = (length = 'normal') => {
  const titleStr = getRandomElement(MISSION_NAMES);
  const pool = [generateEmparejar, generateOrdenar, generatePregunta, generateRadar, generateCombo, generateMemoria, generateContar, generateGoNoGo, generateStroop, generateSecuencia];
  
  let count = 7; // normal
  if (length === 'short') count = 3;
  if (length === 'long') count = 15;

  // Since count can be larger than pool size (15 > 7), we sample with replacement
  const challenges = [];
  // Ensure we at least see every type once if normal or long
  if (count >= pool.length) {
    const shuffledPool = shuffleArray(pool);
    challenges.push(...shuffledPool.map(fn => fn()));
    count -= pool.length;
  }
  
  // Fill the rest randomly
  for (let i = 0; i < count; i++) {
    const fn = getRandomElement(pool);
    challenges.push(fn());
  }
  
  // Final shuffle of the constructed challenge list
  const finalChallenges = shuffleArray(challenges);

  return { title: `Misión: ${titleStr}`, challenges: finalChallenges };
};
