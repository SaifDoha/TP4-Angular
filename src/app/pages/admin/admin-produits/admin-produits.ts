import { Component, OnInit } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { ProduitService, Produit } from '../../../produit';

@Component({
  selector: 'app-admin-produits',
  standalone: true,
  imports: [CurrencyPipe],
  template: `
    <h2>🛒 Gestion des Produits</h2>
    <table>
      <thead><tr><th>ID</th><th>Nom</th><th>Catégorie</th><th>Prix</th><th>Stock</th></tr></thead>
      <tbody>
        @for (p of produits; track p.id) {
          <tr>
            <td>{{ p.id }}</td>
            <td>{{ p.nom }}</td>
            <td>{{ p.categorie }}</td>
            <td>{{ p.prix | currency:'MAD':'code':'1.0-0' }}</td>
            <td [class.ok]="p.enStock" [class.ko]="!p.enStock">{{ p.enStock ? '✅' : '❌' }}</td>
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
    .ok { color: #2e7d32; font-size: 1.2rem; }
    .ko { color: #e53935; font-size: 1.2rem; }
  `]
})
export class AdminProduits implements OnInit {
  produits: Produit[] = [];
  constructor(private produitService: ProduitService) {}
  ngOnInit(): void { this.produits = this.produitService.getAll(); }
}
