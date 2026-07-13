import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CarMakesComponent } from './car-makes';

describe('CarMakesCoponent', () => {
  let component: CarMakesComponent;
  let fixture: ComponentFixture<CarMakesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CarMakesComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(CarMakesComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
