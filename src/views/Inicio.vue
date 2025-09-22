<template>
  <section>
    <h2>Inicio</h2>
    <p>Bienvenido a la plataforma de recetas. Explora categorías o busca recetas por ID.</p>
    <h3>Recetas destacadas</h3>
    <ul>
      <li v-for="r in featured" :key="r.id">
        <router-link :to="{ name: 'DetalleReceta', params: { id: r.id } }">{{ r.title }}</router-link>
        — <router-link :to="{ name: 'PerfilAutor', params: { nombre: r.author } }">Autor: {{ r.author }}</router-link>
      </li>
    </ul>

    <hr />

    <div>
      <label>Ver receta por ID:</label>
      <input type="number" v-model.number="searchId" min="1" />
      <router-link :to="{ name: 'DetalleReceta', params: { id: searchId } }">Ir a receta</router-link>
    </div>
  </section>
</template>

<script>
import recipes from '../data/recipes'
export default {
  name: 'Inicio',
  data() {
    return { featured: recipes.slice(0,3), searchId: 1 }
  }
}
</script>
