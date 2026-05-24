import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { ProduitService, Produit } from '../../produit';

@Component({
  selector: 'app-produits',
  standalone: true,
  imports: [RouterLink, CommonModule, CurrencyPipe],
  templateUrl: './produits.html',
  styleUrl: './produits.css',
})
export class Produits implements OnInit {
  produits: Produit[] = [];
  constructor(private produitService: ProduitService) {}
  ngOnInit(): void {
    this.produits = this.produitService.getAll();
  }
}
