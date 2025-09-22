<template>
  <div>
    <h3>Bebidas</h3>
    <ul>
      <li v-for="r in bebidas" :key="r.id">
        <router-link :to="{ name: 'DetalleReceta', params: { id: r.id } }">{{ r.title }}</router-link>
      </li>
    </ul>
  </div>
</template>

<script>
import recipes from '../../data/recipes'
export default {
  name: 'Bebidas',
  computed: {
    bebidas() {
      return recipes.filter(r => r.category === 'bebidas')
    }
  }
}
</script>
