
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CartaService, Carta as CartaApi } from '../../services/carta.servece';


@Component({

  selector: 'app-gestionar-cartas',

  // Indica que el componente es independiente (standalone).
  standalone: true,

  imports: [FormsModule],
  templateUrl: './gestionar-cartas.html',
  styleUrl: './gestionar-cartas.css'
})
export class GestionarCartas implements OnInit {


  cartas: CartaApi[] = [];

  cargando = false;
  mensaje = '';
  error = '';
  editando = false;

  // Guarda el identificador de la carta que estamos modificando.
  idCartaEditando: number | null = null;

  formulario = {
    nombre: '',
    descripcion: '',
    atributo: '',
    tipoMonstruo: '',
    nivel: 0,
    atk: 0,
    def: 0,
    urlImagen: '',


    idTipo: 1
  };


  constructor(private cartaService: CartaService) { }


  ngOnInit(): void {
    this.cargarCartas();
  }

  // Consulta todas las cartas almacenadas en MariaDB mediante la API.
  cargarCartas(): void {
    this.cargando = true;
    this.error = '';

    // Llama al método del servicio que realiza una petición GET.
    this.cartaService.obtenerTodas().subscribe({

      // Se ejecuta cuando la API devuelve correctamente las cartas.
      next: (datos) => {
        this.cartas = datos;
        this.cargando = false;
      },

      // Se ejecuta si ocurre un error durante la consulta.
      error: (error) => {


        console.error('Error al consultar las cartas:', error);
        this.error = 'No se pudieron cargar las cartas.';

        this.cargando = false;
      }
    });
  }

  // Registra una carta nueva o actualiza una carta existente.
  guardarCarta(): void {


    this.mensaje = '';
    this.error = '';

    // Este objeto se enviará al backend.
    const datos: Partial<CartaApi> = {

      nombre: this.formulario.nombre,
      descripcion: this.formulario.descripcion,
      atributo: this.formulario.atributo,
      tipoMonstruo: this.formulario.tipoMonstruo,
      nivel: this.formulario.nivel,
      atk: this.formulario.atk,
      def: this.formulario.def,
      urlImagen: this.formulario.urlImagen,

      tipoCarta: {
        idTipo: this.formulario.idTipo
      }
    };

    // Comprueba si estamos editando una carta.
    const peticion = this.editando && this.idCartaEditando !== null
      ? this.cartaService.actualizar(this.idCartaEditando, datos)
      : this.cartaService.registrar(datos);

    // Se suscribe a la respuesta del backend.
    peticion.subscribe({

      // Se ejecuta cuando el backend confirma la operación.
      next: () => {

        this.mensaje = this.editando
          ? 'Carta actualizada correctamente.'
          : 'Carta registrada correctamente.';

        this.limpiarFormulario();

        // Vuelve a consultar las cartas para actualizar el listado.
        this.cargarCartas();
      },


      error: (error) => {
        console.error('Error al guardar la carta:', error);
        this.error = 'No se pudo guardar la carta.';
      }
    });
  }

  // Prepara el formulario para modificar una carta seleccionada.
  prepararEdicion(carta: CartaApi): void {


    this.editando = true;

    this.idCartaEditando = carta.idCarta;

    // Copia los datos de la carta seleccionada al formulario.
    this.formulario = {
      nombre: carta.nombre,
      descripcion: carta.descripcion ?? '',
      atributo: carta.atributo ?? '',
      tipoMonstruo: carta.tipoMonstruo ?? '',
      nivel: carta.nivel ?? 0,
      atk: carta.atk ?? 0,
      def: carta.def ?? 0,
      urlImagen: carta.urlImagen ?? '',

      // Recupera el identificador del tipo de carta.
      idTipo: carta.tipoCarta.idTipo
    };

    this.mensaje = '';
    this.error = '';
  }

  // Elimina una carta de la base de datos utilizando su identificador.
  eliminarCarta(id: number): void {

    if (!confirm('¿Seguro que quieres eliminar esta carta?')) {
      return;
    }

    this.cartaService.eliminar(id).subscribe({
      next: () => {


        this.mensaje = 'Carta eliminada correctamente.';

        this.cargarCartas();
      },

      error: (error) => {


        console.error('Error al eliminar la carta:', error);

        this.error = 'No se pudo eliminar la carta.';
      }
    });
  }

  // Restablece el formulario a sus valores iniciales.
  limpiarFormulario(): void {

    this.formulario = {
      nombre: '',
      descripcion: '',
      atributo: '',
      tipoMonstruo: '',
      nivel: 0,
      atk: 0,
      def: 0,
      urlImagen: '',
      idTipo: 1
    };


    this.editando = false;
    this.idCartaEditando = null;
  }
}
