import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { EVENT_DETAILS, ServiceDetail } from '../../../core/models/service-detail.data';
import { ContentService } from '../../../core/services/content.service';
import { Service } from '../../../core/models/content.model';

@Component({
  selector: 'app-service-detail',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './service-detail.html',
})
export class ServiceDetailComponent implements OnInit {
  detail!: ServiceDetail;
  relatedServices: Service[] = [];

  constructor(private route: ActivatedRoute, private cs: ContentService) {}

  ngOnInit(): void {
    this.route.data.subscribe(data => {
      this.detail = EVENT_DETAILS[data['slug']];
      this.relatedServices = this.cs.getServices()
        .filter(s => s.slug !== data['slug']);
    });
  }
}
