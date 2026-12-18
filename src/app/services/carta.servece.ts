
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

// Relación con el tipo de carta.
export interface TipoCarta {
  idTipo: number;
  nombre?: string;
}

// Estructura de una carta devuelta por Spring Boot.
export interface Carta {
  idCarta: number;
  nombre: string;
  descripcion: string;
  atributo: string;
  tipoMonstruo: string;
  nivel: number;
  atk: number;
  def: number;
  urlImagen: string;
  tipoCarta: TipoCarta;
}

@Injectable({
  providedIn: 'root'
})
export class CartaService {

  private apiUrl = 'http://localhost:8080/api/cartas';

  constructor(private http: HttpClient) {}

  // Recuperar el token JWT almacenado después del inicio de sesión.
  // Recuperar el token JWT y preparar las cabeceras.
private obtenerCabeceras(): HttpHeaders {

  const token = localStorage.getItem('token');

  // Comprobar si existe un token.
  if (!token) {
    throw new Error('No hay una sesión iniciada.');
  }

  // Enviar el token a Spring Boot.
  return new HttpHeaders({
    Authorization: `Bearer ${token}`
  });
}

  // Consultar todas las cartas.
  obtenerTodas(): Observable<Carta[]> {
    return this.http.get<Carta[]>(this.apiUrl);
  }

  // Obtener únicamente las cartas del usuario autenticado.
obtenerMisCartas(): Observable<Carta[]> {

  return this.http.get<Carta[]>(`${this.apiUrl}/mis-cartas`, {
    headers: this.obtenerCabeceras()
  });

}

  // Consultar una carta por su identificador.
  obtenerPorId(id: number): Observable<Carta> {
    return this.http.get<Carta>(`${this.apiUrl}/${id}`);
  }

  // Registrar una carta enviando el token JWT.
  registrar(carta: Partial<Carta>): Observable<Carta> {
    return this.http.post<Carta>(
      this.apiUrl,
      carta,
      { headers: this.obtenerCabeceras() }
    );
  }

  // Actualizar una carta enviando el token JWT.
  actualizar(id: number, carta: Partial<Carta>): Observable<Carta> {
    return this.http.put<Carta>(
      `${this.apiUrl}/${id}`,
      carta,
      { headers: this.obtenerCabeceras() }
    );
  }

  // Eliminar una carta enviando el token JWT.
  eliminar(id: number): Observable<void> {
    return this.http.delete<void>(
      `${this.apiUrl}/${id}`,
      { headers: this.obtenerCabeceras() }
    );
  }

    // Generar el informe PDF mediante jsreport.
  generarInformePDF(): Observable<Blob> {

    return this.http.get(
      'http://localhost:8080/api/informes/cartas/pdf',
      {
        headers: this.obtenerCabeceras(),
        responseType: 'blob'
      }
    );

  }
}
 
