import { createRouter, createWebHistory } from 'vue-router'
import Inicio from '../views/Inicio.vue'
import Categorias from '../views/Categorias.vue'
import DetalleReceta from '../views/DetalleReceta.vue'
import PerfilAutor from '../views/PerfilAutor.vue'
import Postres from '../views/subcategories/Postres.vue'
import Bebidas from '../views/subcategories/Bebidas.vue'

const routes = [
  {
    path: '/',
    name: 'Inicio',
    component: Inicio,
    // Alias: /inicio funcionará como / (cumple el requisito de redirección/alias)
    alias: '/inicio'
  },
  {
    path: '/categorias',
    name: 'Categorias',
    component: Categorias,
    children: [
      {
        path: '',
        name: 'CategoriasHome',
        component: { template: '<p>Selecciona una subcategoría desde la izquierda o arriba.</p>' }
      },
      {
        path: 'postres',
        name: 'Postres',
        component: Postres
      },
      {
        path: 'bebidas',
        name: 'Bebidas',
        component: Bebidas
      }
    ]
  },
  {
    path: '/receta/:id',
    name: 'DetalleReceta',
    component: DetalleReceta,
    props: true
  },
  {
    path: '/autor/:nombre',
    name: 'PerfilAutor',
    component: PerfilAutor,
    props: true
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
