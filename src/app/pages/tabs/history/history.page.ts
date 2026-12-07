import { DatePipe } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { IonContent } from '@ionic/angular';

import { AccessLog } from '../../../core/models/models';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-history',
  templateUrl: './history.page.html',
  styleUrls: ['./history.page.scss'],
  imports: [IonContent, DatePipe],
})
export class HistoryPage implements OnInit {
  private auth = inject(AuthService);
  registros = signal<AccessLog[]>([]);

  ngOnInit(): void {
    this.cargar();
  }

  ionViewWillEnter(): void {
    this.cargar();
  }

  async cargar(): Promise<void> {
    try {
      this.registros.set(await this.auth.historial());
    } catch (e) {
      console.error('Error al cargar el historial', e);
    }
  }
}