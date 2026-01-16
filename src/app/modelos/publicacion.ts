export interface Publicacion {
  id: number;
  titulo: string;
  descripcion: string;
  fecha: string;    // Cambiado a string para compatibilidad con JSON y Pipes
  imagen?: string;  // Usamos 'imagen' para que coincida con tu HTML previo
}