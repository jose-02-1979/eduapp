import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { IonButton, IonContent, IonInput, IonItem, IonText } from '@ionic/angular';

import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
  imports: [FormsModule, RouterLink, IonContent, IonItem, IonInput, IonButton, IonText],
})
export class RegisterPage {
  private auth = inject(AuthService);
  private router = inject(Router);

  nombre = '';
  correo = '';
  password = '';
  error = '';

  async registrar(): Promise<void> {
    if (!this.nombre || !this.correo || this.password.length < 4) {
      this.error = 'Complete todos los campos (contraseña mínimo 4 caracteres).';
      return;
    }
    const err = await this.auth.registrar(this.nombre, this.correo, this.password);
    if (err) {
      this.error = err;
      return;
    }
    this.router.navigateByUrl('/login');
  }
}