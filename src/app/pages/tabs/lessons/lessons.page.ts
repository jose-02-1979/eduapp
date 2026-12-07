import { Component } from '@angular/core';
import { IonContent, IonHeader, IonToolbar, IonTitle } from '@ionic/angular';

import { CURSOS } from '../../../data/demo';

@Component({
  selector: 'app-lessons',
  templateUrl: './lessons.page.html',
  styleUrls: ['./lessons.page.scss'],
  imports: [IonTitle, IonToolbar, IonHeader, IonContent],
})
export class LessonsPage {
  cursos = CURSOS;
}