import { Component } from '@angular/core';
import { Modal } from '../../shared/modal/modal';
import { Buscador } from '../../shared/buscador/buscador';

interface MonitorPrueba {
  id: number;
  nombre: string;
  email: string;
  telefono: string;
}

@Component({
  selector: 'app-monitores',
  imports: [Modal, Buscador],
  templateUrl: './monitores.html',
  styleUrl: './monitores.scss'
})
export class Monitores {

  monitores: MonitorPrueba[] = [
    {
      id: 1,
      nombre: 'Miguel Goyena',
      email: 'miguel_goyena@cuatrovientos.org',
      telefono: '642331413'
    },
    {
      id: 2,
      nombre: 'Lourdes Dominguez',
      email: 'ldominguez@gmail.com',
      telefono: '642331413'
    },
    {
      id: 3,
      nombre: 'Joaquin Rodriguez',
      email: 'jrodr@hotmail.es',
      telefono: '642331413'
    },
    {
      id: 4,
      nombre: 'Monitor de prueba',
      email: 'monitor@gmail.com',
      telefono: '642331413'
    }
  ];

  terminoBusqueda: string = '';
  indiceActual: number = 0;
  modalAbierto: boolean = false;

  get monitoresFiltrados(): MonitorPrueba[] {
    return this.monitores.filter(monitor =>
      monitor.nombre.toLowerCase().includes(
        this.terminoBusqueda.toLowerCase()
      )
    );
  }

  get monitoresVisibles(): MonitorPrueba[] {
    const lista = this.monitoresFiltrados;

    if (lista.length === 0) {
      return [];
    }

    const resultado: MonitorPrueba[] = [];

    for (let i = 0; i < Math.min(3, lista.length); i++) {
      const posicion = (this.indiceActual + i) % lista.length;
      resultado.push(lista[posicion]);
    }

    return resultado;
  }

  actualizarBusqueda(termino: string) {
    this.terminoBusqueda = termino;
    this.indiceActual = 0;
  }

  siguiente() {
    const total = this.monitoresFiltrados.length;

    if (total > 1) {
      this.indiceActual = (this.indiceActual + 1) % total;
    }
  }

  anterior() {
    const total = this.monitoresFiltrados.length;

    if (total > 1) {
      this.indiceActual =
        (this.indiceActual - 1 + total) % total;
    }
  }

  abrirModal() {
    this.modalAbierto = true;
  }

  cerrarModal() {
    this.modalAbierto = false;
  }
}