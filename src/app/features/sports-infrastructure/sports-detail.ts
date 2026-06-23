import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { SPORT_PRODUCT_DETAILS, SportProductDetail } from '../../core/models/service-detail.data';
import { ContentService } from '../../core/services/content.service';
import { SportProduct } from '../../core/models/content.model';

@Component({
  selector: 'app-sports-detail',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './sports-detail.html',
})
export class SportsDetailComponent implements OnInit {
  detail!: SportProductDetail;
  relatedProducts: SportProduct[] = [];

  constructor(private route: ActivatedRoute, private cs: ContentService) {}

  ngOnInit(): void {
    this.route.data.subscribe(data => {
      this.detail = SPORT_PRODUCT_DETAILS[data['slug']];
      this.relatedProducts = this.cs.getSportProducts()
        .filter(p => p.slug !== data['slug'])
        .slice(0, 4);
    });
  }
}
