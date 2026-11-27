
import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartaService, Carta as CartaApi } from '../../services/carta.servece';

interface Carta {
  id: number;
  nombre: string;
  tipo: 'Monstruo' | 'Mágica' | 'Trampa';
  descripcion: string;
  imagen: string;
}

@Component({
  selector: 'app-catalogo',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './catalogo.html',
  styleUrl: './catalogo.css'
})
export class Catalogo implements OnInit {

  busqueda = '';
  tipoSeleccionado = 'Todas';

  cartas: Carta[] = [];

  cargando = false;
  error = '';

  constructor(private cartaService: CartaService) {}

  ngOnInit(): void {
    this.cargarCartas();
  }

  // Obtener las cartas desde Spring Boot.
  cargarCartas(): void {
    this.cargando = true;
    this.error = '';

    this.cartaService.obtenerTodas().subscribe({
      next: (datos: CartaApi[]) => {

        this.cartas = datos.map(carta => {

          const nombreTipo = carta.tipoCarta?.nombre ?? '';

          let tipo: Carta['tipo'] = 'Monstruo';

          if (nombreTipo.toLowerCase() === 'magica') {
            tipo = 'Mágica';
          } else if (nombreTipo.toLowerCase() === 'trampa') {
            tipo = 'Trampa';
          }

          return {
            id: carta.idCarta,
            nombre: carta.nombre,
            tipo: tipo,
            descripcion: carta.descripcion ?? '',
            imagen: carta.urlImagen ?? ''
          };
        });

        this.cargando = false;
      },

      error: (error) => {
        console.error('Error al obtener las cartas:', error);
        this.error = 'No se pudieron cargar las cartas.';
        this.cargando = false;
      }
    });
  }

  // Indica si hay algún filtro activo.
  get hayFiltrosActivos(): boolean {
    return this.busqueda.trim() !== '' ||
      this.tipoSeleccionado !== 'Todas';
  }

  // Devuelve el nombre del tipo seleccionado.
  get nombreTipoSeleccionado(): string {
    return this.tipoSeleccionado;
  }

  // Filtrar las cartas.
  get cartasFiltradas(): Carta[] {
    const texto = this.busqueda.trim().toLocaleLowerCase();

    return this.cartas.filter((carta) => {
      const coincideNombre =
        carta.nombre.toLocaleLowerCase().includes(texto);

      const coincideTipo =
        this.tipoSeleccionado === 'Todas' ||
        carta.tipo === this.tipoSeleccionado;

      return coincideNombre && coincideTipo;
    });
  }

  cambiarBusqueda(evento: Event): void {
    const elemento = evento.target as HTMLInputElement;
    this.busqueda = elemento.value;
  }

  cambiarTipo(evento: Event): void {
    const elemento = evento.target as HTMLSelectElement;
    this.tipoSeleccionado = elemento.value;
  }

  // Eliminar solamente la búsqueda por nombre.
  limpiarBusqueda(): void {
    this.busqueda = '';
  }

  // Eliminar solamente el filtro de tipo.
  limpiarTipo(): void {
    this.tipoSeleccionado = 'Todas';
  }

  // Eliminar todos los filtros.
  limpiarFiltros(): void {
    this.busqueda = '';
    this.tipoSeleccionado = 'Todas';
  }

  imagenNoDisponible(evento: Event): void {
    const imagen = evento.target as HTMLImageElement;

    imagen.style.display = 'none';

    imagen.parentElement?.classList.add('imagen-error');
  }
}
