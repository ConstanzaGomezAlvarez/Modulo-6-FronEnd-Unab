# Proyecto: Plataforma de Recetas (Vue + Vue Router)

## Resumen
Este proyecto es una **implementación completa** del enunciado "Manejo de rutas en Vue" (M6AE5 - ABPRO5). Contiene configuración de Vue 3 con Vue Router, rutas dinámicas, props en rutas, rutas anidadas, navegación con `<router-link>`, y una transición sencilla entre vistas.

## Estructura principal
- `public/index.html` - punto de montaje.
- `src/main.js` - bootstrap de Vue.
- `src/router/index.js` - definición de rutas (incluye rutas dinámicas y anidadas).
- `src/App.vue` - layout principal + transición entre rutas.
- `src/components/Navbar.vue` - navegación principal usando `<router-link>`.
- `src/views/` - componentes para cada ruta:
  - `Inicio.vue` (componente `Inicio`)
  - `Categorias.vue` (componente `Categorias` con rutas hijas)
  - `DetalleReceta.vue` (ruta dinámica `/receta/:id`, recibe `id` como prop)
  - `PerfilAutor.vue` (ruta dinámica `/autor/:nombre`, recibe `nombre` como prop)
  - `views/subcategories/Postres.vue` y `views/subcategories/Bebidas.vue` (rutas anidadas)
- `src/data/recipes.js` - datos de ejemplo.

## Requerimientos cubiertos
- Configuración de Vue Router: `src/router/index.js`.
- Rutas definidas: `/`, `/categorias`, `/receta/:id`, `/autor/:nombre`.
- Alias/redirección: `/inicio` mapea a `/` mediante `alias`.
- Navegación con `<router-link>`: `src/components/Navbar.vue`.
- Rutas anidadas: `/categorias/postres` y `/categorias/bebidas`.
- Props en rutas dinámicas: `props: true` en `/receta/:id` y `/autor/:nombre`.
- Animación en cambio de rutas: `<transition name="fade" mode="out-in">` en `App.vue`.

## Cómo ejecutar (local)
1. Tener Node.js y npm instalados.
2. Desde la carpeta del proyecto:
   ```bash
   npm install
   npm run serve
   ```
3. Abrir en el navegador `http://localhost:8080` (o el puerto que indique npm).

## Notas
- El proyecto está pensado para usarse con **Vue CLI** (por eso se incluyen `@vue/cli-service` en devDependencies).
- Los datos están en `src/data/recipes.js` y son fácilmente ampliables.
- Si prefieres que transforme este proyecto a Vite en vez de Vue CLI, dímelo y lo preparo.

---

### ¿Qué entregué?
- Proyecto completo listo para `npm install` y `npm run serve`.
- Código organizado y comentado para facilitar su lectura y modificación.
