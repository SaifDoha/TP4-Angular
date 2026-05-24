import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../auth';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  template: `
    <h2>📊 Tableau de bord Admin</h2>
    <p>Bienvenue, <strong>{{ authService.getUtilisateur() }}</strong> !</p>
    <div class="stats">
      <div class="stat-card">🛒 Produits : 5</div>
      <div class="stat-card">👥 Utilisateurs : 3</div>
      <div class="stat-card">📦 Commandes : 12</div>
    </div>
    <button (click)="seDeconnecter()" class="btn-logout">🚪 Se déconnecter</button>
  `,
  styles: [`
    h2 { margin: 0 0 1rem; }
    .stats { display: flex; gap: 1rem; margin: 1.5rem 0; flex-wrap: wrap; }
    .stat-card { background: #1A1A2E; color: #fff; padding: 1.2rem 2rem; border-radius: 8px; font-size: 1.1rem; font-weight: 600; }
    .btn-logout { padding: 10px 20px; background: #DD0031; color: #fff; border: none; border-radius: 6px; cursor: pointer; font-size: 1rem; margin-top: 1rem; }
    .btn-logout:hover { background: #b0002a; }
  `]
})
export class AdminDashboard {
  constructor(public authService: AuthService, private router: Router) {}
  seDeconnecter(): void {
    this.authService.deconnecter();
    this.router.navigate(['/accueil']);
  }
}
