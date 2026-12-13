
import { Component } from '@angular/core';

@Component({
  selector: 'app-actividades',
  imports: [],
  templateUrl: './actividades.html',
  styleUrl: './actividades.scss'
})
export class Actividades {

  fechaActual = new Date();
  mesCalendario = new Date();

  horarioSeleccionado: string | null = null;

  diasSemana = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];

  horarios = [
    { nombre: 'Mañana', inicio: '10:00', fin: '11:30' },
    { nombre: 'Mediodía', inicio: '13:30', fin: '15:00' },
    { nombre: 'Tarde', inicio: '17:30', fin: '19:00' }
  ];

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
  }

  esDiaSeleccionado(dia: number): boolean {
    return (
      this.fechaActual.getDate() === dia &&
      this.fechaActual.getMonth() === this.mesCalendario.getMonth() &&
      this.fechaActual.getFullYear() === this.mesCalendario.getFullYear()
    );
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
  }

  seleccionarHorario(inicio: string, fin: string): void {
    this.horarioSeleccionado = `${inicio}-${fin}`;
  }
}
