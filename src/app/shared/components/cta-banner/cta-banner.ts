import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-cta-banner',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './cta-banner.html',
})
export class CtaBannerComponent {
  @Input() headline = "Let's Make Your Next Event Extraordinary";
  @Input() primaryLabel = 'Get Free Consultation';
  @Input() secondaryLabel = 'Contact Us';
}
