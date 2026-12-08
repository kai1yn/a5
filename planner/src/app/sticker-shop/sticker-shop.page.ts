import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent, ToastController } from '@ionic/angular';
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
    category: 'Hamster',
    price: 30
  },
  {
    id: 2,
    name: 'Mr. Mischief',
    image: 'assets/stickers/sticker2.png',
    category: 'Hamster',
    price: 30
  },
  {
    id: 3,
    name: 'Mr. Cheeky',
    image: 'assets/stickers/sticker3.png',
    category: 'Hamster',
    price: 30
  },
  {
    id: 4,
    name: 'Mr. Heart',
    image: 'assets/stickers/sticker4.png',
    category: 'Hamster',
    price: 30
  },
  {
    id: 5,
    name: 'Ms. Yummy',
    image: 'assets/stickers/calico1.png',
    category: 'Calico',
    price: 50
  },
  {
    id: 6,
    name: 'Ms. Silly',
    image: 'assets/stickers/calico2.png',
    category: 'Calico',
    price: 50
  },
  {
    id: 7,
    name: 'Ms. Fancy',
    image: 'assets/stickers/calico3.png',
    category: 'Calico',
    price: 50 
  },
  {
    id: 8,
    name: 'Ms. Cozy',
    image: 'assets/stickers/calico4.png',
    category: 'Calico' ,
    price: 50 
  },
  {
    id: 9,
    name: 'Skitty',
    image: 'assets/stickers/pokemon1.png',
    category: 'Pokemon' ,
    price: 80 
  },
  {
    id: 10,
    name: 'Piplup',
    image: 'assets/stickers/pokemon2.png',
    category: 'Pokemon' ,
    price: 80 
  },
  {
    id: 11,
    name: 'Sandshrew',
    image: 'assets/stickers/pokemon3.png',
    category: 'Pokemon' ,
    price: 80 
  },
  {
    id: 12,
    name: 'Whismur',
    image: 'assets/stickers/pokemon4.png',
    category: 'Pokemon' ,
    price: 80 
  }
];

  ownedStickers: number[] = [];
  message: string = '';

constructor(
  public pointsService: PointsService,
  private storage: Storage,
  private cdr: ChangeDetectorRef,
  private toastController: ToastController
) {}

async ngOnInit() {
  await this.storage.create();
  await this.pointsService.initializeStorage();

  const savedStickers = await this.storage.get('ownedStickers');

  console.log('Sticker Shop loaded:', savedStickers);

  this.ownedStickers = Array.isArray(savedStickers)
    ? savedStickers.map(Number)
    : [];
}
async ionViewWillEnter() {
  await this.pointsService.refreshPoints();

  this.cdr.detectChanges();
}
async showToast(message: string) {
  const toast = await this.toastController.create({
    message: message,
    duration: 2500,
    position: 'bottom',
    cssClass: 'custom-toast'
  });

  await toast.present();
}
  async buySticker(sticker: Sticker) {

    if (this.ownedStickers.includes(sticker.id)) {
      return;
    }

    const purchased = await this.pointsService.spendPoints(sticker.price);

    if (!purchased) {
      await this.showToast('Not enough points! Complete more tasks to earn points ♡');
      return;
    }

    this.ownedStickers.push(sticker.id);

    await this.storage.set('ownedStickers', this.ownedStickers);

    await this.showToast(`You bought ${sticker.name}! ♡`);
  }

  isOwned(id: number): boolean {
    return this.ownedStickers.includes(id);
  }

  
}