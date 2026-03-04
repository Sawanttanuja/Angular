import { Component } from '@angular/core';
import { FormGroup, Validators, 
FormBuilder } from '@angular/forms'; 
@Component({ 
selector: 'app-Reactive', 
standalone: true,
templateUrl: './Reactive.html', 
styleUrls: ['./Reactive.css'] 
}) 
export class Reactive { 
registrationForm: FormGroup; 
constructor(private fb: FormBuilder) { 
// Using FormBuilder 
this.registrationForm = this.fb.group({ 
name: ['', [Validators.required, Validators.minLength(3)]], 
email: ['', [Validators.required, Validators.email]], 
phone: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]], 
password: ['', [Validators.required, Validators.minLength(6)]], 
confirmPassword: ['', Validators.required] 
}); 
} 
onSubmit(form: any) { 
    if(form.valid){    
        console.log( 'Resistration Data:', this.registrationForm); 
        alert('🎉Form Submitted Successfully!'); 
        form.reset();
    }
} 
}