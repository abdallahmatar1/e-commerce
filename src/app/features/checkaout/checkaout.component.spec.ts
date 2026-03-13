import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CheckaoutComponent } from './checkaout.component';

describe('CheckaoutComponent', () => {
  let component: CheckaoutComponent;
  let fixture: ComponentFixture<CheckaoutComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CheckaoutComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(CheckaoutComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
