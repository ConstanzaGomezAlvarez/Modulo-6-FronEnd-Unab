<template>
  <nav class="navbar">
    <h1 class="brand">Recetario</h1>
    <ul>
      <li><router-link to="/" exact-active-class="active">Inicio</router-link></li>
      <li><router-link to="/categorias" active-class="active">Categorías</router-link></li>
      <li><router-link :to="{ name: 'Postres' }" active-class="active">Postres</router-link></li>
      <li><router-link :to="{ name: 'Bebidas' }" active-class="active">Bebidas</router-link></li>
    </ul>
  </nav>
</template>

<script>
export default {
  name: 'Navbar'
}
</script>

<style scoped>
.navbar { display:flex; justify-content:space-between; align-items:center; padding: 12px 16px; background: linear-gradient(90deg,#ffffff,#f0f0f0); border-radius:8px;}
.brand { margin:0; font-size:1.2rem; color:#333;}
ul { list-style:none; display:flex; gap:12px; margin:0; padding:0;}
li { }
.active { font-weight:700; color: #42b983; }
</style>
