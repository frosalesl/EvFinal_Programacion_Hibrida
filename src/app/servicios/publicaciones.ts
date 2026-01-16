import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';
import { Publicacion } from '../modelos/publicacion';

@Injectable({
  providedIn: 'root'
})
export class PublicacionesService {
  private clave = 'publicaciones';
  // Lista local para acceso rápido
  private _publicaciones: Publicacion[] = [];

  constructor() {
    this.cargarDatos();
  }

  // Getter para obtener la lista desde cualquier parte
  get listaPublicaciones() {
    return this._publicaciones;
  }

  // Carga inicial (se ejecuta una sola vez al abrir la app)
  private async cargarDatos() {
    const { value } = await Preferences.get({ key: this.clave });
    this._publicaciones = value ? JSON.parse(value) : [];
  }

  // Agregar y guardar (Punto de Persistencia)
  async agregarPublicacion(nueva: Publicacion) {
    this._publicaciones.unshift(nueva); // Agrega al inicio
    await this.sincronizar();
  }

  // Eliminar y guardar (Evento click para borrar)
  async borrarPublicacion(index: number) {
    this._publicaciones.splice(index, 1);
    await this.sincronizar();
  }

  // Guarda la lista actual en el almacenamiento del equipo
  private async sincronizar() {
    await Preferences.set({
      key: this.clave,
      value: JSON.stringify(this._publicaciones)
    });
  }
}