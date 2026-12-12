import { Injectable } from '@angular/core';
import { Monitor } from '../models/monitor';

@Injectable({
  providedIn: 'root'
})
export class MonitorService {

  private readonly claveLocalStorage = 'monitores';

  private monitoresIniciales: Monitor[] = [
    {
      id: 1,
      name: 'Carlos García',
      email: 'carlos@example.com',
      phone: '600123456',
      photo: 'https://randomuser.me/api/portraits/men/32.jpg'
    },
    {
      id: 2,
      name: 'Laura Martínez',
      email: 'laura@example.com',
      phone: '600234567',
      photo: 'https://randomuser.me/api/portraits/women/44.jpg'
    },
    {
      id: 3,
      name: 'Javier López',
      email: 'javier@example.com',
      phone: '600345678',
      photo: 'https://randomuser.me/api/portraits/men/46.jpg'
    },
    {
      id: 4,
      name: 'Ana Fernández',
      email: 'ana@example.com',
      phone: '600456789',
      photo: 'https://randomuser.me/api/portraits/women/68.jpg'
    },
    {
      id: 5,
      name: 'David Sánchez',
      email: 'david@example.com',
      phone: '600567890',
      photo: 'https://randomuser.me/api/portraits/men/75.jpg'
    }
  ];

  constructor() {
    this.inicializarMonitores();
  }

  private inicializarMonitores() {
    const datosGuardados = localStorage.getItem(this.claveLocalStorage);

    if (datosGuardados === null) {
      this.guardarMonitores(this.monitoresIniciales);
    }
  }

  obtenerMonitores(): Monitor[] {
    const datosGuardados = localStorage.getItem(this.claveLocalStorage);

    if (datosGuardados) {
      try {
        return JSON.parse(datosGuardados) as Monitor[];
      } catch {
        this.guardarMonitores(this.monitoresIniciales);
      }
    }

    return [...this.monitoresIniciales];
  }

  guardarMonitores(monitores: Monitor[]) {
    localStorage.setItem(
      this.claveLocalStorage,
      JSON.stringify(monitores)
    );
  }
}