import { Component } from '@angular/core';

import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-calculadora',
  imports: [FormsModule,CommonModule],
  templateUrl: './calculadora.html',
  styleUrl: './calculadora.scss'
})
export class Calculadora {
  n1: number = 0;
  n2: number = 0;
  valorResult: number = 0;

  calcularResultado(){
    this.valorResult = this.n1 + this.n2;
  }
}
