import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';

@Component({
  selector: 'app-ingreso-avisos',
  templateUrl: './ingreso-avisos.page.html',
  styleUrls: ['./ingreso-avisos.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule]
})
export class IngresoAvisosPage implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
