import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardsValuesComponent } from './cards-values.component';

describe('CardsValuesComponent', () => {
  let component: CardsValuesComponent;
  let fixture: ComponentFixture<CardsValuesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardsValuesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CardsValuesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
