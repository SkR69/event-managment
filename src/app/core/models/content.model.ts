export interface SportProduct {
  id: string; title: string; slug: string;
  emoji: string; icon: string;
  shortDescription: string;
  category: 'flooring' | 'posts-poles' | 'turf' | 'pitch';
}

export interface Service {
  id: string; title: string; slug: string;
  shortDescription: string; icon: string;
  iconBg: string; iconColor: string;
  tags: string[]; image: string;
  type: 'event' | 'apparel';
}

export interface Project {
  id: string; name: string; client: string;
  location: string; year: number;
  category: 'corporate' | 'school' | 'apparel' | 'sports';
  image: string; description: string;
}

export interface Testimonial {
  id: string; name: string; role: string;
  organization: string; message: string; rating: number;
}

export interface ClientLogo {
  id: string; name: string;
  category: 'corporate' | 'school' | 'sports';
}

export interface StatItem {
  id: string; value: number; suffix: string; label: string;
}
