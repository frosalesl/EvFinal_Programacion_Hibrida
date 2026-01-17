import { Component } from '@angular/core'; 
import { CommonModule } from '@angular/common';
import { IonicModule, AlertController } from '@ionic/angular';
import { Router } from '@angular/router'; 
import { addIcons } from 'ionicons'; 
import { add, trashOutline } from 'ionicons/icons';
import { PublicacionesService } from '../servicios/publicaciones'; 
import { PublicacionItemComponent } from '../componentes/publicacion-item/publicacion-item.component'; 

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, PublicacionItemComponent] 
})
export class HomePage {

  constructor(
    private alertCtrl: AlertController,
    private router: Router,
    private publicacionesService: PublicacionesService // Se deja como privado por buena práctica
  ) {
    addIcons({ add, trashOutline });
  }

  // Se usa un Getter para que el HTML siempre tenga la lista actualizada del servicio
  get listaPublicaciones() {
    return this.publicacionesService.listaPublicaciones;
  }

  navegar() {
    this.router.navigate(['/ingreso-avisos']);
  }

  async confirmarEliminacion(index: number) {
    const alert = await this.alertCtrl.create({
      header: 'Confirmar',
      subHeader: '¿Deseas eliminar esta publicación?',
      message: 'Esta acción no se puede deshacer.',
      buttons: [
        { text: 'No', role: 'cancel' },
        {
          text: 'Sí, eliminar',
          role: 'destructive',
          handler: () => {
            this.publicacionesService.borrarPublicacion(index);
          }
        }
      ]
    });
    await alert.present();
  }
}