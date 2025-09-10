const { createApp } = Vue;

createApp({
  data() {
    return {
      pokemones: [],
      searchTerm: '',
      errors: {},
      selected: {}
    }
  },
  computed: {
    filteredPokemons() {
      const term = this.searchTerm.trim().toLowerCase();
      if(!term) return this.pokemones;
      return this.pokemones.filter(p => p.nombre.toLowerCase().includes(term));
    }
  },
  methods: {
    async loadData() {
      try {
        const res = await fetch('assets/data/pokemones.json');
        const json = await res.json();
        if (Array.isArray(json) && json[0] && json[0].pokemones) {
          this.pokemones = json[0].pokemones;
        } else if (json.pokemones) {
          this.pokemones = json.pokemones;
        } else {
          throw new Error('Formato inesperado');
        }
      } catch (e) {
        console.warn('No se pudo cargar assets/data/pokemones.json — usando datos embebidos', e);
        this.errors.data = 'No se pudo cargar la base de datos de pokémon. Se usan datos de ejemplo.';
        this.pokemones = [
          { "id": "1", "nombre": "pikachu" },
          { "id": "2", "nombre": "kakuna" },
          { "id": "3", "nombre": "beedrill" },
          { "id": "4", "nombre": "metapod" },
          { "id": "5", "nombre": "rattata" }
        ];
      }
    },
    validateSearch() {
      this.errors.search = undefined;
      const term = this.normalize(this.searchTerm.trim());
      if (!term) {
        this.errors.search = 'Ingresa el nombre de un pokémon para buscar.';
        return false;
      }
      if (!/^[a-zA-ZáéíóúüñÁÉÍÓÚÜÑ\s-]+$/.test(term)) {
        this.errors.search = 'El nombre solo debe contener letras y espacios.';
        return false;
      }
      return true;
    },
    onSubmit() {
      if(!this.validateSearch()) return;
      // No es necesario hacer nada más porque filteredPokemons ya se actualiza.
    },
    onInput() {
      // Validación en tiempo real: quitar error si ya cumple
      if (this.errors.search) this.validateSearch();
    },
    reset() {
      this.searchTerm = '';
      this.errors = {};
    },
    viewPokemon(poke) {
      this.selected = { ...poke, mensaje: undefined };
      const modalElement = document.getElementById('pokemonModal');
      if (modalElement) {
        const modal = new bootstrap.Modal(modalElement);
        modal.show();
      } else {
        this.errors.data = 'No se pudo mostrar el modal.';
      }
    },
    selectPokemon(poke) {
      // Unifica la lógica: muestra mensaje visual en el modal
      this.selected = { ...poke, mensaje: `Has seleccionado: ${poke.nombre} (ID: ${poke.id})` };
      const modalElement = document.getElementById('pokemonModal');
      if (modalElement) {
        const modal = new bootstrap.Modal(modalElement);
        modal.show();
      } else {
        this.errors.data = 'No se pudo mostrar el modal.';
      }
    },
    normalize(str) {
      // Normaliza tildes y mayúsculas
      return str.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    }
  },
  mounted() {
    this.loadData();
  }
}).mount('#app');
