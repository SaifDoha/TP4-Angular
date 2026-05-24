// navbar.component.ts
import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
@Component({
    selector: 'app-navbar',
    standalone: true,
    imports: [RouterLink, RouterLinkActive], // Les deux sont nécessaires
    templateUrl: './navbar.html',
    styleUrl: './navbar.css',
  })
export class Navbar {}
