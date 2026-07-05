package com.afrivox.api.controller;

import com.afrivox.api.dto.ArticleDetail;
import com.afrivox.api.dto.ArticleResume;
import com.afrivox.api.dto.CommentaireDto;
import com.afrivox.api.dto.CommentaireForm;
import com.afrivox.api.dto.RubriqueDto;
import com.afrivox.api.model.Rubrique;
import com.afrivox.api.service.ArticleService;
import com.afrivox.api.service.CommentaireService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.Arrays;
import java.util.List;

/**
 * Points d'entrée REST du média AFRIVOX.
 * Toutes les réponses sont en JSON, sous le préfixe /api.
 */
@RestController
@RequestMapping("/api")
public class ArticleController {

    private final ArticleService service;
    private final CommentaireService commentaireService;

    public ArticleController(ArticleService service, CommentaireService commentaireService) {
        this.service = service;
        this.commentaireService = commentaireService;
    }

    /** Liste des rubriques éditoriales. */
    @GetMapping("/rubriques")
    public List<RubriqueDto> rubriques() {
        return Arrays.stream(Rubrique.values()).map(RubriqueDto::depuis).toList();
    }

    /** Tous les articles, les plus récents d'abord (paginé). */
    @GetMapping("/articles")
    public List<ArticleResume> articles(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "12") int taille) {
        return service.tousLesResumes(page, taille);
    }

    /** Contenu de la page d'accueil : articles en vedette et les plus lus. */
    @GetMapping("/accueil")
    public AccueilPayload accueil() {
        return new AccueilPayload(service.vedettes(), service.plusLus(), service.tousLesResumes(0, 12));
    }

    /** Articles d'une rubrique donnée (par slug), paginé. */
    @GetMapping("/rubriques/{slug}/articles")
    public List<ArticleResume> articlesParRubrique(
            @PathVariable String slug,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "12") int taille) {
        return service.parRubrique(slug, page, taille);
    }

    /** Un article complet par son slug (incrémente le compteur de vues). */
    @GetMapping("/articles/{slug}")
    public ArticleDetail article(@PathVariable String slug) {
        return service.parSlug(slug);
    }

    /** Recherche plein texte simple sur le titre et le chapô. */
    @GetMapping("/recherche")
    public List<ArticleResume> recherche(@RequestParam("q") String q) {
        return service.recherche(q);
    }

    /** Articles similaires (même rubrique) pour la fin de page article. */
    @GetMapping("/articles/{slug}/similaires")
    public List<ArticleResume> similaires(@PathVariable String slug) {
        return service.similairesParSlug(slug, 3);
    }

    /** Ajoute un « j'aime » à un article. */
    @PostMapping("/articles/{slug}/like")
    public java.util.Map<String, Long> aimer(@PathVariable String slug) {
        return java.util.Map.of("likes", service.aimer(slug));
    }

    /** Articles portant une étiquette. */
    @GetMapping("/etiquettes/{tag}/articles")
    public List<ArticleResume> parEtiquette(@PathVariable String tag) {
        return service.parEtiquette(tag);
    }

    /** Articles d'un auteur. */
    @GetMapping("/auteurs/{nom}/articles")
    public List<ArticleResume> parAuteur(@PathVariable String nom) {
        return service.parAuteur(nom);
    }

    /** Commentaires approuvés d'un article. */
    @GetMapping("/articles/{slug}/commentaires")
    public List<CommentaireDto> commentaires(@PathVariable String slug) {
        return commentaireService.lister(slug);
    }

    /** Publier un commentaire sur un article. */
    @PostMapping("/articles/{slug}/commentaires")
    public CommentaireDto commenter(@PathVariable String slug, @Valid @RequestBody CommentaireForm form) {
        return commentaireService.poster(slug, form);
    }

    /** Enveloppe de la réponse d'accueil. */
    public record AccueilPayload(
            List<ArticleResume> vedettes,
            List<ArticleResume> plusLus,
            List<ArticleResume> recents) {
    }
}
