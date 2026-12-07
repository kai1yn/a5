import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { IonApp, IonRouterOutlet } from '@ionic/angular';
import { PointsService } from './services/points';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  imports: [
    IonApp,
    IonRouterOutlet,
    RouterLink,
    RouterLinkActive
  ],
})
export class AppComponent {

  constructor(public pointsService: PointsService) {}

}