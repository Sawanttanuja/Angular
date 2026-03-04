import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';



@Component({
  standalone: true,
  selector: 'app-databinding',
  imports: [CommonModule, FormsModule],
  templateUrl: './databinding.html',
  styleUrl: './databinding.css'
})
export class databinding {
  courseName: string = "Angular 20 Tutorial";
  maxlength: number = 5;
  minChar: number = 3;
  inputType: string = "text";
  myClassName: string = "myColor";
  userName ="";
   
  constructor(){}
  showWelcomeMessage() { 
      alert("Welcome")  
      }
  changeCourseName(){
      this.courseName = "React Turorial"; 
    }
  onCityChange() {
        alert("City changed!"); 
  }
  
  NameInput(event: Event) { 
 console.log(event)
} 

}