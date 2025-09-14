import { Injectable } from '@angular/core';
import { Carro } from './carro.model';

@Injectable({
  providedIn: 'root'
})
export class CarroService {
  carros: Carro[] = [];

  listar(): Carro[] {
    return this.carros;
  }

  adicionar(carro: Carro) {
    this.carros.push(carro);
  }

  atualizar(index: number, carro: Carro) {
    this.carros[index] = carro;
  }

  remover(index: number) {
    this.carros.splice(index, 1);
  }
}
