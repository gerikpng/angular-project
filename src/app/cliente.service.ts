import { Injectable } from '@angular/core';
import { Cliente } from './cadastro/cliente';

@Injectable({
  providedIn: 'root'
})
export class ClienteService {

  static REPO_CLIENTES = "_CLIENTES";
  apiURL:string = "";

  constructor() {
    this.apiURL = 'http://localhost:4480';
 }

  salvar(cliente: Cliente){
    const storage = this.obterStorage();
    storage.push(cliente);

    localStorage.setItem(ClienteService.REPO_CLIENTES, JSON.stringify(storage));
  }

  atualizar(cliente: Cliente){
    console.log("servcice")
  }

  obterStorage(): Cliente[] {
    const repositoryClientes = localStorage.getItem(ClienteService.REPO_CLIENTES);
    if(repositoryClientes){
      const clientes:Cliente[] = JSON.parse(repositoryClientes);
      return clientes;
    }

    const clientes:Cliente[] = [];
    localStorage.setItem(ClienteService.REPO_CLIENTES,JSON.stringify(clientes));
    return clientes;
  }
}
