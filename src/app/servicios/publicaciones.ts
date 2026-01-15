import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';
import { Publicacion } from '../modelos/publicacion';

@Injectable({
  providedIn: 'root'
})
export class PublicacionesService {

  private clave = 'publicaciones';

  async obtenerPublicaciones(): Promise<Publicacion[]> {
    const { value } = await Preferences.get({ key: this.clave });
    return value ? JSON.parse(value) : [];
  }

  async guardarPublicaciones(publicaciones: Publicacion[]): Promise<void> {
    await Preferences.set({
      key: this.clave,
      value: JSON.stringify(publicaciones)
    });
  }
}