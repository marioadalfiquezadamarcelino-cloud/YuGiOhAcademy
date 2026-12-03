
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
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


  constructor(
    private cartaService: CartaService,
    private detector: ChangeDetectorRef
  
  
  ) { }


  ngOnInit(): void {
    this.cargarCartas();
  }

  // Consulta todas las cartas almacenadas en MariaDB mediante la API.
  cargarCartas(): void {
    this.cargando = true;
    this.error = '';

    // Llama al método del servicio que realiza una petición GET.
    this.cartaService.obtenerMisCartas().subscribe({

      // Se ejecuta cuando la API devuelve correctamente las cartas.
      next: (datos) => {
        this.cartas = datos;
        this.cargando = false;
      },


      // Se ejecuta si ocurre un error durante la consulta.
      error: (error) => {
        console.error('Error al consultar las cartas:', error);

        this.error = 'No se pudieron cargar las cartas.';

        // Finaliza el indicador de carga.
        this.cargando = false;
      }
    });
  }
  
  // Registra una carta nueva o actualiza una carta existente.
guardarCarta(): void {

  console.log('========== FORMULARIO AL GUARDAR ==========');
  console.log('Nombre:', this.formulario.nombre);
  console.log('Descripción:', this.formulario.descripcion);
  console.log('Formulario completo:', this.formulario);

  this.mensaje = '';
  this.error = '';

  // Datos que enviaremos al backend.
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

  // Comprobaciones temporales.
  console.log('Descripción del formulario:', this.formulario.descripcion);
  console.log('Datos enviados:', datos);
  
alert(
  'Nombre: ' + this.formulario.nombre +
  '\nDescripción: ' + this.formulario.descripcion
);
  // Mostramos los datos justo antes de enviarlos al backend.
console.log('========== ENVÍO DE CARTA ==========');
console.log('¿Estamos editando?:', this.editando);
console.log('Nombre:', datos.nombre);
console.log('Descripción:', datos.descripcion);
console.log('Objeto completo:', datos);
console.log('====================================');

// Elegimos entre actualizar o registrar.
const peticion = this.editando && this.idCartaEditando !== null
  ? this.cartaService.actualizar(this.idCartaEditando, datos)
  : this.cartaService.registrar(datos);

  // Esperamos la respuesta del backend.
  peticion.subscribe({

    next: () => {

      this.mensaje = this.editando
        ? 'Carta actualizada correctamente.'
        : 'Carta registrada correctamente.';

      this.limpiarFormulario();
      this.cargarCartas();
    },

    error: (error) => {

      console.error('Error al guardar la carta:', error);

      if (error.status === 403) {
        this.error = this.editando
          ? 'No tienes permiso para modificar esta carta.'
          : 'No tienes permiso para registrar esta carta.';
      } else {
        this.error = 'No se pudo guardar la carta.';
      }

      this.detector.markForCheck();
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

        // Comprobamos si el usuario no tiene permiso para eliminarla.
        if (error.status === 403) {
          this.error = 'No tienes permiso para eliminar esta carta.';
        } else {
          // Mostramos un mensaje genérico para otros errores.
          this.error = 'No se pudo eliminar la carta.';
        }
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