import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent } from '@ionic/angular';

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
export class HomePage {

  newTask: string = '';

  tasks: Task[] = [];

  points: number = 0;
  pointsPerTask: number = 10;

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

  addTask() {
    const title = this.newTask.trim();

    if (!title) return;

    this.tasks.push({
      id: Date.now(),
      title: title,
      completed: false,
      rewardClaimed: false
    });

    this.newTask = '';
  }

  toggleTask(task: Task, event: Event) {
    const checkbox = event.target as HTMLInputElement;

    task.completed = checkbox.checked;

    if (task.completed && !task.rewardClaimed) {
      this.points += this.pointsPerTask;
      task.rewardClaimed = true;
    }
  }

  deleteTask(id: number) {
    this.tasks = this.tasks.filter(task => task.id !== id);
  }

}