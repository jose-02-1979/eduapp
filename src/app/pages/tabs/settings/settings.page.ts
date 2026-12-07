import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonToolbar, IonTitle } from '@ionic/angular';

import { SettingsService } from '../../../core/services/settings.service';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.page.html',
  styleUrls: ['./settings.page.scss'],
  imports: [IonTitle, IonToolbar, IonHeader, FormsModule, IonContent],
})
export class SettingsPage {
  private settings = inject(SettingsService);

  fuentes = ['Arial', 'Verdana', 'Georgia', 'Courier New', 'Comic Sans MS'];

  get s() {
    return this.settings.actual;
  }

  guardar(): void {
    this.settings.guardar();
  }

  alternarContraste(): void {
    this.settings.actual.alto_contraste = this.s.alto_contraste ? 0 : 1;
    this.guardar();
  }
}