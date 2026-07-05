package com.afrivox.api.controller;

import com.afrivox.api.dto.ArticleDetail;
import com.afrivox.api.dto.ArticleForm;
import com.afrivox.api.dto.ArticleResume;
import com.afrivox.api.service.ArticleService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

/**
 * Endpoints réservés à l'administration (création, modification, suppression
 * d'articles). Protégés par le jeton admin (voir {@code InterceptorAdmin}).
 */
@RestController
@RequestMapping("/api/admin")
public class AdminController {

    private final ArticleService service;

    public AdminController(ArticleService service) {
        this.service = service;
    }

    /** Vérifie que le jeton fourni est valide (utilisé par la page de connexion). */
    @GetMapping("/session")
    public java.util.Map<String, Boolean> verifierSession() {
        return java.util.Map.of("ok", true);
    }

    /** Liste complète des articles pour le tableau de bord. */
    @GetMapping("/articles")
    public List<ArticleResume> lister() {
        return service.listerPourAdmin();
    }

    /** Un article par son identifiant (pour préremplir le formulaire d'édition). */
    @GetMapping("/articles/{id}")
    public ArticleDetail detail(@PathVariable Long id) {
        return service.detailParId(id);
    }

    /** Crée un nouvel article. */
    @PostMapping("/articles")
    @ResponseStatus(HttpStatus.CREATED)
    public ArticleDetail creer(@Valid @RequestBody ArticleForm form) {
        return service.creer(form);
    }

    /** Met à jour un article existant. */
    @PutMapping("/articles/{id}")
    public ArticleDetail modifier(@PathVariable Long id, @Valid @RequestBody ArticleForm form) {
        return service.modifier(id, form);
    }

    /** Supprime un article. */
    @DeleteMapping("/articles/{id}")
    public ResponseEntity<Void> supprimer(@PathVariable Long id) {
        service.supprimer(id);
        return ResponseEntity.noContent().build();
    }
}
