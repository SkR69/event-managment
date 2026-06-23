import { Injectable } from '@angular/core';
import { SportProduct, Service, Project, Testimonial, ClientLogo, StatItem } from '../models/content.model';

@Injectable({ providedIn: 'root' })
export class ContentService {

  getSportProducts(): SportProduct[] {
    return [
      { id:'sp1', title:'Artificial Turf', slug:'artificial-turf', emoji:'🏟️', icon:'bi-grid-3x3-gap-fill',
        shortDescription:'FIFA-grade synthetic grass for football, hockey and multipurpose fields.', category:'turf' },
      { id:'sp2', title:'EPDM Rubber Flooring', slug:'epdm-rubber-flooring', emoji:'🟢', icon:'bi-layers',
        shortDescription:'Shock-absorbing rubber surfacing for tracks, courts and kids play areas.', category:'flooring' },
      { id:'sp3', title:'Basketball Post', slug:'basketball-post', emoji:'🏀', icon:'bi-bullseye',
        shortDescription:'Fixed and movable posts in powder-coated mild steel for indoor/outdoor courts.', category:'posts-poles' },
      { id:'sp4', title:'Movable Tennis Pole', slug:'movable-tennis-pole', emoji:'🎾', icon:'bi-arrows-move',
        shortDescription:'Portable tennis poles with floor-socket system for quick court repurposing.', category:'posts-poles' },
      { id:'sp5', title:'Badminton Poles', slug:'badminton-poles', emoji:'🏸', icon:'bi-arrow-up-down',
        shortDescription:'Fixed, movable and pickleball pole variants compliant with BWF standards.', category:'posts-poles' },
      { id:'sp6', title:'Cricket Training Pitch', slug:'cricket-training-pitch', emoji:'🏏', icon:'bi-record-circle',
        shortDescription:'Movable and permanent cricket pitches for professional practice facilities.', category:'pitch' },
      { id:'sp7', title:'Football Goal Post', slug:'football-goal-post', emoji:'⚽', icon:'bi-border-outer',
        shortDescription:'Regulation football and handball goal posts in mild steel, fixed or portable.', category:'posts-poles' },
      { id:'sp8', title:'Flooring Services', slug:'flooring-services', emoji:'🪵', icon:'bi-layout-wtf',
        shortDescription:'Basketball court wood flooring, squash court flooring and EPDM play areas.', category:'flooring' },
    ];
  }

  getServices(): Service[] {
    return [
      { id:'ev1', title:'Corporate Events', slug:'corporate-events',
        shortDescription:'End-to-end planning and execution for corporate gatherings, launches, and award nights.',
        icon:'bi-briefcase', iconBg:'rgba(255,107,43,0.12)', iconColor:'#FF6B2B',
        tags:['Conferences','Product Launches','Award Nights','Team Building'],
        image:'', type:'event' },
      { id:'ev2', title:'School Events', slug:'school-events',
        shortDescription:'Annual days, sports days, cultural programs and prize distribution events.',
        icon:'bi-mortarboard', iconBg:'rgba(59,130,246,0.12)', iconColor:'#3B82F6',
        tags:['Annual Day','Sports Day','Cultural Programs','Prize Distribution'],
        image:'', type:'event' },
      { id:'ap1', title:'School Uniforms', slug:'school-uniforms',
        shortDescription:'Custom-branded uniforms, sports kits, caps, and shoes in bulk.',
        icon:'bi-bag', iconBg:'rgba(16,185,129,0.12)', iconColor:'#10B981',
        tags:['Uniforms','Sports Kits','Caps','Bulk Orders'],
        image:'', type:'apparel' },
      { id:'ap2', title:'Sports Apparel', slug:'sports-apparel',
        shortDescription:'House T-shirts, sportswear, and customised school merchandise.',
        icon:'bi-person-badge', iconBg:'rgba(139,92,246,0.12)', iconColor:'#8B5CF6',
        tags:['House T-Shirts','Sportswear','Custom Merch'],
        image:'', type:'apparel' },
    ];
  }

  getAllProjects(): Project[] {
    return [
      { id:'p1', name:'Annual Day Celebration', client:'Greenwood International School',
        location:'Bengaluru', year:2025, category:'school', image:'',
        description:'Full event management for 1500 students — stage design, sound, and prize distribution.' },
      { id:'p2', name:'Product Launch Event', client:'Acme Technologies',
        location:'Chennai', year:2025, category:'corporate', image:'',
        description:'End-to-end planning and execution of a flagship product launch for 300+ attendees.' },
      { id:'p3', name:'Synthetic Running Track', client:'City Sports College',
        location:'Hyderabad', year:2024, category:'sports', image:'',
        description:'Design and construction of an 8-lane synthetic running track to competition standards.' },
      { id:'p4', name:'Artificial Football Turf', client:'Royal Academy',
        location:'Bengaluru', year:2024, category:'sports', image:'',
        description:'FIFA-grade artificial turf for a full-size football field with drainage system.' },
      { id:'p5', name:'School Uniform Rollout', client:'Sunrise Public School',
        location:'Bengaluru', year:2024, category:'apparel', image:'',
        description:'Bulk supply of uniforms, sportswear, and accessories for 2000+ students.' },
      { id:'p6', name:'EPDM Kids Play Area', client:'Lotus Valley School',
        location:'Pune', year:2024, category:'sports', image:'',
        description:'Colourful EPDM rubber flooring for a 600 sqm kids play area.' },
      { id:'p7', name:'Employee Engagement Offsite', client:'Nimbus Consulting',
        location:'Goa', year:2023, category:'corporate', image:'',
        description:'Two-day offsite with team-building, evening gala, and award ceremony.' },
      { id:'p8', name:'Multi-Court Basketball Posts', client:'JP Nagar Sports Club',
        location:'Bengaluru', year:2023, category:'sports', image:'',
        description:'Supply and installation of 6 fixed basketball posts across 3 courts.' },
    ];
  }

  getFeaturedProjects(): Project[] { return this.getAllProjects().slice(0, 3); }

  getTestimonials(): Testimonial[] {
    return [
      { id:'t1', name:'Radhika Kumar', role:'Principal', organization:'Greenwood International School',
        message:'The team handled our entire annual day flawlessly — stage, sound, and prize distribution. Truly exceptional professionals.',
        rating:5 },
      { id:'t2', name:'Vikram Shetty', role:'HR Director', organization:'Acme Technologies',
        message:'Professional, organized, and creative. Our product launch could not have gone better. Will definitely work with them again.',
        rating:5 },
      { id:'t3', name:'Anjali Mehta', role:'Sports Coordinator', organization:'City Sports College',
        message:'Excellent quality on our running track. Delivered on time and within budget. The surface quality is outstanding.',
        rating:5 },
    ];
  }

  getClientLogos(): ClientLogo[] {
    return [
      { id:'cl1', name:'Greenwood School', category:'school' },
      { id:'cl2', name:'Acme Technologies', category:'corporate' },
      { id:'cl3', name:'City Sports College', category:'sports' },
      { id:'cl4', name:'JP Nagar Sports Club', category:'sports' },
      { id:'cl5', name:'Sunrise Public School', category:'school' },
      { id:'cl6', name:'Nimbus Consulting', category:'corporate' },
    ];
  }

  getStats(): StatItem[] {
    return [
      { id:'s1', value:250, suffix:'+', label:'Events Done' },
      { id:'s2', value:80,  suffix:'+', label:'Schools Served' },
      { id:'s3', value:120, suffix:'+', label:'Infra Projects' },
      { id:'s4', value:60,  suffix:'+', label:'Corporate Clients' },
    ];
  }
}
