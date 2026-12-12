
import { Monitor } from './monitor';
import { TipoActividad } from './tipo-actividad';

export interface Actividad {
  id: number;
  activity_type: TipoActividad;
  monitors: Monitor[];
  date_start: string;
  date_end: string;
}

export interface ActividadNueva {
  id?: number;
  activity_type_id: number;
  monitors_id: number[];
  date_start: string;
  date_end: string;
}
