
const { createApp } = Vue;

createApp({
  data() {
    return {
      users: [],
      newUser: { nombre: '', apellido: '', fechaNacimiento: '' },
      editIndex: null,
      alert: { type: '', message: '' }
    };
  },
  created() {
    const saved = localStorage.getItem('users');
    if (saved) {
      try {
        this.users = JSON.parse(saved);
      } catch (e) {
        console.error("Error leyendo localStorage:", e);
      }
    } else {
      this.users = [
        { nombre: 'María', apellido: 'González', fechaNacimiento: '1995-06-21' },
        { nombre: 'Juan', apellido: 'Pérez', fechaNacimiento: '1989-11-02' },
        { nombre: 'Constanza', apellido: 'Gómez', fechaNacimiento: '1998-03-14' }
      ];
      this.saveUsers();
    }
  },
  methods: {
    saveUsers() {
      localStorage.setItem('users', JSON.stringify(this.users));
    },
    formatDate(dateString) {
      if (!dateString) return '-';
      try {
        const d = new Date(dateString + 'T00:00:00');
        return d.toLocaleDateString('es-CL', { year: 'numeric', month: 'long', day: '2-digit' });
      } catch (e) {
        return dateString;
      }
    },
    calculateAge(dateString) {
      if (!dateString) return '-';
      const today = new Date();
      const birth = new Date(dateString + 'T00:00:00');
      let age = today.getFullYear() - birth.getFullYear();
      const m = today.getMonth() - birth.getMonth();
      if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) {
        age--;
      }
      return age;
    },
    addUser() {
      const { nombre, apellido, fechaNacimiento } = this.newUser;
      if (!nombre.trim() || !apellido.trim() || !fechaNacimiento) {
        this.showAlert('danger', 'Por favor completa todos los campos.');
        return;
      }
      if (this.editIndex !== null) {
        this.users[this.editIndex] = { ...this.newUser };
        this.showAlert('success', 'Usuario editado correctamente.');
        this.editIndex = null;
      } else {
        this.users.push({ ...this.newUser });
        this.showAlert('success', 'Usuario agregado correctamente.');
      }
      this.saveUsers();
      this.newUser = { nombre: '', apellido: '', fechaNacimiento: '' };
    },
    removeUser(index) {
      if (confirm('¿Eliminar este usuario?')) {
        this.users.splice(index, 1);
        this.saveUsers();
        this.showAlert('success', 'Usuario eliminado correctamente.');
      }
    },
    editUser(index) {
      this.newUser = { ...this.users[index] };
      this.editIndex = index;
      this.showAlert('info', 'Editando usuario. Modifica los datos y guarda.');
    },
    showAlert(type, message) {
      this.alert.type = type;
      this.alert.message = message;
      setTimeout(() => {
        this.alert.message = '';
      }, 2500);
    }
  }
}).mount('#app');
