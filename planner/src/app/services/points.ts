import { Injectable } from '@angular/core';
import { Storage } from '@ionic/storage-angular';

@Injectable({
  providedIn: 'root'
})
export class PointsService {

  points: number = 0;
  pointsPerTask: number = 10;

  private storageReady = false;

  constructor(private storage: Storage) {}

  async initializeStorage() {
    if (this.storageReady) return;

    await this.storage.create();

    const savedPoints = await this.storage.get('plannerPoints');

    if (savedPoints !== null) {
      this.points = savedPoints;
    }

    this.storageReady = true;
  }

  async awardPoints() {
    await this.initializeStorage();

    this.points += this.pointsPerTask;

    await this.storage.set('plannerPoints', this.points);
  }

  async spendPoints(amount: number): Promise<boolean> {
    await this.initializeStorage();

    if (this.points < amount) return false;

    this.points -= amount;

    await this.storage.set('plannerPoints', this.points);

    return true;
  }
  async refreshPoints() {
  await this.initializeStorage();

  const savedPoints = await this.storage.get('plannerPoints');

  if (savedPoints !== null) {
    this.points = savedPoints;
  }
}
}