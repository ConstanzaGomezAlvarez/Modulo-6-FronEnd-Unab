<template>
  <section class="card">
    <h2>2) Día de la semana (select)</h2>
    <select v-model="localValue" class="select">
      <option disabled value="">Selecciona un día</option>
      <option v-for="d in diasSemana" :key="d.valor" :value="d.valor">
        {{ d.etiqueta }}
      </option>
    </select>

    <div class="result">
      Día seleccionado: <strong>{{ localValue ? capitalizar(localValue) : "—" }}</strong>
    </div>
  </section>
</template>

<script setup>
import { ref, watch } from "vue";

const props = defineProps({
  modelValue: { type: String, required: true }
});
const emit = defineEmits(["update:modelValue"]);

const localValue = ref(props.modelValue);
watch(localValue, (val) => emit("update:modelValue", val));
watch(() => props.modelValue, (val) => (localValue.value = val));

const diasSemana = [
  { valor: "lunes", etiqueta: "Lunes" },
  { valor: "martes", etiqueta: "Martes" },
  { valor: "miercoles", etiqueta: "Miércoles" },
  { valor: "jueves", etiqueta: "Jueves" },
  { valor: "viernes", etiqueta: "Viernes" },
  { valor: "sabado", etiqueta: "Sábado" },
  { valor: "domingo", etiqueta: "Domingo" }
];

function capitalizar(t) {
  return t.charAt(0).toUpperCase() + t.slice(1);
}
</script>
