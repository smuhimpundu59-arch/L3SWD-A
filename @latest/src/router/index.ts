import { createRouter, createWebHashHistory, type RouteRecordRaw } from 'vue-router';

import HomePage from '@/pages/HomePage.vue';
import FacultiesPage from '@/pages/FacultiesPage.vue';
import FacultyPage from '@/pages/FacultyPage.vue';
import LoginPage from '@/pages/LoginPage.vue';

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home',
    component: HomePage,
  },
  {
    path: '/faculties',
    name: 'faculties',
    component: FacultiesPage,
  },
  {
    path: '/faculties/:slug',
    name: 'faculty',
    component: FacultyPage,
    props: true,
  },
  {
    path: '/login',
    name: 'login',
    component: LoginPage,
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: HomePage,
  },
];

export const router = createRouter({
  history: createWebHashHistory(),
  routes,
});

