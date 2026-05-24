import { Component } from '@angular/core';

@Component({
  selector: 'app-admin-users',
  standalone: true,
  template: `
    <h2>👥 Gestion des Utilisateurs</h2>
    <table>
      <thead><tr><th>ID</th><th>Nom</th><th>Email</th><th>Rôle</th></tr></thead>
      <tbody>
        @for (u of users; track u.id) {
          <tr>
            <td>{{ u.id }}</td>
            <td>{{ u.nom }}</td>
            <td>{{ u.email }}</td>
            <td><span [class]="u.role">{{ u.role }}</span></td>
          </tr>
        }
      </tbody>
    </table>
  `,
  styles: [`
    h2 { margin: 0 0 1.5rem; }
    table { width: 100%; border-collapse: collapse; background: #fff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.08); }
    th { background: #1A1A2E; color: #fff; padding: 12px 16px; text-align: left; }
    td { padding: 12px 16px; border-bottom: 1px solid #eee; }
    .admin { color: #DD0031; font-weight: bold; }
    .user { color: #1976d2; }
  `]
})
export class AdminUsers {
  users = [
    { id: 1, nom: 'Alice Martin', email: 'alice@example.com', role: 'admin' },
    { id: 2, nom: 'Bob Dupont', email: 'bob@example.com', role: 'user' },
    { id: 3, nom: 'Clara Benali', email: 'clara@example.com', role: 'user' },
  ];
}
