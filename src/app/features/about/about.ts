import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './about.html',
})
export class AboutComponent {
  quickStats = [
    { value: '250+', label: 'Events Completed' },
    { value: '120+', label: 'Infra Projects' },
    { value: '80+',  label: 'Schools Served' },
    { value: '10+',  label: 'Years Experience' },
  ];
  whyChooseUs = [
    { icon:'bi-people-fill',    color:'#FF6B2B', bg:'rgba(255,107,43,0.1)', title:'Experienced Team',    description:'Years of hands-on experience across events, sports construction, and apparel supply.' },
    { icon:'bi-arrow-repeat',   color:'#3B82F6', bg:'rgba(59,130,246,0.1)', title:'End-to-End Service',  description:'From planning and procurement to on-site execution and post-project support.' },
    { icon:'bi-graph-up-arrow', color:'#10B981', bg:'rgba(16,185,129,0.1)', title:'Proven Track Record', description:'250+ events and 120+ sports infrastructure projects delivered across India.' },
    { icon:'bi-patch-check-fill',color:'#8B5CF6',bg:'rgba(139,92,246,0.1)', title:'Quality Assured',     description:'Premium materials, certified processes, and consistent delivery standards.' },
    { icon:'bi-stopwatch',      color:'#F59E0B', bg:'rgba(245,158,11,0.1)', title:'On-Time Delivery',    description:'We respect timelines — our project management ensures no last-minute surprises.' },
    { icon:'bi-headset',        color:'#06B6D4', bg:'rgba(6,182,212,0.1)',  title:'Responsive Support',  description:'Dedicated point of contact throughout and after every project.' },
  ];
}
