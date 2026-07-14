import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BookTestRide } from './book-test-ride';

describe('BookTestRide', () => {
  let component: BookTestRide;
  let fixture: ComponentFixture<BookTestRide>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BookTestRide],
    }).compileComponents();

    fixture = TestBed.createComponent(BookTestRide);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
