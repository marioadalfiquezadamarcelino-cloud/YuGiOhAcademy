
package com.yugiohacademy.api.service;

import java.util.List;
import java.util.Optional;

import org.springframework.http.HttpStatus;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import com.yugiohacademy.api.entity.Carta;
import com.yugiohacademy.api.entity.Usuario;
import com.yugiohacademy.api.repository.CartaRepository;
import com.yugiohacademy.api.repository.UsuarioRepository;

@Service
@Transactional(readOnly = true)
public class CartaService {

    private final CartaRepository cartaRepository;
    private final UsuarioRepository usuarioRepository;

    // Constructor: recibe los repositorios.
    public CartaService(
            CartaRepository cartaRepository,
            UsuarioRepository usuarioRepository) {

        this.cartaRepository = cartaRepository;
        this.usuarioRepository = usuarioRepository;
    }

    // Obtener las cartas pertenecientes al usuario autenticado.
    public List<Carta> obtenerMisCartas() {

        // Recuperamos el usuario que ha iniciado sesión.
        Usuario usuarioActual = obtenerUsuarioActual();

        // Buscamos solamente sus cartas.
        return cartaRepository.findByUsuario_IdUsuario(
                usuarioActual.getIdUsuario());
    }

    // Obtener todas las cartas del catálogo.
    public List<Carta> obtenerTodas() {
        return cartaRepository.findAll();
    }

    // Obtener una carta por su identificador.
    public Optional<Carta> obtenerPorId(Integer id) {
        return cartaRepository.findById(id);
    }

    // Identificar al usuario que ha iniciado sesión.
    private Usuario obtenerUsuarioActual() {

        // Recuperar el correo del usuario autenticado.
        String correo = SecurityContextHolder
                .getContext()
                .getAuthentication()
                .getName();

        // Buscar el usuario en la base de datos.
        return usuarioRepository.findByCorreo(correo)
                .orElseThrow(() -> new RuntimeException(
                        "Usuario no encontrado"));
    }

    // Registrar una carta asignándole el propietario automáticamente.
    @Transactional
    public Carta guardar(Carta carta) {

        // Obtener el usuario que ha iniciado sesión.
        Usuario usuarioActual = obtenerUsuarioActual();

        // Asignar el propietario a la carta.
        carta.setUsuario(usuarioActual);

        // Guardar la carta en MariaDB.
        return cartaRepository.save(carta);
    }

    // Actualizar una carta comprobando que pertenece al usuario.
    @Transactional
    public Carta actualizar(Integer id, Carta carta) {

        // Obtener el usuario que ha iniciado sesión.
        Usuario usuarioActual = obtenerUsuarioActual();

        // Buscar la carta comprobando que pertenece al usuario.
        Optional<Carta> resultado = cartaRepository
                .findByIdCartaAndUsuario_IdUsuario(
                        id,
                        usuarioActual.getIdUsuario());

        // Comprobar si la carta pertenece al usuario.
        if (resultado.isEmpty()) {
            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "No tienes permiso para modificar esta carta");
        }

        // Recuperar la carta existente.
        Carta cartaExistente = resultado.get();

        // Actualizar los campos de la carta.
        cartaExistente.setDescripcion(carta.getDescripcion());
        cartaExistente.setTipoCarta(carta.getTipoCarta());
        cartaExistente.setNombre(carta.getNombre());
        cartaExistente.setAtributo(carta.getAtributo());
        cartaExistente.setTipoMonstruo(carta.getTipoMonstruo());
        cartaExistente.setNivel(carta.getNivel());
        cartaExistente.setAtk(carta.getAtk());
        cartaExistente.setDef(carta.getDef());
        cartaExistente.setUrlImagen(carta.getUrlImagen());

        // Guardar sin modificar el propietario.
        return cartaRepository.save(cartaExistente);
    }

    // Eliminar una carta comprobando que pertenece al usuario.
    @Transactional
    public void eliminar(Integer id) {

        // Obtener el usuario que ha iniciado sesión.
        Usuario usuarioActual = obtenerUsuarioActual();

        // Buscar la carta comprobando que pertenece al usuario.
        Carta carta = cartaRepository
                .findByIdCartaAndUsuario_IdUsuario(
                        id,
                        usuarioActual.getIdUsuario())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.FORBIDDEN,
                        "No tienes permiso para eliminar esta carta"));

        // Eliminar la carta de la base de datos.
        cartaRepository.delete(carta);
    }
}
