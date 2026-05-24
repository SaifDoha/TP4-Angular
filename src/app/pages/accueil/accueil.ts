import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProduitService, Produit } from '../../produit';

@Component({
  selector: 'app-accueil',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './accueil.html',
})
export class Accueil implements OnInit {
  produits: Produit[] = [];
  constructor(private produitService: ProduitService) {}
  ngOnInit(): void {
    this.produits = this.produitService.getAll();
  }
}
