
package com.yugiohacademy.api.controller;

import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.yugiohacademy.api.service.InformeService;

@RestController
@RequestMapping("/api/informes")
public class InformeController {

    private final InformeService informeService;

    // Constructor: recibe el servicio de informes.
    public InformeController(InformeService informeService) {
        this.informeService = informeService;
    }

    // Obtener las estadísticas del catálogo de cartas.
    @GetMapping("/cartas")
    public ResponseEntity<Map<String, Object>> obtenerInformeCartas() {

        return ResponseEntity.ok(
                informeService.obtenerInformeCartas()
        );
    }
}
