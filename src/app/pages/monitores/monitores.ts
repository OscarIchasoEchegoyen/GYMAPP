import { Component } from '@angular/core';
import { Modal } from '../../shared/modal/modal';
import { Buscador } from '../../shared/buscador/buscador';

@Component({
  selector: 'app-monitores',
  imports: [Modal, Buscador],
  templateUrl: './monitores.html',
  styleUrl: './monitores.scss'
})
export class Monitores {
  modalAbierto: boolean = false;
  terminoBusqueda: string = '';

  abrirModal() {
    this.modalAbierto = true;
  }

  cerrarModal() {
    this.modalAbierto = false;
  }

  actualizarBusqueda(termino: string) {
    this.terminoBusqueda = termino;
  }
}