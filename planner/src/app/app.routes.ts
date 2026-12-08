import type { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'sticker-shop',
    loadComponent: () => import('./sticker-shop/sticker-shop.page').then((m) => m.StickerShopPage),
  },
  {
    path: 'sticker-book',
    loadComponent: () => import('./sticker-book/sticker-book.page').then((m) => m.StickerBookPage),
  },
];
