import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-selector-inferior',
  imports: [],
  templateUrl: './selector-inferior.html',
  styleUrl: './selector-inferior.scss'
})
export class SelectorInferior {

  @Input() paginaActiva: 'actividades' | 'monitores' = 'actividades';

  @Output() paginaCambiada = new EventEmitter<'actividades' | 'monitores'>();

  cambiarPagina(pagina: 'actividades' | 'monitores') {
    this.paginaCambiada.emit(pagina);
  }

}