import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, AlertController } from '@ionic/angular';
import { Router } from '@angular/router'; 
import { addIcons } from 'ionicons'; 
import { add, trashOutline } from 'ionicons/icons'; // Importamos ambos iconos

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule]
})
export class HomePage {

  avisos = [
    { titulo: 'Primer aviso', fecha: new Date(), imagen: '' },
    { titulo: 'Segundo aviso', fecha: new Date(), imagen: '' }
  ];

  constructor(
    private alertCtrl: AlertController,
    private router: Router 
  ) {
    // Registramos ambos iconos aquí
    addIcons({ add, trashOutline });
  }

  // Esta función debe llamarse igual que en el (click) de tu HTML
  navegar() {
    this.router.navigate(['/ingreso-avisos']);
  }

  async confirmarEliminacion(index: number) {
    const alert = await this.alertCtrl.create({
      header: 'Confirmar',
      message: '¿Eliminar esta publicación?',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Eliminar',
          handler: () => {
            this.avisos.splice(index, 1);
          }
        }
      ]
    });
    await alert.present();
  }
}