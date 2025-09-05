<template>
  <main class="container">
    <header class="header">
      <h1>Binding de formularios con Vue</h1>
      <p class="subtitle">Actividad M6AE3 - ABP3</p>
    </header>

    <EstudiosForm v-model="estudios" />

    <DiaForm v-model="dia" />

    <section class="toolbar">
      <button class="btn" @click="restablecer">Restablecer</button>
    </section>

    <footer class="footer">
      <p>Hecho con Vue 3 · v-model en componentes · Proyecto con Vite</p>
    </footer>
  </main>
</template>

<script setup>
import { ref } from "vue";
import EstudiosForm from "./components/EstudiosForm.vue";
import DiaForm from "./components/DiaForm.vue";

const estudios = ref("universitarios");
const dia = ref("");

function restablecer() {
  estudios.value = "universitarios";
  dia.value = "";
}
</script>
