import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CarMakes } from './car-makes';

describe('CarMakes', () => {
  let component: CarMakes;
  let fixture: ComponentFixture<CarMakes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CarMakes],
    }).compileComponents();

    fixture = TestBed.createComponent(CarMakes);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
