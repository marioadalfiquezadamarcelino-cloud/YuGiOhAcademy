import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GestionarCartas } from './gestionar-cartas';

describe('GestionarCartas', () => {
  let component: GestionarCartas;
  let fixture: ComponentFixture<GestionarCartas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GestionarCartas],
    }).compileComponents();

    fixture = TestBed.createComponent(GestionarCartas);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
