import { Component, Input } from '@angular/core';
import { Testimonial } from '../../../core/models/content.model';

@Component({
  selector: 'app-testimonial-card',
  standalone: true,
  templateUrl: './testimonial-card.html',
})
export class TestimonialCardComponent {
  @Input({ required: true }) testimonial!: Testimonial;
}
