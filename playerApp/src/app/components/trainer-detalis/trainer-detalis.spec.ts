import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TrainerDetalis } from './trainer-detalis';

describe('TrainerDetalis', () => {
  let component: TrainerDetalis;
  let fixture: ComponentFixture<TrainerDetalis>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TrainerDetalis]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TrainerDetalis);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
