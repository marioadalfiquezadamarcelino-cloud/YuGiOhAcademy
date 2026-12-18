
package com.yugiohacademy.api.controller;

import com.yugiohacademy.api.service.JsReportService;

import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/informes")
public class InformePdfController {

    private final JsReportService jsReportService;

    // Constructor: recibe el servicio de generación de PDF.
    public InformePdfController(JsReportService jsReportService) {
        this.jsReportService = jsReportService;
    }

    // Generar y visualizar el informe PDF.
    @GetMapping(value = "/cartas/pdf", produces = MediaType.APPLICATION_PDF_VALUE)
    public ResponseEntity<byte[]> generarPdf() {

        // Solicitar la generación del PDF a jsreport.
        byte[] pdf = jsReportService.generarInformeCartas();

        // Configurar la respuesta para visualizar el PDF.
        HttpHeaders headers = new HttpHeaders();

        headers.setContentType(MediaType.APPLICATION_PDF);

        headers.setContentDispositionFormData(
                "inline",
                "InformeCartas.pdf"
        );

        return ResponseEntity.ok()
                .headers(headers)
                .body(pdf);
    }
}
