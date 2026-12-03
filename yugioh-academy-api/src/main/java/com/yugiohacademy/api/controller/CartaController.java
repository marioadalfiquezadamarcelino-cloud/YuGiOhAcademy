
package com.yugiohacademy.api.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.yugiohacademy.api.entity.Carta;
import com.yugiohacademy.api.service.CartaService;

@RestController
@RequestMapping("/api/cartas")
public class CartaController {

    private final CartaService cartaService;

    // Constructor: recibe el servicio de cartas.
    public CartaController(CartaService cartaService) {
        this.cartaService = cartaService;
    }

    // Obtener todas las cartas del catálogo.
    @GetMapping
    public ResponseEntity<List<Carta>> obtenerTodas() {
        return ResponseEntity.ok(cartaService.obtenerTodas());
    }

    // Obtener una carta por su identificador.
    @GetMapping("/{id}")
    public ResponseEntity<Carta> obtenerPorId(@PathVariable Integer id) {

        return cartaService.obtenerPorId(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // Obtener únicamente las cartas del usuario autenticado.
    @GetMapping("/mis-cartas")
    public ResponseEntity<List<Carta>> obtenerMisCartas() {

        return ResponseEntity.ok(cartaService.obtenerMisCartas());
    }

    // Registrar una carta.
    @PostMapping
    public ResponseEntity<Carta> guardar(@RequestBody Carta carta) {

        // Mostrar los datos que recibe Spring Boot.
        System.out.println("========== NUEVA CARTA ==========");
        System.out.println("Nombre: " + carta.getNombre());
        System.out.println("Descripción: " + carta.getDescripcion());
        System.out.println("=================================");

        // Guardar la carta en la base de datos.
        Carta nuevaCarta = cartaService.guardar(carta);

        return ResponseEntity.ok(nuevaCarta);
    }

    // Actualizar una carta comprobando su propietario.
    @PutMapping("/{id}")
    public ResponseEntity<Carta> actualizar(
            @PathVariable Integer id,
            @RequestBody Carta carta) {

        Carta cartaActualizada = cartaService.actualizar(id, carta);

        return ResponseEntity.ok(cartaActualizada);
    }

    // Eliminar una carta comprobando su propietario.
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(@PathVariable Integer id) {

        cartaService.eliminar(id);

        return ResponseEntity.noContent().build();
    }
}
