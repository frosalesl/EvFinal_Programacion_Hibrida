import { Component, Input, Output, EventEmitter } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { Publicacion } from '../../modelos/publicacion'; // Usa tu interfaz

@Component({
  selector: 'app-publicacion-item',
  standalone: true,
  imports: [IonicModule, CommonModule],
  templateUrl: './publicacion-item.component.html',
  styleUrls: ['./publicacion-item.component.scss']
})
export class PublicacionItemComponent {
  // Solo recibimos datos, no definimos cómo se ven aquí
  @Input() publicacion!: Publicacion;
  @Input() indice!: number;

  // Solo avisamos que se quiere eliminar, la lógica de borrar la tiene el padre
  @Output() eliminar = new EventEmitter<number>();

  eliminarPublicacion() {
    this.eliminar.emit(this.indice);
  }
}