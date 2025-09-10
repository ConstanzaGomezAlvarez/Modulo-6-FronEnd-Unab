# M6AE4 - Manejo de Eventos en VUE
Proyecto entregable para la actividad M6AE4 - ABP4 (lista de pokemones con buscador).

**Basado en la actividad original**: M6AE4 - ABP4 (Manejo de Eventos en VUE). Archivo de la actividad incluido en la entrega. fileciteturn0file0

## Estructura del proyecto
```
M6AE4-ABP4-ConstanzaGomez/
├─ index.html
├─ assets/
│  ├─ css/
│  │   └─ style.css
│  ├─ js/
│  │   └─ script.js
│  └─ data/
│      └─ pokemones.json
└─ README.md
```

## Cómo usar / ejecutar
1. Descargar y descomprimir el proyecto.
2. Opción 1 (recomendado): servir con un servidor estático para evitar restricciones CORS:
   - Desde la carpeta del proyecto, ejecutar (Python 3):
     ```
     python -m http.server 8000
     ```
     Luego abrir `http://localhost:8000` en el navegador.
3. Opción 2 (abrir directamente): abrir `index.html` en el navegador. *Nota:* si el navegador bloquea la lectura de `assets/data/pokemones.json` por CORS, la aplicación utiliza un conjunto de datos embebido como fallback.

## Requerimientos implementados
- Mostrar input para buscar pokémon por nombre.
- Lista de pokémons proveniente de `assets/data/pokemones.json`.
- Uso de **métodos** para validar formularios (`validateSearch`, `onSubmit`, `onInput`).
- Uso de **Bootstrap** para el diseño y componentes (cards y modal).
- Si no existen pokémons según la búsqueda, se muestra el mensaje: *"El pokemon que desea buscar no existe."*
- Eventos Vue utilizados: `@submit.prevent`, `@input`, `@click` y uso de `mounted()` para cargar data.
- Validación con mensajes de error para entradas vacías o caracteres no permitidos.

## Funcionalidades extra (demostradas)
- Botón "Ver" que abre un modal con el detalle del pokémon (uso de evento `@click` y manipulación del modal de Bootstrap).
- Botón "Seleccionar" que muestra un mensaje visual en el modal para demostrar manejo de eventos adicionales.
- Fallback de datos embebidos para que la app funcione si `fetch` falla.

## Archivos clave (resumen)
- **index.html**: plantilla principal, carga de Bootstrap y Vue via CDN, marcado HTML y modal.
- **assets/js/script.js**: lógica de Vue (data, computed, methods, lifecycle).
- **assets/data/pokemones.json**: contiene la data solicitada en la actividad.
- **assets/css/style.css**: estilos visuales y responsivos.

## Mejoras recientes
- Accesibilidad mejorada: roles ARIA, mensajes visuales y mejor contraste en alertas.
- Mejoras visuales: efectos hover en tarjetas y botones, responsividad personalizada.
- Código más robusto: validación de datos, manejo de errores visual y rutas corregidas.

## Notas finales / recomendaciones
- Si deseas convertir esto en un proyecto con SFC (Single File Components) y Vite, puedo prepararte la versión con `npm init vite@latest` y componentes `.vue`. Dime si prefieres esa alternativa.
- Si quieres que agregue imágenes o más información (tipos, sprites), puedo ampliar la data y la UI.

¿Necesitas que modifique algo más (nombres, estilos, estructura)? Dímelo y lo actualizo.
