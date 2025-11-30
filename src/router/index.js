import { createRouter, createWebHistory } from 'vue-router';
import HomeView from '../views/HomeView.vue';
import ProgramacaoView from '../views/ProgramacaoView.vue';
import AgendaView from '../views/AgendaView.vue';
import SobreView from '../views/SobreView.vue';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView
    },
    {
      path: '/programacao',
      name: 'programacao',
      component: ProgramacaoView
    },
    {
      path: '/agenda',
      name: 'agenda',
      component: AgendaView
    },
    {
      path: '/sobre',
      name: 'sobre',
      component: SobreView
    }
  ],
  scrollBehavior() {
    return { top: 0 };
  }
});

export default router;