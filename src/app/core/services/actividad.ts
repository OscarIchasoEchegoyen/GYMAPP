
import { Injectable } from '@angular/core';
import { Actividad } from '../models/actividad';
import { TipoActividad } from '../models/tipo-actividad';

@Injectable({
  providedIn: 'root'
})
export class ActividadService {

  private readonly claveActividades = 'actividades';
  private readonly claveTipos = 'tiposActividad';

  private readonly tiposIniciales: TipoActividad[] = [
    { id: 1, name: 'BodyPump', 'number-monitors': 2 },
    { id: 2, name: 'Spinning', 'number-monitors': 1 },
    { id: 3, name: 'Yoga', 'number-monitors': 1 },
    { id: 4, name: 'Zumba', 'number-monitors': 1 },
    { id: 5, name: 'Pilates', 'number-monitors': 1 }
  ];

  constructor() {
    this.inicializarTipos();
    this.inicializarActividades();
  }

  private inicializarTipos(): void {
    const datosGuardados = localStorage.getItem(this.claveTipos);

    if (datosGuardados === null) {
      this.guardarTiposActividad(this.tiposIniciales);
    }
  }

  private inicializarActividades(): void {
    const datosGuardados = localStorage.getItem(this.claveActividades);

    if (datosGuardados === null) {
      this.guardarActividades([]);
    }
  }

  obtenerTiposActividad(): TipoActividad[] {
    const datosGuardados = localStorage.getItem(this.claveTipos);

    if (datosGuardados !== null) {
      try {
        const tipos: unknown = JSON.parse(datosGuardados);

        if (Array.isArray(tipos)) {
          return tipos as TipoActividad[];
        }
      } catch {
        // Se recuperan los tipos iniciales si los datos no son válidos.
      }
    }

    this.guardarTiposActividad(this.tiposIniciales);
    return [...this.tiposIniciales];
  }

  guardarTiposActividad(tipos: TipoActividad[]): void {
    localStorage.setItem(this.claveTipos, JSON.stringify(tipos));
  }

  obtenerActividades(): Actividad[] {
    const datosGuardados = localStorage.getItem(this.claveActividades);

    if (datosGuardados !== null) {
      try {
        const actividades: unknown = JSON.parse(datosGuardados);

        if (Array.isArray(actividades)) {
          return actividades as Actividad[];
        }
      } catch {
        return [];
      }
    }

    return [];
  }

  guardarActividades(actividades: Actividad[]): void {
    localStorage.setItem(
      this.claveActividades,
      JSON.stringify(actividades)
    );
  }

  obtenerActividadesPorFecha(fecha: string): Actividad[] {
    return this.obtenerActividades().filter(actividad =>
      actividad.date_start.startsWith(fecha)
    );
  }
}
