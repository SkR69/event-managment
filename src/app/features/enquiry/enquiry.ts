import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
@Component({ selector:'app-enquiry', standalone:true, imports:[CommonModule,ReactiveFormsModule,RouterLink], templateUrl:'./enquiry.html' })
export class EnquiryComponent {
  form: FormGroup; submitted=false; submitting=false; success=false;
  serviceOptions=['Corporate Events','School Events','Artificial Turf','EPDM Rubber Flooring','Basketball Post','Movable Tennis Pole','Badminton Poles','Cricket Training Pitch','Football Goal Post','Flooring Services','School Uniforms','Sports Apparel','Other'];
  benefits=['Free site visit within 48 hours','Transparent quote — no hidden charges','Dedicated project manager assigned','10+ years of experience','On-time delivery guaranteed'];
  contactItems=[{icon:'bi-telephone',label:'Phone',value:'+91 98765 43210'},{icon:'bi-whatsapp',label:'WhatsApp',value:'+91 98765 43210'},{icon:'bi-envelope',label:'Email',value:'info@eventco.com'}];
  constructor(private fb:FormBuilder){
    this.form=this.fb.group({name:['',[ Validators.required,Validators.minLength(2)]],organization:[''],phone:['',[Validators.required,Validators.pattern(/^[0-9+\-\s]{7,15}$/)]],email:['',[ Validators.required,Validators.email]],serviceRequired:['',Validators.required],message:['',[Validators.required,Validators.minLength(10)]]});
  }
  get f(){return this.form.controls;}
  onSubmit(){this.submitted=true;if(this.form.invalid){this.form.markAllAsTouched();return;}this.submitting=true;setTimeout(()=>{this.submitting=false;this.success=true;},800);}
}
