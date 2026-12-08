import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent } from '@ionic/angular';
import { Storage } from '@ionic/storage-angular';
import { PointsService } from '../services/points';

interface Sticker {
  id: number;
  name: string;
  image: string;
  price: number;
  category: string;
}

@Component({
  selector: 'app-sticker-shop',
  templateUrl: './sticker-shop.page.html',
  styleUrls: ['./sticker-shop.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonContent
  ]
})
export class StickerShopPage implements OnInit {

 stickers: Sticker[] = [
  {
    id: 1,
    name: 'Mr. Drool',
    image: 'assets/stickers/sticker1.png',
    price: 30,
    category: 'Hamster'
  },
  {
    id: 2,
    name: 'Mr. Mischief',
    image: 'assets/stickers/sticker2.png',
    price: 30,
    category: 'Hamster'
  },
  {
    id: 3,
    name: 'Mr. Cheeky',
    image: 'assets/stickers/sticker3.png',
    price: 20,
    category: 'Hamster'
  },
  {
    id: 4,
    name: 'Mr. Heart',
    image: 'assets/stickers/sticker4.png',
    price: 25,
    category: 'Hamster'
  }
];

  ownedStickers: number[] = [];
  message: string = '';

  constructor(
    public pointsService: PointsService,
    private storage: Storage
  ) {}

  async ngOnInit() {
  await this.pointsService.initializeStorage();

  const savedStickers = await this.storage.get('ownedStickers');

  if (savedStickers !== null) {
    this.ownedStickers = savedStickers;
  }
}
async ionViewWillEnter() {
  await this.pointsService.refreshPoints();
}

  async buySticker(sticker: Sticker) {

    if (this.ownedStickers.includes(sticker.id)) {
      return;
    }

    const purchased = await this.pointsService.spendPoints(sticker.price);

    if (!purchased) {
      this.message = 'Not enough points! Complete more tasks to earn points ♡';
      return;
    }

    this.ownedStickers.push(sticker.id);

    await this.storage.set('ownedStickers', this.ownedStickers);

    this.message = `You bought ${sticker.name}! ♡`;
  }

  isOwned(id: number): boolean {
    return this.ownedStickers.includes(id);
  }

  
}