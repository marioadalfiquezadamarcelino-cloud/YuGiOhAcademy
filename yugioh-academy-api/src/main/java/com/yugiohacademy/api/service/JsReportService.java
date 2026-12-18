
package com.yugiohacademy.api.service;

import java.util.Map;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

@Service
public class JsReportService {

    private final InformeService informeService;
    private final RestClient restClient;

    @Value("${jsreport.url}")
    private String jsreportUrl;

    @Value("${jsreport.template}")
    private String nombrePlantilla;

    @Value("${jsreport.username}")
    private String usuario;

    @Value("${jsreport.password}")
    private String contrasena;

    public JsReportService(InformeService informeService) {
        this.informeService = informeService;
        this.restClient = RestClient.create();
    }

    public byte[] generarInformeCartas() {

        // Obtener los datos reales de MariaDB.
        Map<String, Object> datos =
                informeService.obtenerInformeCartas();

        // Preparar la petición para jsreport.
        Map<String, Object> solicitud = Map.of(
                "template", Map.of("name", nombrePlantilla),
                "data", datos
        );

        // Enviar la petición autenticada y recibir el PDF.
        return restClient.post()
                .uri(jsreportUrl)
                .headers(headers ->
                        headers.setBasicAuth(usuario, contrasena))
                .contentType(MediaType.APPLICATION_JSON)
                .accept(MediaType.APPLICATION_PDF)
                .body(solicitud)
                .retrieve()
                .body(byte[].class);
    }
}
