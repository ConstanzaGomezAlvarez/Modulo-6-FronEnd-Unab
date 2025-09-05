<template>
  <section class="card">
    <h2>1) Tipo de estudios (radio)</h2>
    <fieldset class="group">
      <legend>¿Qué tipo de estudios tienes?</legend>

      <div class="options">
        <label v-for="op in opcionesEstudios" :key="op.valor" class="option">
          <input type="radio" name="estudios" :value="op.valor" v-model="localValue" />
          {{ op.etiqueta }}
        </label>
      </div>
    </fieldset>

    <div class="result">
      Seleccionaste: <strong>{{ etiquetaSeleccionada }}</strong>
    </div>
  </section>
</template>

<script setup>
import { computed, ref, watch } from "vue";

const props = defineProps({
  modelValue: { type: String, required: true }
});
const emit = defineEmits(["update:modelValue"]);

const localValue = ref(props.modelValue);
watch(localValue, (val) => emit("update:modelValue", val));
watch(() => props.modelValue, (val) => (localValue.value = val));

const opcionesEstudios = [
  { valor: "secundarios", etiqueta: "Estudios secundarios" },
  { valor: "tecnicos", etiqueta: "Estudios técnicos" },
  { valor: "universitarios", etiqueta: "Estudios universitarios" },
  { valor: "postgrado", etiqueta: "Postgrado" }
];

const etiquetaSeleccionada = computed(() => {
  const op = opcionesEstudios.find((o) => o.valor === localValue.value);
  return op ? op.etiqueta : "—";
});
</script>
