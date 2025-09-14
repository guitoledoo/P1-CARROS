import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { CarroService } from '../carro.service';
import { Carro } from '../carro.model';
import { trigger, style, transition, animate } from '@angular/animations';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [IonicModule, FormsModule, CommonModule],
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  animations: [
    trigger('fadeIn', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(10px)' }),
        animate('300ms ease-out', style({ opacity: 1, transform: 'translateY(0)' })),
      ]),
      transition(':leave', [
        animate('300ms ease-in', style({ opacity: 0, transform: 'translateY(10px)' })),
      ]),
    ]),
  ],
})
export class HomePage {
  carros: Carro[] = [];
  novoCarro: Carro = { marca: '', modelo: '', ano: new Date().getFullYear(), cor: '', valor: '' };
  editIndex: number | null = null;

  constructor(private carroService: CarroService) {
    this.carros = this.carroService.listar();
  }

  salvar() {
    if (this.editIndex !== null) {
      this.carroService.atualizar(this.editIndex, this.novoCarro);
      this.editIndex = null;
    } else {
      this.carroService.adicionar(this.novoCarro);
    }
    this.novoCarro = { marca: '', modelo: '', ano: new Date().getFullYear(), cor: '', valor: '' };
    this.carros = [...this.carroService.listar()]; 
  }

  editar(index: number) {
    this.editIndex = index;
    this.novoCarro = { ...this.carros[index] };
  }

  deletar(index: number) {
    this.carroService.remover(index);
    this.carros = [...this.carroService.listar()]; 
  }
}
