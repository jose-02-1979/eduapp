import { Component, inject } from '@angular/core';
import { IonContent, IonHeader, IonToolbar, IonTitle } from '@ionic/angular';

import { AuthService } from '../../../core/services/auth.service';
import { CURSOS } from '../../../data/demo';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  imports: [IonTitle, IonToolbar, IonHeader, IonContent],
})
export class HomePage {
  private auth = inject(AuthService);
  cursos = CURSOS;

  get nombre(): string {
    return this.auth.usuarioActual?.nombre ?? 'Estudiante';
  }
}