import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular';

@Component({
  selector: 'app-sticker-book',
  templateUrl: './sticker-book.page.html',
  styleUrls: ['./sticker-book.page.scss'],
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule],
})
export class StickerBookPage implements OnInit {
  constructor() {}

  ngOnInit() {}
}
