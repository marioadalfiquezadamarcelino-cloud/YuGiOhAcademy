
import {
  Component,
  OnDestroy,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import {
  DomSanitizer,
  SafeResourceUrl
} from '@angular/platform-browser';

import { finalize } from 'rxjs';
import { CartaService } from '../../services/carta.servece';

@Component({
  selector: 'app-informe-cartas',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './informe-cartas.html',
  styleUrl: './informe-cartas.css'
})
export class InformeCartasComponent implements OnDestroy {

  pdfUrl: string | null = null;
  pdfUrlSegura: SafeResourceUrl | null = null;

  cargando = false;
  error = '';

  constructor(
    private cartaService: CartaService,
    private sanitizer: DomSanitizer,
    private detector: ChangeDetectorRef
  ) {}

  // Generar el informe PDF.
  generarInforme(): void {

    this.cargando = true;
    this.error = '';

    this.detector.detectChanges();

    this.cartaService.generarInformePDF()
      .pipe(
        finalize(() => {

          this.cargando = false;

          // Actualizar la pantalla al terminar la petición.
          this.detector.detectChanges();

        })
      )
      .subscribe({

        next: (pdf: Blob) => {

          console.log('PDF recibido:', pdf);
          console.log('Tipo:', pdf.type);
          console.log('Tamaño:', pdf.size);

          if (pdf.size === 0) {
            this.error = 'El PDF recibido está vacío.';
            return;
          }

          if (this.pdfUrl) {
            URL.revokeObjectURL(this.pdfUrl);
          }

          this.pdfUrl = URL.createObjectURL(pdf);

          this.pdfUrlSegura =
            this.sanitizer.bypassSecurityTrustResourceUrl(this.pdfUrl);

          // Actualizar la vista previa.
          this.detector.detectChanges();

          console.log('Vista previa preparada.');

        },

        error: (err) => {

          console.error('Error al generar el informe:', err);

          this.error = 'No se pudo generar el informe PDF.';

        }

      });
  }

  // Liberar recursos al abandonar el componente.
  ngOnDestroy(): void {

    if (this.pdfUrl) {
      URL.revokeObjectURL(this.pdfUrl);
    }

  }
}
