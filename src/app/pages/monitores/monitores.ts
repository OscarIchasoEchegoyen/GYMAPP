
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Monitor } from '../../core/models/monitor';
import { MonitorService } from '../../core/services/monitor';
import { Modal } from '../../shared/modal/modal';
import { Buscador } from '../../shared/buscador/buscador';

@Component({
  selector: 'app-monitores',
  imports: [Modal, Buscador, FormsModule],
  templateUrl: './monitores.html',
  styleUrl: './monitores.scss'
})
export class Monitores {

  monitores: Monitor[] = [];

  terminoBusqueda: string = '';
  indiceActual: number = 0;
  modalAbierto: boolean = false;
  modoEdicion: boolean = false;
  idMonitorEditando: number | null = null;

  modalBorradoAbierto: boolean = false;
  monitorPendienteBorrado: Monitor | null = null;
  borradoBloqueado: boolean = false;

  nuevoMonitor = {
    name: '',
    email: '',
    phone: ''
  };

  constructor(private monitorService: MonitorService) {
    this.monitores = this.monitorService.obtenerMonitores();
  }

  get monitoresFiltrados(): Monitor[] {
    return this.monitores.filter(monitor =>
      monitor.name.toLowerCase().includes(
        this.terminoBusqueda.toLowerCase()
      )
    );
  }

  get monitoresVisibles(): Monitor[] {
    const lista = this.monitoresFiltrados;

    if (lista.length === 0) {
      return [];
    }

    const resultado: Monitor[] = [];

    for (let i = 0; i < Math.min(3, lista.length); i++) {
      const posicion = (this.indiceActual + i) % lista.length;
      resultado.push(lista[posicion]);
    }

    return resultado;
  }

  actualizarBusqueda(termino: string): void {
    this.terminoBusqueda = termino;
    this.indiceActual = 0;
  }

  siguiente(): void {
    const total = this.monitoresFiltrados.length;

    if (total > 1) {
      this.indiceActual = (this.indiceActual + 1) % total;
    }
  }

  anterior(): void {
    const total = this.monitoresFiltrados.length;

    if (total > 1) {
      this.indiceActual =
        (this.indiceActual - 1 + total) % total;
    }
  }

  abrirModal(): void {
    this.modoEdicion = false;
    this.idMonitorEditando = null;
    this.limpiarFormulario();
    this.modalAbierto = true;
  }

  editarMonitor(monitor: Monitor): void {
    this.modoEdicion = true;
    this.idMonitorEditando = monitor.id ?? null;

    this.nuevoMonitor = {
      name: monitor.name,
      email: monitor.email,
      phone: monitor.phone
    };

    this.modalAbierto = true;
  }

  cerrarModal(): void {
    this.modalAbierto = false;
    this.modoEdicion = false;
    this.idMonitorEditando = null;
    this.limpiarFormulario();
  }

  guardarMonitor(): void {
    const nombre = this.nuevoMonitor.name.trim();
    const email = this.nuevoMonitor.email.trim();
    const telefono = this.nuevoMonitor.phone.trim();

    if (!nombre || !email || !telefono) {
      return;
    }

    if (this.modoEdicion && this.idMonitorEditando !== null) {
      const indice = this.monitores.findIndex(
        monitor => monitor.id === this.idMonitorEditando
      );

      if (indice !== -1) {
        this.monitores[indice] = {
          ...this.monitores[indice],
          name: nombre,
          email: email,
          phone: telefono
        };
      }

    } else {
      const nuevoId = this.monitores.length > 0
        ? Math.max(...this.monitores.map(monitor => monitor.id ?? 0)) + 1
        : 1;

      const monitor: Monitor = {
        id: nuevoId,
        name: nombre,
        email: email,
        phone: telefono,
        photo: ''
      };

      this.monitores.push(monitor);
    }

    this.monitorService.guardarMonitores(this.monitores);

    this.terminoBusqueda = '';
    this.indiceActual = Math.max(0, this.monitores.length - 3);

    this.cerrarModal();
  }

  abrirConfirmacionBorrado(monitor: Monitor): void {
    this.monitorPendienteBorrado = monitor;
    this.borradoBloqueado = false;
    this.modalBorradoAbierto = true;
  }

  confirmarEliminacion(): void {
    if (!this.monitorPendienteBorrado) {
      return;
    }

    const id = this.monitorPendienteBorrado.id;

    if (id === undefined || this.monitorService.tieneActividadesAsignadas(id)) {
      this.borradoBloqueado = true;
      return;
    }

    this.monitores = this.monitores.filter(
      monitor => monitor.id !== id
    );

    this.monitorService.guardarMonitores(this.monitores);

    this.indiceActual = Math.min(
      this.indiceActual,
      Math.max(0, this.monitoresFiltrados.length - 1)
    );

    this.cerrarConfirmacionBorrado();
  }

  cerrarConfirmacionBorrado(): void {
    this.modalBorradoAbierto = false;
    this.monitorPendienteBorrado = null;
    this.borradoBloqueado = false;
  }

  private limpiarFormulario(): void {
    this.nuevoMonitor = {
      name: '',
      email: '',
      phone: ''
    };
  }
}
