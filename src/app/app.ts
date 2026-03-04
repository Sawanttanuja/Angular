import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { databinding } from './databinding/databinding';
import { Directives } from './directives/directives';
import { Reactive } from './Reactive/Reactive';
import { Controlflow } from './controlflow/controlflow';
import { Templateform } from './Template/Template';



@Component({
  selector: 'app-root',
  standalone:true,
  imports: [databinding,Directives,Reactive,Templateform,Controlflow,RouterLink,RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = 'tanuja';
  showMessage() { 
    alert("Welcome to Angular 20")  
      } 


}
