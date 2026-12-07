import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { IonButton, IonContent, IonInput, IonItem, IonText, IonHeader, IonToolbar } from '@ionic/angular';

import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  imports: [IonToolbar, IonHeader, FormsModule, RouterLink, IonContent, IonItem, IonInput, IonButton, IonText],
})
export class LoginPage {
  private auth = inject(AuthService);
  private router = inject(Router);

  correo = '';
  password = '';
  error = '';

  async entrar(): Promise<void> {
    const err = await this.auth.iniciarSesion(this.correo, this.password);
    if (err) {
      this.error = err;
      return;
    }
    this.router.navigateByUrl('/home');
  }
}