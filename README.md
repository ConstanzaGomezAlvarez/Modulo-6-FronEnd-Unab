# M6AE2 - ABP2 · Templates y Rendering en Vue

Este proyecto implementa la actividad **Templates y rendering en Vue**. Se muestra una **lista de personajes ficticios** (id, nombre, descripción) haciendo uso de Vue 3, su sintaxis de **templates** y **directivas** (`v-for`, `v-if`, `v-model`).

## Estructura del proyecto

```
M6AE2-ABP2-vue-personajes/
├── index.html                # HTML principal con el punto de montaje de Vue
├── assets/
│   ├── css/
│   │   └── styles.css        # Estilos modernos y responsivos
│   └── js/
│       └── app.js            # Lógica Vue 3: datos, filtros, orden y rendering
```

## Cómo ejecutar

No requiere instalación ni servidor. Simplemente abre **index.html** en tu navegador.
Opcionalmente puedes servirlo con un servidor estático (por ejemplo, VS Code Live Server).

## Características implementadas

- Datos definidos en un **objeto de Vue** (`data()`), con un **arreglo** `personajes`.
- Render de la lista con **`v-for`** y llave **`:key`** por `id`.
- Barra de **búsqueda** con **`v-model`** que filtra por nombre o descripción.
- **Ordenamiento** por `nombre` o `id`, ascendente o descendente.
- Estados vacíos con **`v-if` / `v-else`** y botón para **limpiar** filtros.
- Estilos **responsivos** y accesibles (semántica, `aria-*`, contraste).
- Organización clara y listas para entregar en **.zip**.

## Cumplimiento con la guía

- Uso de **Vue y sus directivas** para el despliegue de variables y valores.
- **Estructura Vue** clara en `index.html` + `app.js`.
- **Arreglo** `personajes` con (nombre, descripción) y **recorrido** con `v-for`.
- Datos **definidos en un objeto** del componente raíz.

## Licencia

Uso académico/educativo.
