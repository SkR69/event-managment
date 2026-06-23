import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
@Component({ selector:'app-footer', standalone:true, imports:[RouterLink], templateUrl:'./footer.html' })
export class FooterComponent {
  currentYear = new Date().getFullYear();
  socials = [{icon:'bi-facebook',label:'Facebook'},{icon:'bi-instagram',label:'Instagram'},{icon:'bi-linkedin',label:'LinkedIn'},{icon:'bi-youtube',label:'YouTube'}];
}
