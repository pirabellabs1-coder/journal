package com.afrivox.api.controller;

import com.afrivox.api.dto.CollaborateurDto;
import com.afrivox.api.service.CollaborateurService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

/**
 * Endpoints publics (hors administration).
 */
@RestController
@RequestMapping("/api")
public class PublicController {

    private final CollaborateurService collaborateurService;

    public PublicController(CollaborateurService collaborateurService) {
        this.collaborateurService = collaborateurService;
    }

    /** Liste publique de l'équipe de rédaction (collaborateurs actifs). */
    @GetMapping("/equipe")
    public List<CollaborateurDto> equipe() {
        return collaborateurService.lister().stream()
                .filter(CollaborateurDto::actif)
                .toList();
    }
}
