// src/app/templateform/templateform.component.ts
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';     // ✅ for ngModel & ngForm
import { CommonModule } from '@angular/common';   // ✅ for *ngIf, pipes

@Component({
  selector: 'app-Template',
  imports: [FormsModule, CommonModule], // ✅ enable template-driven forms
  templateUrl: './Template.html',
  styleUrls: ['./Template.css']
})
export class Templateform {
  registration = {
    name: '',
    email: '',
    phone: '',
    eventType: '',
    comments: ''
  };

  onSubmit(form: any) {
    if (form.valid) {
      console.log('Registration Data:', this.registration);
      alert('🎉 Registration Successful!');
      form.reset();
    }
  }
}
