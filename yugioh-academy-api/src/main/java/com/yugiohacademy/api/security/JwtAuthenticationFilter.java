
package com.yugiohacademy.api.security;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.Collections;

@Component
public class JwtAuthenticationFilter extends OncePerRequestFilter {

        private final JwtService jwtService;

        public JwtAuthenticationFilter(JwtService jwtService) {
                this.jwtService = jwtService;
        }

        // Determina si el filtro debe ejecutarse para una determinada petición.
        @Override
        protected boolean shouldNotFilter(HttpServletRequest request) {
                // Obtiene la ruta solicitada por el cliente.
                String ruta = request.getServletPath();

                // No aplica el filtro de autenticación en:

                return ruta.equals("/api/auth/registro")
                                || ruta.equals("/api/auth/login")
                                || request.getMethod().equals("OPTIONS");
        }

        // Ejecuta el proceso de comprobación del token JWT.
        // Se ejecuta una sola vez por petición dentro de este filtro.
        @Override
        protected void doFilterInternal(
                        HttpServletRequest request,
                        HttpServletResponse response,
                        FilterChain filterChain)
                        throws ServletException, IOException {

                String authorizationHeader = request.getHeader("Authorization");

                // Comprueba que el encabezado existe y que contiene el prefijo Bearer.

                if (authorizationHeader != null
                                && authorizationHeader.startsWith("Bearer ")) {
                        // Extrae el token JWT eliminando los primeros 7 caracteres ("Bearer ").
                        String token = authorizationHeader.substring(7);

                        if (jwtService.validarToken(token)
                                        && SecurityContextHolder.getContext()
                                                        .getAuthentication() == null) {

                                String correo = jwtService.obtenerCorreo(token);

                                // Crea un objeto de autenticación con:
                                UsernamePasswordAuthenticationToken authentication = new UsernamePasswordAuthenticationToken(
                                                correo,
                                                null,
                                                Collections.emptyList());

                                authentication.setDetails(
                                                new WebAuthenticationDetailsSource()
                                                                .buildDetails(request));
                                // Guarda la autenticación en el contexto de seguridad
                                SecurityContextHolder.getContext()
                                                .setAuthentication(authentication);
                        }
                }

                // Continúa con el siguiente filtro de la cadena de seguridad
                filterChain.doFilter(request, response);
        }
}
