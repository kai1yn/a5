import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent } from '@ionic/angular';
import { Storage } from '@ionic/storage-angular';

import { PointsService } from '../services/points';

interface Task {
  id: number;
  title: string;
  completed: boolean;
  rewardClaimed: boolean;
}

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonContent
  ]
})
export class HomePage implements OnInit {

  newTask: string = '';
  tasks: Task[] = [];

  constructor(
  private storage: Storage,
  public pointsService: PointsService,
  private cdr: ChangeDetectorRef
) {}

  // Keep compatibility with your existing HTML ({{ points }})
  get points(): number {
    return this.pointsService.points;
  }

async ngOnInit() {
  await this.pointsService.initializeStorage();
  await this.loadTasks();

  this.cdr.detectChanges();
}
async loadTasks() {
  const savedTasks = await this.storage.get('plannerTasks');

  if (savedTasks !== null) {
    this.tasks = savedTasks;
  }

  this.cdr.detectChanges();
}

async saveTasks() {
  await this.pointsService.initializeStorage();

  await this.storage.set('plannerTasks', this.tasks);
}

  get completedTasks(): number {
    return this.tasks.filter(task => task.completed).length;
  }

  get progress(): number {
    if (this.tasks.length === 0) return 0;

    return (this.completedTasks / this.tasks.length) * 100;
  }

  get today(): string {
    return new Date().toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric'
    });
  }

  async addTask() {
    const title = this.newTask.trim();

    if (!title) return;

    this.tasks.push({
      id: Date.now(),
      title: title,
      completed: false,
      rewardClaimed: false
    });

    this.newTask = '';

    await this.saveTasks();
  }

  async toggleTask(task: Task, event: Event) {
    const checkbox = event.target as HTMLInputElement;

    task.completed = checkbox.checked;

    if (task.completed && !task.rewardClaimed) {
      await this.pointsService.awardPoints();
      task.rewardClaimed = true;
    }

    await this.saveTasks();
  }

  async deleteTask(id: number) {
    this.tasks = this.tasks.filter(task => task.id !== id);

    await this.saveTasks();
  }

}