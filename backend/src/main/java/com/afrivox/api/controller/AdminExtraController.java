package com.afrivox.api.controller;

import com.afrivox.api.dto.AbonneDto;
import com.afrivox.api.dto.CollaborateurDto;
import com.afrivox.api.dto.CollaborateurForm;
import com.afrivox.api.dto.CommentaireAdminDto;
import com.afrivox.api.dto.StatsDto;
import com.afrivox.api.service.CollaborateurService;
import com.afrivox.api.service.CommentaireService;
import com.afrivox.api.service.NewsletterService;
import com.afrivox.api.service.StatsService;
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
 * Endpoints d'administration pour les statistiques et les collaborateurs.
 * Protégés par le jeton admin (sous /api/admin).
 */
@RestController
@RequestMapping("/api/admin")
public class AdminExtraController {

    private final StatsService statsService;
    private final CollaborateurService collaborateurService;
    private final NewsletterService newsletterService;
    private final CommentaireService commentaireService;

    public AdminExtraController(StatsService statsService,
                               CollaborateurService collaborateurService,
                               NewsletterService newsletterService,
                               CommentaireService commentaireService) {
        this.statsService = statsService;
        this.collaborateurService = collaborateurService;
        this.newsletterService = newsletterService;
        this.commentaireService = commentaireService;
    }

    /** Données agrégées pour le tableau de bord (graphiques). */
    @GetMapping("/stats")
    public StatsDto stats() {
        return statsService.calculer();
    }

    /** Liste des collaborateurs. */
    @GetMapping("/collaborateurs")
    public List<CollaborateurDto> collaborateurs() {
        return collaborateurService.lister();
    }

    /** Crée un collaborateur. */
    @PostMapping("/collaborateurs")
    @ResponseStatus(HttpStatus.CREATED)
    public CollaborateurDto creer(@Valid @RequestBody CollaborateurForm form) {
        return collaborateurService.creer(form);
    }

    /** Met à jour un collaborateur. */
    @PutMapping("/collaborateurs/{id}")
    public CollaborateurDto modifier(@PathVariable Long id, @Valid @RequestBody CollaborateurForm form) {
        return collaborateurService.modifier(id, form);
    }

    /** Supprime un collaborateur. */
    @DeleteMapping("/collaborateurs/{id}")
    public ResponseEntity<Void> supprimer(@PathVariable Long id) {
        collaborateurService.supprimer(id);
        return ResponseEntity.noContent().build();
    }

    /** Liste des abonnés à la lettre d'information. */
    @GetMapping("/abonnes")
    public List<AbonneDto> abonnes() {
        return newsletterService.lister();
    }

    /** Supprime un abonné. */
    @DeleteMapping("/abonnes/{id}")
    public ResponseEntity<Void> supprimerAbonne(@PathVariable Long id) {
        newsletterService.supprimer(id);
        return ResponseEntity.noContent().build();
    }

    /** Tous les commentaires (modération). */
    @GetMapping("/commentaires")
    public List<CommentaireAdminDto> commentaires() {
        return commentaireService.listerAdmin();
    }

    /** Bascule l'approbation (visible/masqué) d'un commentaire. */
    @PutMapping("/commentaires/{id}/approbation")
    public ResponseEntity<Void> basculer(@PathVariable Long id) {
        commentaireService.basculerApprobation(id);
        return ResponseEntity.noContent().build();
    }

    /** Supprime un commentaire. */
    @DeleteMapping("/commentaires/{id}")
    public ResponseEntity<Void> supprimerCommentaire(@PathVariable Long id) {
        commentaireService.supprimer(id);
        return ResponseEntity.noContent().build();
    }
}
