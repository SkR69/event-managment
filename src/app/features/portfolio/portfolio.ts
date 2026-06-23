import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ContentService } from '../../core/services/content.service';
import { Project } from '../../core/models/content.model';

type FilterOption = 'all' | 'corporate' | 'school' | 'apparel' | 'sports';

@Component({
  selector: 'app-portfolio',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './portfolio.html',
})
export class PortfolioComponent {
  allProjects: Project[];
  filteredProjects: Project[];
  activeFilter: FilterOption = 'all';

  filters: { label: string; value: FilterOption }[] = [
    { label: 'All Projects',        value: 'all' },
    { label: 'Corporate Events',    value: 'corporate' },
    { label: 'School Events',       value: 'school' },
    { label: 'Sports Infrastructure', value: 'sports' },
    { label: 'Apparel',             value: 'apparel' },
  ];

  constructor(private cs: ContentService) {
    this.allProjects      = this.cs.getAllProjects();
    this.filteredProjects = this.allProjects;
  }

  setFilter(filter: FilterOption): void {
    this.activeFilter     = filter;
    this.filteredProjects = filter === 'all'
      ? this.allProjects
      : this.allProjects.filter(p => p.category === filter);
  }
}
