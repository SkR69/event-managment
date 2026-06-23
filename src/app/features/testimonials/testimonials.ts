import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ContentService } from '../../core/services/content.service';
import { Testimonial } from '../../core/models/content.model';
@Component({ selector:'app-testimonials', standalone:true, imports:[RouterLink], templateUrl:'./testimonials.html' })
export class TestimonialsComponent {
  testimonials: Testimonial[];
  colors = ['#3B82F6','#10B981','#8B5CF6','#F59E0B','#EF4444','#06B6D4'];
  constructor(private cs: ContentService) { this.testimonials = this.cs.getTestimonials(); }
}
