import { ComponentFixture, TestBed } from '@angular/core/testing';
import { InformeCartas } from './informe-cartas';

describe('InformeCartas', () => {
  let component: InformeCartas;
  let fixture: ComponentFixture<InformeCartas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InformeCartas],
    }).compileComponents();

    fixture = TestBed.createComponent(InformeCartas);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
