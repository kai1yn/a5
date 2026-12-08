import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent } from '@ionic/angular';
import { Storage } from '@ionic/storage-angular';

import {
  CdkDrag,
  CdkDropList,
  CdkDragPreview,
  CdkDragDrop,
  moveItemInArray
} from '@angular/cdk/drag-drop';

interface Sticker {
  id: number;
  name: string;
  image: string;
  category: string;
}

@Component({
  selector: 'app-sticker-book',
  templateUrl: './sticker-book.page.html',
  styleUrls: ['./sticker-book.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonContent,
    CdkDrag,
    CdkDropList,
    CdkDragPreview
  ]
})
export class StickerBookPage implements OnInit {

  stickers: Sticker[] = [
    { id: 1, name: 'Mr. Drool', image: 'assets/stickers/sticker1.png', category: 'Hamster' },
    { id: 2, name: 'Mr. Mischief', image: 'assets/stickers/sticker2.png', category: 'Hamster' },
    { id: 3, name: 'Mr. Cheeky', image: 'assets/stickers/sticker3.png', category: 'Hamster' },
    { id: 4, name: 'Mr. Heart', image: 'assets/stickers/sticker4.png', category: 'Hamster' },
    { id: 5, name: 'Ms. Yummy', image: 'assets/stickers/calico1.png', category: 'Calico' },
    { id: 6, name: 'Ms. Silly', image: 'assets/stickers/calico2.png', category: 'Calico' },
    { id: 7, name: 'Ms. Fancy', image: 'assets/stickers/calico3.png', category: 'Calico' },
    { id: 8, name: 'Ms. Cozy', image: 'assets/stickers/calico4.png', category: 'Calico' },
    { id: 9, name: 'Skitty', image: 'assets/stickers/pokemon1.png', category: 'Pokemon' },
    { id: 10, name: 'Piplup', image: 'assets/stickers/pokemon2.png', category: 'Pokemon' },
    { id: 11, name: 'Sandshrew', image: 'assets/stickers/pokemon3.png', category: 'Pokemon' },
    { id: 12, name: 'Whismur', image: 'assets/stickers/pokemon4.png', category: 'Pokemon' }
  
  ];

  ownedStickers: number[] = [];

  constructor(
    private storage: Storage,
    private cdr: ChangeDetectorRef
  ) {}

  async ngOnInit() {
    await this.loadOwnedStickers();
  }

  async ionViewWillEnter() {
    await this.loadOwnedStickers();
  }

  async loadOwnedStickers() {
  await this.storage.create();

  // Load purchased stickers
  const savedStickers = await this.storage.get('ownedStickers');

  this.ownedStickers = Array.isArray(savedStickers)
    ? savedStickers.map(Number)
    : [];

  // Load saved sticker arrangement
  const savedOrder = await this.storage.get('stickerOrder');

  if (Array.isArray(savedOrder)) {
    const orderMap = new Map(
      savedOrder.map((id: number, index: number) => [Number(id), index])
    );

    this.stickers.sort((a, b) =>
      (orderMap.get(a.id) ?? 999) - (orderMap.get(b.id) ?? 999)
    );
  }

  this.cdr.detectChanges();
}

  get myStickers(): Sticker[] {
    return this.stickers.filter(sticker =>
      this.ownedStickers.includes(sticker.id)
    );
  }

  async drop(event: CdkDragDrop<Sticker[]>) {
    moveItemInArray(
      this.stickers,
      event.previousIndex,
      event.currentIndex
    );

    const newOrder = this.stickers.map(sticker => sticker.id);

    await this.storage.set('stickerOrder', newOrder);
  }
}