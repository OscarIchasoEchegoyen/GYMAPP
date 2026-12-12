
import { Injectable } from '@angular/core';
import { Monitor } from '../models/monitor';

@Injectable({
  providedIn: 'root'
})
export class MonitorService {

  private readonly claveLocalStorage = 'monitores';
  private readonly claveActividades = 'actividades';

  private monitoresIniciales: Monitor[] = [
    {
      id: 1,
      name: 'Carlos Garcia',
      email: 'carlos@example.com',
      phone: '600123456',
      photo: ''
    },
    {
      id: 2,
      name: 'Laura Martinez',
      email: 'laura@example.com',
      phone: '600234567',
      photo: ''
    },
    {
      id: 3,
      name: 'Javier Lopez',
      email: 'javier@example.com',
      phone: '600345678',
      photo: ''
    },
    {
      id: 4,
      name: 'Ana Fernandez',
      email: 'ana@example.com',
      phone: '600456789',
      photo: ''
    },
    {
      id: 5,
      name: 'David Sanchez',
      email: 'david@example.com',
      phone: '600567890',
      photo: ''
    }
  ];

  constructor() {
    this.inicializarMonitores();
  }

  private inicializarMonitores(): void {
    const datosGuardados = localStorage.getItem(this.claveLocalStorage);

    if (datosGuardados === null) {
      this.guardarMonitores(this.monitoresIniciales);
    }
  }

  obtenerMonitores(): Monitor[] {
    const datosGuardados = localStorage.getItem(this.claveLocalStorage);

    if (datosGuardados !== null) {
      try {
        return JSON.parse(datosGuardados) as Monitor[];
      } catch {
        this.guardarMonitores(this.monitoresIniciales);
      }
    }

    return [...this.monitoresIniciales];
  }

  guardarMonitores(monitores: Monitor[]): void {
    localStorage.setItem(
      this.claveLocalStorage,
      JSON.stringify(monitores)
    );
  }

  tieneActividadesAsignadas(idMonitor: number): boolean {
    const datosActividades = localStorage.getItem(this.claveActividades);

    if (datosActividades === null) {
      return false;
    }

    try {
      const actividades: unknown = JSON.parse(datosActividades);

      if (!Array.isArray(actividades)) {
        return true;
      }

      for (const actividad of actividades) {
        if (typeof actividad !== 'object' || actividad === null) {
          return true;
        }

        const datos = actividad as {
          monitors?: { id?: number }[];
          monitors_id?: number[];
        };

        if (Array.isArray(datos.monitors)) {
          if (datos.monitors.some(monitor => monitor?.id === idMonitor)) {
            return true;
          }
        } else if (Array.isArray(datos.monitors_id)) {
          if (datos.monitors_id.includes(idMonitor)) {
            return true;
          }
        } else {
          return true;
        }
      }

      return false;

    } catch {
      return true;
    }
  }
}
