import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ContentService } from '../../core/services/content.service';
import { SportProduct } from '../../core/models/content.model';

@Component({
  selector: 'app-sports-landing',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './sports-landing.html',
})
export class SportsLandingComponent {
  products: SportProduct[];
  whyPoints = [
    'Site assessment and custom design proposals',
    'Premium materials from certified suppliers',
    'Experienced on-site installation teams',
    'On-time project delivery — no surprises',
    'Post-installation support and warranty',
  ];
  constructor(private cs: ContentService) {
    this.products = this.cs.getSportProducts();
  }
}
