import { Component, inject, OnInit } from '@angular/core';
import { IonLabel, IonTabBar, IonTabButton, IonTabs } from '@ionic/angular';

import { SettingsService } from '../../../core/services/settings.service';

@Component({
  selector: 'app-tabs',
  templateUrl: './tabs.page.html',
  styleUrls: ['./tabs.page.scss'],
  imports: [IonTabs, IonTabBar, IonTabButton, IonLabel],
})
export class TabsPage implements OnInit {
  private settings = inject(SettingsService);

  ngOnInit(): void {
    this.settings.cargar();
  }
}