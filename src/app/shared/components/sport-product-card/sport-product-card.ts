import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SportProduct } from '../../../core/models/content.model';

@Component({
  selector: 'app-sport-product-card',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './sport-product-card.html',
})
export class SportProductCardComponent {
  @Input({ required: true }) product!: SportProduct;
}
