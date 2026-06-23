import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Service } from '../../../core/models/content.model';

@Component({
  selector: 'app-service-card',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './service-card.html',
})
export class ServiceCardComponent {
  @Input({ required: true }) service!: Service;
}
