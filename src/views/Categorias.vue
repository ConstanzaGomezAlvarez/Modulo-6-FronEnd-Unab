<template>
  <section>
    <h2>Categorías</h2>
    <p>Selecciona una subcategoría para ver recetas filtradas.</p>
    <nav class="subnav">
      <router-link to="/categorias/postres">Postres</router-link> |
      <router-link to="/categorias/bebidas">Bebidas</router-link>
    </nav>

    <div class="subview">
      <router-view />
    </div>
  </section>
</template>

<script>
export default { name: 'Categorias' }
</script>

<style scoped>
.subnav { margin: 12px 0; }
.subview { margin-top:16px; padding:12px; background:#fafafa; border-radius:6px; }
</style>
