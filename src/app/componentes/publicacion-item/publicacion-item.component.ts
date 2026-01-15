import { Component, Input, Output, EventEmitter } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-publicacion-item',
  standalone: true,
  imports: [IonicModule, CommonModule],
  templateUrl: './publicacion-item.component.html',
  styleUrls: ['./publicacion-item.component.scss']
})
export class PublicacionItemComponent {

  @Input() publicacion: any;
  @Input() indice!: number;

  @Output() eliminar = new EventEmitter<number>();

  eliminarPublicacion() {
    this.eliminar.emit(this.indice);
  }
}