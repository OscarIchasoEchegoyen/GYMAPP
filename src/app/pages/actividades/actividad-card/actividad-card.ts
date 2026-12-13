
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Actividad } from '../../../core/models/actividad';

@Component({
  selector: 'app-actividad-card',
  imports: [],
  templateUrl: './actividad-card.html',
  styleUrl: './actividad-card.scss'
})
export class ActividadCard {

  @Input({ required: true }) actividad!: Actividad;

  @Output() editar = new EventEmitter<Actividad>();
  @Output() eliminar = new EventEmitter<Actividad>();

  obtenerIconoActividad(): string {
  const tipo = this.actividad.activity_type.name.toLowerCase();

  switch (tipo) {
    case 'bodypump':
      return '\u{1F3CB}\u{FE0F}';
    case 'spinning':
      return '\u{1F6B4}';
    case 'yoga':
      return '\u{1F9D8}';
    case 'zumba':
      return '\u{1F483}';
    case 'pilates':
      return '\u{1F938}';
    default:
      return '\u{1F3C3}';
  }
}
}
