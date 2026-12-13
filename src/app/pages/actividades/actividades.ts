
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { Actividad } from '../../core/models/actividad';
import { Monitor } from '../../core/models/monitor';
import { TipoActividad } from '../../core/models/tipo-actividad';

import { ActividadService } from '../../core/services/actividad';
import { MonitorService } from '../../core/services/monitor';

import { Modal } from '../../shared/modal/modal';
import { ActividadCard } from './actividad-card/actividad-card';

@Component({
  selector: 'app-actividades',
  imports: [ActividadCard, Modal, FormsModule],
  templateUrl: './actividades.html',
  styleUrl: './actividades.scss'
})
export class Actividades {
  fechaActual = new Date();
  mesCalendario = new Date();

  horarioSeleccionado: string | null = null;
  actividadEnEdicion: Actividad | null = null;

  modalAbierto = false;
  mensajeError = '';

  tipos: TipoActividad[] = [];
  monitores: Monitor[] = [];

  tipoSeleccionado = 0;
  monitoresSeleccionados: number[] = [];

  diasSemana = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];

  horarios = [
    { nombre: 'Mañana', inicio: '10:00', fin: '11:30' },
    { nombre: 'Mediodía', inicio: '13:30', fin: '15:00' },
    { nombre: 'Tarde', inicio: '17:30', fin: '19:00' }
  ];

  constructor(
    private actividadService: ActividadService,
    private monitorService: MonitorService
  ) {
    this.tipos = this.actividadService.obtenerTiposActividad();
    this.monitores = this.monitorService.obtenerMonitores();
  }

  get nombreMes(): string {
    return this.mesCalendario.toLocaleDateString('es-ES', {
      month: 'long',
      year: 'numeric'
    });
  }

  get fechaLegible(): string {
    return this.fechaActual.toLocaleDateString('es-ES', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  }

  get fechaSeleccionada(): string {
    const año = this.fechaActual.getFullYear();
    const mes = String(this.fechaActual.getMonth() + 1).padStart(2, '0');
    const dia = String(this.fechaActual.getDate()).padStart(2, '0');

    return `${año}-${mes}-${dia}`;
  }

  get diasCalendario(): (number | null)[] {
    const año = this.mesCalendario.getFullYear();
    const mes = this.mesCalendario.getMonth();

    const primerDia = new Date(año, mes, 1).getDay();
    const desplazamiento = (primerDia + 6) % 7;
    const numeroDias = new Date(año, mes + 1, 0).getDate();

    const dias: (number | null)[] = [];

    for (let i = 0; i < desplazamiento; i++) {
      dias.push(null);
    }

    for (let dia = 1; dia <= numeroDias; dia++) {
      dias.push(dia);
    }

    return dias;
  }

  get posicionesMonitores(): number[] {
    const tipo = this.tipos.find(
      elemento => elemento.id === this.tipoSeleccionado
    );

    const cantidad = tipo?.['number-monitors'] ?? 0;

    return Array.from({ length: cantidad }, (_, indice) => indice);
  }

  obtenerActividad(inicio: string): Actividad | undefined {
    return this.actividadService
      .obtenerActividadesPorFecha(this.fechaSeleccionada)
      .find(actividad => actividad.date_start.substring(11, 16) === inicio);
  }

  cambiarMes(cantidad: number): void {
    this.mesCalendario = new Date(
      this.mesCalendario.getFullYear(),
      this.mesCalendario.getMonth() + cantidad,
      1
    );
  }

  seleccionarDia(dia: number): void {
    this.fechaActual = new Date(
      this.mesCalendario.getFullYear(),
      this.mesCalendario.getMonth(),
      dia
    );

    this.horarioSeleccionado = null;
    this.actividadEnEdicion = null;
  }

  esDiaSeleccionado(dia: number): boolean {
    return this.fechaActual.getDate() === dia &&
      this.fechaActual.getMonth() === this.mesCalendario.getMonth() &&
      this.fechaActual.getFullYear() === this.mesCalendario.getFullYear();
  }

  cambiarDia(cantidad: number): void {
    const nuevaFecha = new Date(this.fechaActual);

    nuevaFecha.setDate(nuevaFecha.getDate() + cantidad);

    this.fechaActual = nuevaFecha;
    this.mesCalendario = new Date(
      nuevaFecha.getFullYear(),
      nuevaFecha.getMonth(),
      1
    );

    this.horarioSeleccionado = null;
    this.actividadEnEdicion = null;
  }

  seleccionarHorario(inicio: string, fin: string): void {
    this.horarioSeleccionado = `${inicio}-${fin}`;
    this.actividadEnEdicion = null;

    this.tipoSeleccionado = 0;
    this.monitoresSeleccionados = [];
    this.mensajeError = '';

    this.modalAbierto = true;
  }

  editarActividad(actividad: Actividad): void {
    this.actividadEnEdicion = actividad;

    this.horarioSeleccionado =
      `${actividad.date_start.substring(11, 16)}-${actividad.date_end.substring(11, 16)}`;

    this.tipoSeleccionado = actividad.activity_type.id;

    this.monitoresSeleccionados = actividad.monitors.map(
      monitor => monitor.id ?? 0
    );

    this.mensajeError = '';
    this.modalAbierto = true;
  }

  cambiarTipo(id: number): void {
    this.tipoSeleccionado = id;
    this.monitoresSeleccionados = [];
    this.mensajeError = '';
  }

  obtenerMonitor(posicion: number): number {
    return this.monitoresSeleccionados[posicion] ?? 0;
  }

  seleccionarMonitor(posicion: number, id: number): void {
    const seleccionados = [...this.monitoresSeleccionados];

    seleccionados[posicion] = id;

    this.monitoresSeleccionados = seleccionados;
    this.mensajeError = '';
  }

  formularioValido(): boolean {
    const tipo = this.tipos.find(
      elemento => elemento.id === this.tipoSeleccionado
    );

    if (!tipo) {
      return false;
    }

    const cantidad = tipo['number-monitors'];

    if (this.monitoresSeleccionados.length !== cantidad) {
      return false;
    }

    if (this.monitoresSeleccionados.some(id => !id)) {
      return false;
    }

    return new Set(this.monitoresSeleccionados).size === cantidad;
  }

  private existeConflictoHorario(): boolean {
    if (!this.horarioSeleccionado) {
      return false;
    }

    const [inicio, fin] = this.horarioSeleccionado.split('-');

    const nuevaFechaInicio = new Date(
      `${this.fechaSeleccionada}T${inicio}:00`
    ).getTime();

    const nuevaFechaFin = new Date(
      `${this.fechaSeleccionada}T${fin}:00`
    ).getTime();

    const actividades = this.actividadService.obtenerActividades();

    return actividades.some(actividad => {
      // No comparar una actividad consigo misma al editarla.
      if (actividad.id === this.actividadEnEdicion?.id) {
        return false;
      }

      // Comprobar si comparten algún monitor.
      const monitoresCoincidentes = actividad.monitors.some(monitor =>
        this.monitoresSeleccionados.includes(monitor.id ?? 0)
      );

      if (!monitoresCoincidentes) {
        return false;
      }

      const actividadInicio = new Date(
        actividad.date_start
      ).getTime();

      const actividadFin = new Date(
        actividad.date_end
      ).getTime();

      // Dos actividades coinciden si sus intervalos se solapan.
      return nuevaFechaInicio < actividadFin &&
        nuevaFechaFin > actividadInicio;
    });
  }

  guardarActividad(): void {
    this.mensajeError = '';

    if (!this.formularioValido() || !this.horarioSeleccionado) {
      return;
    }

    if (this.existeConflictoHorario()) {
      this.mensajeError =
        'Uno de los monitores ya tiene otra actividad asignada en ese horario.';
      return;
    }

    const tipo = this.tipos.find(
      elemento => elemento.id === this.tipoSeleccionado
    );

    if (!tipo) {
      return;
    }

    const monitoresAsignados = this.monitoresSeleccionados
      .map(id => this.monitores.find(monitor => monitor.id === id))
      .filter((monitor): monitor is Monitor => monitor !== undefined);

    const [inicio, fin] = this.horarioSeleccionado.split('-');

    const actividades = this.actividadService.obtenerActividades();

    if (this.actividadEnEdicion) {
      const actividadActualizada: Actividad = {
        ...this.actividadEnEdicion,
        activity_type: tipo,
        monitors: monitoresAsignados,
        date_start: `${this.fechaSeleccionada}T${inicio}:00`,
        date_end: `${this.fechaSeleccionada}T${fin}:00`
      };

      const indice = actividades.findIndex(
        actividad => actividad.id === this.actividadEnEdicion?.id
      );

      if (indice !== -1) {
        actividades[indice] = actividadActualizada;
      }
    } else {
      const nuevoId = actividades.length > 0
        ? Math.max(...actividades.map(actividad => actividad.id)) + 1
        : 1;

      const nuevaActividad: Actividad = {
        id: nuevoId,
        activity_type: tipo,
        monitors: monitoresAsignados,
        date_start: `${this.fechaSeleccionada}T${inicio}:00`,
        date_end: `${this.fechaSeleccionada}T${fin}:00`
      };

      actividades.push(nuevaActividad);
    }

    this.actividadService.guardarActividades(actividades);

    this.cerrarModal();
  }

  eliminarActividad(actividad: Actividad): void {
    const confirmar = confirm('¿Quieres eliminar esta actividad?');

    if (!confirmar) {
      return;
    }

    const actividades = this.actividadService.obtenerActividades();

    const actualizadas = actividades.filter(
      elemento => elemento.id !== actividad.id
    );

    this.actividadService.guardarActividades(actualizadas);
  }

  cerrarModal(): void {
    this.modalAbierto = false;
    this.actividadEnEdicion = null;
    this.horarioSeleccionado = null;
    this.tipoSeleccionado = 0;
    this.monitoresSeleccionados = [];
    this.mensajeError = '';
  }
}
