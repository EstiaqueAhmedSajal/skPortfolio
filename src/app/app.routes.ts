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
        title: 'Sk. Estiaque Ahmed Sajal — Full Stack .NET Engineer',
      },
      {
        path: 'projects',
        loadComponent: () => import('@features/projects/projects').then((m) => m.Projects),
        title: 'Projects — Sk. Estiaque Ahmed Sajal',
      },
      {
        path: 'projects/:slug',
        loadComponent: () =>
          import('@features/project-detail/project-detail').then((m) => m.ProjectDetail),
        title: 'Project — Sk. Estiaque Ahmed Sajal',
      },
      {
        path: 'about',
        loadComponent: () => import('@features/about/about').then((m) => m.About),
        title: 'About — Sk. Estiaque Ahmed Sajal',
      },
      {
        path: 'contact',
        loadComponent: () => import('@features/contact/contact').then((m) => m.Contact),
        title: 'Contact — Sk. Estiaque Ahmed Sajal',
      },
      {
        path: '**',
        loadComponent: () => import('@features/not-found/not-found').then((m) => m.NotFound),
        title: '404 — Sk. Estiaque Ahmed Sajal',
      },
    ],
  },
];
