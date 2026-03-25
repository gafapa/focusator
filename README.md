# Focus Quest

Focus Quest es una herramienta educativa y de entrenamiento cognitivo enfocada en la accesibilidad, especialmente diseñada siguiendo principios de usabilidad para personas con **TDAH (Trastorno por Déficit de Atención e Hiperactividad)**.

A través de una serie de misiones y micro-retos generados proceduralmente, el usuario entrena funciones ejecutivas clave como:
- **Control Inhibitorio** (Retos Go/No-Go)
- **Atención Selectiva y Flexibilidad Cognitiva** (Efecto Stroop)
- **Memoria de Trabajo** (Retos de Secuencia Espacial y Emparejamiento)
- **Discriminación Visual** (Radar de Atención y Conteo)

## Características de Diseño (Neurodivergent-Friendly)
- **Diseño sin Scroll Constricto (App-like):** La interfaz está bloqueada a 100vh para evitar la fatiga visual, pero los flujos largos scrollan internamente de formas controladas y focalizadas.
- **Tipografía y Contenedores Fluidos:** Uso de `clamp()` y flexbox para garantizar la máxima legibilidad y adaptación a pantallas móviles y de escritorio sin comprometer el espacio y el diseño holgado.
- **Fallos "Sanos" (Gentle Failure):** Fallar un reto no emite sonidos estridentes ni penaliza. Simplemente reduce la opacidad del error, permitiendo al usuario reintentar sin aumentar la frustración.
- **Micro-Retroalimentación Inmediata:** Respuestas táctiles inmediatas y consistentes al pulsar para asegurar al cerebro que la acción ha sido procesada.
- **Barra de Navegación Abajo:** Posicionamiento unificado inferior para dar confianza y un marco físico estático al jugador.

## Tecnologías Utilizadas
- **React.js** (Vite)
- **CSS3 Vanilla** (Sistema de Diseño Stitch / Cosmic Clarity)
- **LocalStorage** (Persistencia local de estadísticas de usuario)

## Despliegue en GitHub Pages / Servidor Estático
Este proyecto está configurado para exportarse como una SPA. El archivo `vite.config.js` está parcheado con `base: './'` para evitar errores 404.

```bash
npm install
npm run build
```
