<template>
  <div id="app">
    <Navbar />
    <main class="container">
      <transition name="fade" mode="out-in">
        <router-view />
      </transition>
    </main>
  </div>
</template>

<script>
import Navbar from './components/Navbar.vue'
export default {
  name: 'App',
  components: { Navbar }
}
</script>

<style>
/* Diseño simple y transición */
body { font-family: Arial, Helvetica, sans-serif; margin:0; padding:0; background:#f7f7f7; }
#app .container { padding: 20px; max-width: 960px; margin: 0 auto; background: #fff; min-height: 70vh; box-shadow: 0 2px 8px rgba(0,0,0,0.06); border-radius:8px; margin-top:20px;}
.fade-enter-active, .fade-leave-active { transition: opacity 300ms ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
a { color: #42b983; text-decoration:none; }
</style>
