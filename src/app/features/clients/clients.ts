import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ContentService } from '../../core/services/content.service';
import { ClientLogo } from '../../core/models/content.model';
@Component({ selector:'app-clients', standalone:true, imports:[RouterLink], templateUrl:'./clients.html' })
export class ClientsComponent {
  clientGroups: { label: string; icon: string; logos: ClientLogo[] }[];
  constructor(private cs: ContentService) {
    const all = this.cs.getClientLogos();
    this.clientGroups = [
      { label:'Corporate Clients', icon:'bi-building', logos: all.filter(c => c.category === 'corporate') },
      { label:'Schools',           icon:'bi-mortarboard', logos: all.filter(c => c.category === 'school') },
      { label:'Sports Organizations', icon:'bi-trophy', logos: all.filter(c => c.category === 'sports') },
    ];
  }
}
