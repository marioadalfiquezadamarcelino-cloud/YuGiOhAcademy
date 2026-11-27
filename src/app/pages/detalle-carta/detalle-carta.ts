
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CartaService, Carta as CartaApi } from '../../services/carta.servece';

interface Carta {
  id: number;
  nombre: string;
  tipo: string;
  atributo: string;
  nivel: number;
  ataque: number;
  defensa: number;
  descripcion: string;
  imagen: string;
}

@Component({
  selector: 'app-detalle-carta',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './detalle-carta.html',
  styleUrl: './detalle-carta.css'
})
export class DetalleCarta implements OnInit {

  carta: Carta | undefined;

  cargando = false;
  error = '';

  constructor(
    private route: ActivatedRoute,
    private cartaService: CartaService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (!id || isNaN(id)) {
      this.error = 'El identificador de la carta no es válido.';
      return;
    }

    this.cargarCarta(id);
  }

  cargarCarta(id: number): void {
    this.cargando = true;
    this.error = '';

    this.cartaService.obtenerPorId(id).subscribe({

      next: (cartaApi: CartaApi) => {

        this.carta = {
          id: cartaApi.idCarta,
          nombre: cartaApi.nombre,
          tipo: cartaApi.tipoCarta?.nombre === 'Monstruo'
            ? `Monstruo${cartaApi.tipoMonstruo ? ' / ' + cartaApi.tipoMonstruo : ''}`
            : cartaApi.tipoCarta?.nombre === 'Magica'
              ? 'Mágica'
              : cartaApi.tipoCarta?.nombre ?? 'Sin tipo',
          atributo: cartaApi.atributo ?? '',
          nivel: cartaApi.nivel ?? 0,
          ataque: cartaApi.atk ?? 0,
          defensa: cartaApi.def ?? 0,
          descripcion: cartaApi.descripcion ?? '',
          imagen: cartaApi.urlImagen ?? ''
        };

        this.cargando = false;

        console.log('Carta preparada para mostrar:', this.carta);

        this.cdr.detectChanges();
      },

      error: (error) => {
        console.error('Error al obtener la carta:', error);

        this.carta = undefined;
        this.error = 'No se ha podido encontrar la carta.';
        this.cargando = false;

        this.cdr.detectChanges();
      }
    });
  }
}
