import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IngresoAvisosPage } from './ingreso-avisos.page';

describe('IngresoAvisosPage', () => {
  let component: IngresoAvisosPage;
  let fixture: ComponentFixture<IngresoAvisosPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(IngresoAvisosPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
