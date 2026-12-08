import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StickerBookPage } from './sticker-book.page';

describe('StickerBookPage', () => {
  let component: StickerBookPage;
  let fixture: ComponentFixture<StickerBookPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(StickerBookPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
