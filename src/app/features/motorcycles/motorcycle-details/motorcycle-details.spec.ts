import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MotorcycleDetails } from './motorcycle-details';

describe('MotorcycleDetails', () => {
  let component: MotorcycleDetails;
  let fixture: ComponentFixture<MotorcycleDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MotorcycleDetails],
    }).compileComponents();

    fixture = TestBed.createComponent(MotorcycleDetails);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
