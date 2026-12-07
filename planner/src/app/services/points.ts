import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class PointsService {

  points: number = 0;

  pointsPerTask: number = 10;

  awardPoints() {
    this.points += this.pointsPerTask;
  }

}