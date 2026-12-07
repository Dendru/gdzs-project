import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '@/features/home/HomeView.vue'
import DocumentsView from '@/features/documents/DocumentsView.vue'
import DutiesView from '@/features/duties/DutiesView.vue'
import ChecklistView from '@/features/checklist/ChecklistView.vue'
import CalculatorView from '@/features/calculator/CalculatorView.vue'
import AcceptanceView from '@/features/acceptance/AcceptanceView.vue'
import HydrantsView from '@/features/hydrants/HydrantsView.vue'
import NotFoundView from '@/views/NotFoundView.vue'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
      meta: { title: 'Главная' }
    },
    {
      path: '/hydrants',
      name: 'hydrants',
      component: HydrantsView,
      meta: { title: 'Гидранты' }
    },
    {
      path: '/duties',
      name: 'duties',
      component: DutiesView,
      meta: { title: 'Обязанности' }
    },
    {
      path: '/documents',
      name: 'documents',
      component: DocumentsView,
      meta: { title: 'Документы' }
    },
    {
      path: '/checklist',
      name: 'checklist',
      component: ChecklistView,
      meta: { title: 'Проверка №1' }
    },
    {
      path: '/calculator',
      name: 'calculator',
      component: CalculatorView,
      meta: { title: 'Калькулятор ГДЗС' }
    },
    {
      path: '/acceptance',
      name: 'acceptance',
      component: AcceptanceView,
      meta: { title: 'Приём дежурства' }
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: NotFoundView,
      meta: { title: 'Страница не найдена' }
    }
  ],
  scrollBehavior: () => ({ top: 0 })
})

router.afterEach((to) => {
  const title = typeof to.meta.title === 'string' ? to.meta.title : 'Пожарная шпаргалка'
  document.title = `${title} — Пожарная шпаргалка 60 ПЧ`
})

export default router
