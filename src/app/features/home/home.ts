import { Component, AfterViewInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ContentService } from '../../core/services/content.service';
import { Service, Project, Testimonial, StatItem, ClientLogo, SportProduct } from '../../core/models/content.model';
import { StatCounterComponent } from '../../shared/components/stat-counter/stat-counter';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, StatCounterComponent],
  templateUrl: './home.html',
})
export class HomeComponent implements AfterViewInit {
  sportProducts: SportProduct[];
  eventServices: Service[];
  featuredProjects: Project[];
  testimonials: Testimonial[];
  stats: StatItem[];
  clientLogos: ClientLogo[];
  avatarColors = ['#3B82F6','#10B981','#8B5CF6','#F59E0B','#EF4444','#06B6D4'];

  constructor(private cs: ContentService) {
    this.sportProducts    = this.cs.getSportProducts();
    this.eventServices    = this.cs.getServices().filter(s => s.type === 'event');
    this.featuredProjects = this.cs.getFeaturedProjects();
    this.testimonials     = this.cs.getTestimonials();
    this.stats            = this.cs.getStats();
    this.clientLogos      = this.cs.getClientLogos();
  }

  ngAfterViewInit(): void {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
  }
}
