<template>
  <div>
    <h3>Postres</h3>
    <ul>
      <li v-for="r in postres" :key="r.id">
        <router-link :to="{ name: 'DetalleReceta', params: { id: r.id } }">{{ r.title }}</router-link>
      </li>
    </ul>
  </div>
</template>

<script>
import recipes from '../../data/recipes'
export default {
  name: 'Postres',
  computed: {
    postres() {
      return recipes.filter(r => r.category === 'postres')
    }
  }
}
</script>
