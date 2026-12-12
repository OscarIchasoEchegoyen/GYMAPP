import { Component } from '@angular/core';
import { Header } from './shared/header/header';
import { SelectorInferior } from './shared/selector-inferior/selector-inferior';
import { Actividades } from './pages/actividades/actividades';
import { Monitores } from './pages/monitores/monitores';

@Component({
  selector: 'app-root',
  imports: [
    Header,
    SelectorInferior,
    Actividades,
    Monitores
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {

  paginaActiva: 'actividades' | 'monitores' = 'actividades';

  cambiarPagina(pagina: 'actividades' | 'monitores') {
    this.paginaActiva = pagina;
  }

}