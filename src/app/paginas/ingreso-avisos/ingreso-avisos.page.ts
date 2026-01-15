import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { IonicModule, NavController } from '@ionic/angular';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';

@Component({
  selector: 'app-ingreso-avisos',
  standalone: true,
  imports: [
    CommonModule,
    IonicModule,
    ReactiveFormsModule
  ],
  templateUrl: './ingreso-avisos.page.html',
  styleUrls: ['./ingreso-avisos.page.scss']
})
export class IngresoAvisosPage {

  formulario: FormGroup;
  imagen: string | null = null;

  constructor(
    private fb: FormBuilder,
    private navCtrl: NavController
  ) {
    this.formulario = this.fb.group({
      titulo: ['', Validators.required],
      descripcion: ['', Validators.required]
    });
  }

  // 📷 CÁMARA
  async tomarFoto() {
    const foto = await Camera.getPhoto({
      quality: 70,
      resultType: CameraResultType.DataUrl,
      source: CameraSource.Camera
    });

    this.imagen = foto.dataUrl!;
  }

  // 💾 GUARDAR PUBLICACIÓN
  guardar() {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }

    const nuevaPublicacion = {
      titulo: this.formulario.value.titulo,
      descripcion: this.formulario.value.descripcion,
      imagen: this.imagen,
      fecha: new Date()
    };

    console.log('Publicación guardada:', nuevaPublicacion);

    // volver al home
    this.navCtrl.navigateBack('/home');
  }
}
