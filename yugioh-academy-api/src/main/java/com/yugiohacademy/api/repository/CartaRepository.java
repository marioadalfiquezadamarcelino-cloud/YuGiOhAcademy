
package com.yugiohacademy.api.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.yugiohacademy.api.entity.Carta;

@Repository
public interface CartaRepository extends JpaRepository<Carta, Integer> {

    // Obtener todas las cartas pertenecientes a un usuario.
    List<Carta> findByUsuario_IdUsuario(Long idUsuario);

    // Buscar una carta por su ID y comprobar quién es su propietario.
    Optional<Carta> findByIdCartaAndUsuario_IdUsuario(
            Integer idCarta,
            Long idUsuario
    );
}
