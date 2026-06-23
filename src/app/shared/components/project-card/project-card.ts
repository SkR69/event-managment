import { Component, Input } from '@angular/core';
import { Project } from '../../../core/models/content.model';

@Component({
  selector: 'app-project-card',
  standalone: true,
  templateUrl: './project-card.html',
})
export class ProjectCardComponent {
  @Input({ required: true }) project!: Project;
}
