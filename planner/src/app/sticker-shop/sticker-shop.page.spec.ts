import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StickerShopPage } from './sticker-shop.page';

describe('StickerShopPage', () => {
  let component: StickerShopPage;
  let fixture: ComponentFixture<StickerShopPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(StickerShopPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
