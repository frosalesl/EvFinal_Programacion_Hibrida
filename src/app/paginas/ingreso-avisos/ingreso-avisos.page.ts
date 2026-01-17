import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { IonicModule, NavController } from '@ionic/angular';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { PublicacionesService } from '../../servicios/publicaciones';
import { addIcons } from 'ionicons'; 
import { camera, arrowBackOutline } from 'ionicons/icons';

@Component({
  selector: 'app-ingreso-avisos',
  standalone: true,
  imports: 
    [ CommonModule, IonicModule, ReactiveFormsModule ], //Se implementa ReactiveFormsModule para gestionar la entrada de datos del formulario
  templateUrl: './ingreso-avisos.page.html',
  styleUrls: ['./ingreso-avisos.page.scss']
})
export class IngresoAvisosPage {
  formulario: FormGroup;
  imagen: string | null = null;

  constructor(
    private fb: FormBuilder,
    private navCtrl: NavController,
    private publicacionesService: PublicacionesService
  ) {
    // Se registran los íconos para que sean visibles.
    addIcons({ camera, 'arrow-back': arrowBackOutline });

    this.formulario = this.fb.group({
      titulo: ['', [Validators.required, Validators.minLength(5)]],
      descripcion: ['', [Validators.required, Validators.minLength(20)]]
    });
  }

  async tomarFoto() {
    try {
      const foto = await Camera.getPhoto({
        quality: 70,
        resultType: CameraResultType.DataUrl,
        source: CameraSource.Camera
      });
      this.imagen = foto.dataUrl!;
    } catch (error) {
      console.log('Cámara cancelada');
    }
  }

  guardar() {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }

    const nueva = {
      id: Date.now(),
      titulo: this.formulario.value.titulo,
      descripcion: this.formulario.value.descripcion,
      imagen: this.imagen || 'assets/img/placeholder.png',
      fecha: new Date().toISOString()
    };

    this.publicacionesService.agregarPublicacion(nueva);
    this.navCtrl.navigateBack('/home');
  }
}