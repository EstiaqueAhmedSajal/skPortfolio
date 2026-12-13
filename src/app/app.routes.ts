import { Routes } from '@angular/router';
import { MainLayout } from '@layout/main-layout/main-layout';

export const routes: Routes = [
  {
    path: '',
    component: MainLayout,
    children: [
      {
        path: '',
        loadComponent: () => import('@features/home/home').then((m) => m.Home),
        title: 'Sk Estiaque — Full-Stack Developer',
      },
      {
        path: 'projects',
        loadComponent: () => import('@features/projects/projects').then((m) => m.Projects),
        title: 'Projects — Sk Estiaque',
      },
      {
        path: 'projects/:slug',
        loadComponent: () =>
          import('@features/project-detail/project-detail').then((m) => m.ProjectDetail),
        title: 'Case Study — Sk Estiaque',
      },
      {
        path: 'about',
        loadComponent: () => import('@features/about/about').then((m) => m.About),
        title: 'About — Sk Estiaque',
      },
      {
        path: 'contact',
        loadComponent: () => import('@features/contact/contact').then((m) => m.Contact),
        title: 'Contact — Sk Estiaque',
      },
      {
        path: '**',
        loadComponent: () => import('@features/not-found/not-found').then((m) => m.NotFound),
        title: '404 — Sk Estiaque',
      },
    ],
  },
];
