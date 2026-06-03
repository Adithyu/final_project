import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Foods } from './food';

describe('Food', () => {
  let component: Foods;
  let fixture: ComponentFixture<Foods>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Foods],
    }).compileComponents();

    fixture = TestBed.createComponent(Foods);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
