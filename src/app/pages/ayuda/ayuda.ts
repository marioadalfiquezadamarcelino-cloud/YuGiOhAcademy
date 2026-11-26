
import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';

interface Pregunta {
  pregunta: string;
  respuesta: string;
}

interface Usuario {
  idUsuario: number;
  nombre: string;
  correo: string;
}

@Component({
  imports: [RouterLink],
  standalone: true,
  selector: 'app-ayuda',
  styleUrl: './ayuda.css',
  templateUrl: './ayuda.html',
})
export class Ayuda implements OnInit {

  usuario: Usuario | null = null;

  preguntas: Pregunta[] = [
    {
      pregunta: '¿Qué puedo encontrar en Yu-Gi-Oh! Academy?',
      respuesta: 'Puedes consultar cartas, aprender reglas, descubrir tipos de invocación y estudiar estrategias para mejorar tus duelos.'
    },
    {
      pregunta: '¿Cómo puedo buscar una carta?',
      respuesta: 'Entra en el catálogo y utiliza el buscador o el filtro por tipo de carta para localizar la información disponible.'
    },
    {
      pregunta: '¿Qué significan OTK y FTK?',
      respuesta: 'OTK es una victoria en un turno. FTK es una victoria conseguida durante el primer turno, antes de que el adversario juegue.'
    },
    {
      pregunta: '¿Qué es una Hand Trap?',
      respuesta: 'Es una carta que puede utilizarse desde la mano para responder a determinadas acciones del adversario, si se cumplen sus condiciones.'
    },
    {
      pregunta: '¿Las guías sustituyen las reglas oficiales?',
      respuesta: 'No. Son material educativo. Consulta las reglas oficiales y el texto de cada carta para confirmar sus condiciones y excepciones.'
    },
    {
      pregunta: '¿Necesito una cuenta para consultar el contenido?',
      respuesta: 'Puedes consultar las secciones públicas de la aplicación. Las funciones que requieren una cuenta necesitan que hayas iniciado sesión.'
    }
  ];

  preguntaAbierta: number | null = 0;

  ngOnInit(): void {
    this.cargarUsuario();
  }

  cargarUsuario(): void {
    const token = localStorage.getItem('token');
    const usuarioGuardado = localStorage.getItem('usuario');

    if (token && usuarioGuardado) {
      try {
        this.usuario = JSON.parse(usuarioGuardado) as Usuario;
      } catch {
        this.usuario = null;
      }
    } else {
      this.usuario = null;
    }
  }

  alternarPregunta(indice: number): void {
    this.preguntaAbierta =
      this.preguntaAbierta === indice ? null : indice;
  }
}
