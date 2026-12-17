package com.example.formation.controllers;

import com.example.formation.dto.StatistiqueDTO;
import com.example.formation.services.StatistiqueServiceImpl;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.bind.annotation.*;
import java.util.Date;

@RestController
@RequestMapping("/api/statistiques")
@CrossOrigin(origins = "http://localhost:3000")
@RequiredArgsConstructor
public class StatistiqueController {

    private final StatistiqueServiceImpl statistiqueService;

    @GetMapping
    public StatistiqueDTO getStatistiques(
            @RequestParam(required = false) @DateTimeFormat(pattern = "yyyy-MM-dd") Date debut,
            @RequestParam(required = false) @DateTimeFormat(pattern = "yyyy-MM-dd") Date fin,
            @RequestParam(required = false) String service,
            @RequestParam(required = false) String niveau,
            @RequestParam(required = false) String milieu) {

        return statistiqueService.getStatistiques(debut, fin, service, niveau, milieu);
    }
}
