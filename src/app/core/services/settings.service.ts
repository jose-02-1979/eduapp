import { Injectable, inject } from '@angular/core';

import { UserSettings } from '../models/models';
import { AuthService } from './auth.service';
import { DatabaseService } from './database.service';

@Injectable({ providedIn: 'root' })
export class SettingsService {
  private db = inject(DatabaseService);
  private auth = inject(AuthService);

  actual: UserSettings = { user_id: 0, color: '#3880ff', fuente: 'Arial', tamano: 16, alto_contraste: 0 };

  /** Carga la configuración del usuario desde SQLite y la aplica */
  async cargar(): Promise<void> {
    const u = this.auth.usuarioActual;
    if (!u) return;
    const filas = await this.db.consultar<UserSettings>('SELECT * FROM settings WHERE user_id = ?', [u.id]);
    if (filas.length) this.actual = filas[0];
    this.aplicar();
  }

  /** Guarda en SQLite y aplica */
  async guardar(): Promise<void> {
    const u = this.auth.usuarioActual;
    if (!u) return;
    const s = this.actual;
    await this.db.ejecutar(
      'UPDATE settings SET color = ?, fuente = ?, tamano = ?, alto_contraste = ? WHERE user_id = ?',
      [s.color, s.fuente, s.tamano, s.alto_contraste, u.id],
    );
    this.aplicar();
  }

  /** Cambia las variables CSS de toda la app */
  aplicar(): void {
    const r = document.documentElement.style;
    const s = this.actual;
    r.setProperty('--ion-color-primary', s.color);
    r.setProperty('--ion-font-family', s.fuente);
    r.setProperty('--app-font-size', s.tamano + 'px');
    r.setProperty('--app-bg', s.alto_contraste ? '#000000' : '#f8fafc');
    r.setProperty('--app-text', s.alto_contraste ? '#ffffff' : '#1f2937');
    r.setProperty('--app-card', s.alto_contraste ? '#1a1a1a' : '#ffffff');
  }
}