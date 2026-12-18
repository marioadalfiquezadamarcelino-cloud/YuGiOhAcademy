
package com.yugiohacademy.api.service;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.yugiohacademy.api.repository.CartaRepository;

@Service
@Transactional(readOnly = true)
public class InformeService {

    private final CartaRepository cartaRepository;

    // Constructor: recibe el repositorio de cartas.
    public InformeService(CartaRepository cartaRepository) {
        this.cartaRepository = cartaRepository;
    }

    // Obtener los datos estadísticos del catálogo.
    public Map<String, Object> obtenerInformeCartas() {

        // Obtener el número total de cartas.
        long totalCartas = cartaRepository.count();

        // Consultar las cartas agrupadas por tipo.
        List<Object[]> resultados =
                cartaRepository.contarCartasPorTipo();

        // Preparar la lista de tipos y cantidades.
        List<Map<String, Object>> cartasPorTipo =
                new ArrayList<>();

        for (Object[] fila : resultados) {

            Map<String, Object> tipo = new LinkedHashMap<>();

            tipo.put("tipo", fila[0].toString());
            tipo.put("cantidad", ((Number) fila[1]).longValue());

            cartasPorTipo.add(tipo);
        }

        // Preparar los datos que recibirá jsreport.
        Map<String, Object> informe = new LinkedHashMap<>();

        informe.put("totalCartas", totalCartas);
        informe.put("cartasPorTipo", cartasPorTipo);

        return informe;
    }
}
