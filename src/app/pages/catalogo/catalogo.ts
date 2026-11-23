
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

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
export class Catalogo {

  busqueda = '';
  tipoSeleccionado = 'Todas';

  // Indica si hay algún filtro activo.
get hayFiltrosActivos(): boolean {
  return this.busqueda.trim() !== '' ||
    this.tipoSeleccionado !== 'Todas';
}

// Devuelve el nombre del tipo seleccionado.
get nombreTipoSeleccionado(): string {
  return this.tipoSeleccionado;
}

  cartas: Carta[] = [
    {
      id: 1,
      nombre: 'Mago Oscuro',
      tipo: 'Monstruo',
      descripcion:
        'Un monstruo emblemático de tipo Lanzador de Conjuros.',
      imagen: '/images/dark-magin.png'
    },
    {
      id: 2,
      nombre: 'Dragón Blanco de Ojos Azules',
      tipo: 'Monstruo',
      descripcion:
        'Un poderoso monstruo de tipo Dragón conocido por su fuerza.',
      imagen: '/images/Blue-eyes.webp'
    },
    {
      id: 3,
      nombre: 'Ash Blossom & Joyous Spring',
      tipo: 'Monstruo',
      descripcion:"Puede descartar esta carta para responder a determinados efectos del adversario.",
      imagen: '/images/ash-Bloosom.webp'
    },
    {
      id: 4,
      nombre: 'Raigeki',
      tipo: 'Mágica',
      descripcion:
        "Destruye todos los monstruos que controla tu oponente.",
      imagen: '/images/raigenki.webp'
    },
    {
      id: 5,
      nombre: 'Mirror Force',
      tipo: 'Trampa',
      descripcion:
        "Cuando un monstruo del oponente declara un ataque: Destruye todos los monstruos de tu oponente en Posición de Ataque.",
      imagen: '/images/mirror-force.webp'
    },
      {
      id: 6,
      nombre: 'Angel Del Caos',
      tipo: 'Monstruo',
      descripcion:"Funciona como un excelente recurso para ir en segundo turno gracias a su destierro, encajando en diversos arquetipos de LUZ y OSCURIDAD.",
      imagen: '/images/angel_caos.webp'
    },
      {
      id: 7,
      nombre:'Varudras, el portador definitivo del fin de los tiempos',
      tipo: 'Monstruo',
      descripcion:
      " Su capacidad de destruir cartas sin necesidad de "+"hacer target" +
      "esquiva las protecciones comunes de muchos monstruos del oponente, lo que lo vuelve sumamente letal tanto defendiendo en el primer turno como atacando en el segundo.",
      imagen: '/images/varudra.webp'
    }
  ];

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
