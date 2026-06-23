import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home').then(m => m.HomeComponent),
    title: 'EventCo | Events, Sports Infrastructure & Apparel – Bengaluru',
  },

  // Events
  {
    path: 'events/corporate-events',
    loadComponent: () => import('./features/services/service-detail/service-detail').then(m => m.ServiceDetailComponent),
    data: { slug: 'corporate-events' },
    title: 'Corporate Events | EventCo',
  },
  {
    path: 'events/school-events',
    loadComponent: () => import('./features/services/service-detail/service-detail').then(m => m.ServiceDetailComponent),
    data: { slug: 'school-events' },
    title: 'School Events | EventCo',
  },

  // Sports Infrastructure – landing
  {
    path: 'sports',
    loadComponent: () => import('./features/sports-infrastructure/sports-landing').then(m => m.SportsLandingComponent),
    title: 'Sports Infrastructure & Equipment | EventCo',
  },

  // Sports Infrastructure – individual product pages (one lazy component, driven by route data)
  ...(['artificial-turf','epdm-rubber-flooring','basketball-post','movable-tennis-pole',
       'badminton-poles','cricket-training-pitch','football-goal-post','flooring-services']
    .map(slug => ({
      path: `sports/${slug}`,
      loadComponent: () => import('./features/sports-infrastructure/sports-detail').then(m => m.SportsDetailComponent),
      data: { slug },
      title: `${slug.replace(/-/g,' ').replace(/\b\w/g,c=>c.toUpperCase())} | EventCo`,
    }))),

  // Products (Apparel)
  {
    path: 'products/school-uniforms',
    loadComponent: () => import('./features/services/service-detail/service-detail').then(m => m.ServiceDetailComponent),
    data: { slug: 'school-uniforms' },
    title: 'School Uniforms | EventCo',
  },
  {
    path: 'products/sports-apparel',
    loadComponent: () => import('./features/services/service-detail/service-detail').then(m => m.ServiceDetailComponent),
    data: { slug: 'sports-apparel' },
    title: 'Sports Apparel | EventCo',
  },

  // Enquiry
  {
    path: 'enquiry',
    loadComponent: () => import('./features/enquiry/enquiry').then(m => m.EnquiryComponent),
    title: 'Send Enquiry | EventCo',
  },

  // Other pages
  {
    path: 'portfolio',
    loadComponent: () => import('./features/portfolio/portfolio').then(m => m.PortfolioComponent),
    title: 'Portfolio | EventCo',
  },
  {
    path: 'clients',
    loadComponent: () => import('./features/clients/clients').then(m => m.ClientsComponent),
    title: 'Our Clients | EventCo',
  },
  {
    path: 'testimonials',
    loadComponent: () => import('./features/testimonials/testimonials').then(m => m.TestimonialsComponent),
    title: 'Testimonials | EventCo',
  },
  {
    path: 'about',
    loadComponent: () => import('./features/about/about').then(m => m.AboutComponent),
    title: 'About Us | EventCo',
  },
  {
    path: 'contact',
    loadComponent: () => import('./features/contact/contact').then(m => m.ContactComponent),
    title: 'Contact Us | EventCo',
  },
  {
    path: '**',
    loadComponent: () => import('./features/not-found/not-found').then(m => m.NotFoundComponent),
    title: 'Page Not Found | EventCo',
  },
];
