import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-directives',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './directives.html',
  styleUrls: ['./directives.css']
})
export class Directives {
  isActive: boolean = true;
  isHighlighted: boolean = false;

  toggleActive(){
    this.isActive = !this.isActive;
  }

  toggleHighlight(){
    this.isHighlighted = !this.isHighlighted;
  }

}
