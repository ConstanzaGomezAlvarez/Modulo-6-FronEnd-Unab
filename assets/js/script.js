const { createApp } = Vue;

createApp({
  name: "AppPersonajes",
  data() {
    return {
      busqueda: "",
      criterioOrden: "nombre",
      direccionOrden: "asc",
      personajes: [
        { id: 1, nombre: "Pikachu", descripcion: "Ratón eléctrico con mejillas chispeantes y gran corazón." },
        { id: 2, nombre: "Kakuna", descripcion: "Crisálida paciente; el silencio antes de la evolución." },
        { id: 3, nombre: "Beedrill", descripcion: "Avispa veloz con aguijones dobles; defensa del panal." },
        { id: 4, nombre: "Metapod", descripcion: "Caparazón duro; la calma que precede al vuelo." },
        { id: 5, nombre: "Rattata", descripcion: "Roedor inquieto, siempre alerta y con hambre." }
      ]
    };
  },
  computed: {
    personajesFiltrados() {
      const q = this.normalizar(this.busqueda);
      if (!q) return this.personajes;
      return this.personajes.filter(p => {
        const nombre = this.normalizar(p.nombre);
        const desc = this.normalizar(p.descripcion);
        return nombre.includes(q) || desc.includes(q);
      });
    },
    personajesFiltradosOrdenados() {
      const copia = [...this.personajesFiltrados];
      const key = this.criterioOrden;
      const dir = this.direccionOrden === "asc" ? 1 : -1;
      return copia.sort((a, b) => {
        const A = a[key];
        const B = b[key];
        if (typeof A === "string" && typeof B === "string") {
          return A.localeCompare(B, 'es', { sensitivity: 'base' }) * dir;
        }
        if (A < B) return -1 * dir;
        if (A > B) return 1 * dir;
        return 0;
      });
    }
  },
  methods: {
    normalizar(txt) {
      return (txt || "")
        .toString()
        .normalize("NFD")
        .replace(/\p{Diacritic}/gu, "")
        .toLowerCase()
        .trim();
    },
    limpiarBusqueda() {
      this.busqueda = "";
      this.criterioOrden = "nombre";
      this.direccionOrden = "asc";
    }
  }
}).mount("#app");
