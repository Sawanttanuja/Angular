import { CommonModule } from '@angular/common';
import { Component, ChangeDetectionStrategy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from 'express';


@Component({
  selector: 'app-controlflow',
  standalone:true,
  imports: [CommonModule, FormsModule],
  templateUrl: './controlflow.html',
  styleUrl: './controlflow.css',
  changeDetection: ChangeDetectionStrategy.Default
})
export class Controlflow{
  isParaVisible: boolean = true;
  startMonthName: string = '';
  
  get cleanMonth() {
  return this.startMonthName.trim().toLowerCase();
}
  citylist: string[] = ['shegaon', 'khamgaon', 'akola', 'Amravti'];

  showP() {
  this.isParaVisible = true;
  }

  hideP() {
  this.isParaVisible = false;
  }
}
