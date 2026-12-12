import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-buscador',
  imports: [],
  templateUrl: './buscador.html',
  styleUrl: './buscador.scss'
})
export class Buscador {
  @Input() placeholder: string = 'Buscar...';

  @Output() busquedaCambiada = new EventEmitter<string>();

  actualizarBusqueda(event: Event) {
    const elemento = event.target as HTMLInputElement;

    this.busquedaCambiada.emit(elemento.value);
  }
}