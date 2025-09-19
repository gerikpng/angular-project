import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ItemLista } from './ItemLista';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-lista-compras',
  imports: [FormsModule,CommonModule],
  templateUrl: './lista-compras.html',
  styleUrl: './lista-compras.scss'
})
export class ListaCompras {
  item : string = ""
  items: ItemLista[] = []

  checkItem(itemLista: ItemLista){
    console.log(itemLista.id)
    itemLista.comprado = !itemLista.comprado;
  }
  limparLista(){
    this.items = []
  }

  removerItems(){
    this.items = this.items.filter(i => i.comprado === false)
  }

  adicionarItem(){
    let out = new ItemLista();
    out.id = this.items.length + 1
    out.name = this.item
    out.comprado = false

    this.items.push(out)

    this.item = ''
  }
}
