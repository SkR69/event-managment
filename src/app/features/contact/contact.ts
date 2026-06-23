import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './contact.html',
})
export class ContactComponent {
  form: FormGroup;
  submitted = false; submitting = false;
  serviceOptions = ['Corporate Events','School Events','Artificial Turf','EPDM Rubber Flooring','Basketball Post','Movable Tennis Pole','Badminton Poles','Cricket Training Pitch','Football Goal Post','Flooring Services','School Uniforms','Sports Apparel','Other'];
  contactItems = [
    { icon:'bi-telephone', label:'Phone',    value:'+91 98765 43210' },
    { icon:'bi-whatsapp',  label:'WhatsApp', value:'+91 98765 43210' },
    { icon:'bi-envelope',  label:'Email',    value:'info@eventco.com' },
    { icon:'bi-geo-alt',   label:'Location', value:'Bengaluru, Karnataka, India' },
  ];
  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      name:            ['', [Validators.required, Validators.minLength(2)]],
      organization:    [''],
      phone:           ['', [Validators.required, Validators.pattern(/^[0-9+\-\s]{7,15}$/)]],
      email:           ['', [Validators.required, Validators.email]],
      serviceRequired: ['', Validators.required],
      message:         ['', [Validators.required, Validators.minLength(10)]],
    });
  }
  get f() { return this.form.controls; }
  onSubmit(): void {
    this.submitted = true;
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.submitting = true;
    setTimeout(() => { this.submitting = false; this.form.reset(); this.submitted = false; }, 800);
  }
}
