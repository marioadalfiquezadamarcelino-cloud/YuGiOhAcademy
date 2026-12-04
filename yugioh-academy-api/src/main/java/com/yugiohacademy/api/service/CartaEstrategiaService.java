
package com.yugiohacademy.api.service;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.yugiohacademy.api.entity.CartaEstrategia;
import com.yugiohacademy.api.entity.CartaEstrategiaId;
import com.yugiohacademy.api.repository.CartaEstrategiaRepository;

@Service
@Transactional(readOnly = true)
public class CartaEstrategiaService {

    private final CartaEstrategiaRepository cartaEstrategiaRepository;

    public CartaEstrategiaService(CartaEstrategiaRepository cartaEstrategiaRepository) {
        this.cartaEstrategiaRepository = cartaEstrategiaRepository;
    }

    // Obtener todas las relaciones entre cartas y estrategias.
    public List<CartaEstrategia> obtenerTodas() {
        return cartaEstrategiaRepository.findAll();
    }

    // Obtener una relación mediante sus dos identificadores.
    public Optional<CartaEstrategia> obtenerPorId(CartaEstrategiaId id) {
        return cartaEstrategiaRepository.findById(id);
    }

    // Registrar una nueva relación.
    @Transactional
    public CartaEstrategia guardar(CartaEstrategia cartaEstrategia) {
        return cartaEstrategiaRepository.save(cartaEstrategia);
    }

    // Actualizar una relación existente.
    @Transactional
    public Optional<CartaEstrategia> actualizar(
            CartaEstrategiaId id,
            CartaEstrategia datosNuevos) {

        Optional<CartaEstrategia> resultado =
                cartaEstrategiaRepository.findById(id);

        if (resultado.isEmpty()) {
            return Optional.empty();
        }

        CartaEstrategia relacionExistente = resultado.get();

        relacionExistente.setUtilidad(datosNuevos.getUtilidad());
        relacionExistente.setContexto(datosNuevos.getContexto());

        return Optional.of(
                cartaEstrategiaRepository.save(relacionExistente));
    }

    // Eliminar una relación.
    @Transactional
    public void eliminar(CartaEstrategiaId id) {
        cartaEstrategiaRepository.deleteById(id);
    }
}
