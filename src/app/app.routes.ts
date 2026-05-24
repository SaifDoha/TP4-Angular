import { Routes } from '@angular/router';
import { Accueil } from './pages/accueil/accueil';
import { Produits } from './pages/produits/produits';
import { DetailProduit } from './pages/detail-produit/detail-produit';
import { Contact } from './pages/contact/contact';
import { Login } from './pages/login/login';
import { Admin } from './pages/admin/admin';
import { PageIntrouvable } from './pages/page-introuvable/page-introuvable';
import { authGuard } from './auth-guard';

export const routes: Routes = [
  { path: '', redirectTo: 'accueil', pathMatch: 'full' },
  { path: 'accueil', component: Accueil },
  { path: 'produits', component: Produits },
  { path: 'contact', component: Contact },
  { path: 'login', component: Login },
  { path: 'produits/:id', component: DetailProduit },
  {
    path: 'admin',
    component: Admin,
    canActivate: [authGuard],
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./pages/admin/admin-dashboard/admin-dashboard').then(
            (m) => m.AdminDashboard
          ),
      },
      {
        path: 'users',
        loadComponent: () =>
          import('./pages/admin/admin-users/admin-users').then(
            (m) => m.AdminUsers
          ),
      },
      {
        path: 'produits',
        loadComponent: () =>
          import('./pages/admin/admin-produits/admin-produits').then(
            (m) => m.AdminProduits
          ),
      },
    ],
  },
  { path: '**', component: PageIntrouvable },
];
