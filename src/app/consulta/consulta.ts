import { Component } from '@angular/core';

import { MatIconModule } from '@angular/material/icon'
import { MatCardModule } from '@angular/material/card'
import { FlexLayoutModule } from '@angular/flex-layout'
import { MatTableModule } from '@angular/material/table'
import { MatInputModule } from '@angular/material/input'
import { MatFormFieldModule } from '@angular/material/form-field'

import {FormsModule} from '@angular/forms'


@Component({
  selector: 'app-consulta',
  imports: [
    MatCardModule, 
    MatInputModule, 
    FlexLayoutModule, 
    MatIconModule, 
    MatFormFieldModule,
    MatTableModule,
    FormsModule
  ],
  templateUrl: './consulta.html',
  styleUrl: './consulta.scss'
})
export class Consulta {

}
