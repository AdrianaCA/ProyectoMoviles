import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DialogAnadirTarea } from './dialog-anadir-tarea';

describe('DialogAnadirTarea', () => {
  let component: DialogAnadirTarea;
  let fixture: ComponentFixture<DialogAnadirTarea>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DialogAnadirTarea]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DialogAnadirTarea);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
