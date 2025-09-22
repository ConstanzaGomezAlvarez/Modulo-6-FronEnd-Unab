<template>
  <div>
    <h2>Perfil de {{ nombre }}</h2>
    <p>Recetas del autor:</p>
    <ul>
      <li v-for="r in autorRecetas" :key="r.id">
        <router-link :to="{ name: 'DetalleReceta', params: { id: r.id } }">{{ r.title }}</router-link>
      </li>
    </ul>
    <router-link to="/">Volver</router-link>
  </div>
</template>

<script>
import recipes from '../data/recipes'
export default {
  name: 'PerfilAutor',
  props: ['nombre'],
  computed: {
    autorRecetas() {
      if (!this.nombre) return []
      return recipes.filter(r => r.author.toLowerCase() === (this.nombre || '').toLowerCase())
    }
  }
}
</script>
