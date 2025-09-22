<template>
  <div v-if="receta">
    <h2>{{ receta.title }}</h2>
    <p><strong>Categoría:</strong> {{ receta.category }}</p>
    <p><strong>Autor:</strong> <router-link :to="{ name: 'PerfilAutor', params: { nombre: receta.author } }">{{ receta.author }}</router-link></p>
    <h3>Ingredientes</h3>
    <ul>
      <li v-for="ing in receta.ingredients" :key="ing">{{ ing }}</li>
    </ul>
    <h3>Preparación</h3>
    <p>{{ receta.steps }}</p>
    <router-link to="/">Volver al inicio</router-link>
  </div>
  <div v-else>
    <p>Receta no encontrada para el id: {{ id }}</p>
    <router-link to="/">Volver</router-link>
  </div>
</template>

<script>
import recipes from '../data/recipes'
export default {
  name: 'DetalleReceta',
  props: ['id'],
  computed: {
    receta() {
      const idNum = Number(this.id)
      return recipes.find(r => r.id === idNum)
    }
  }
}
</script>
