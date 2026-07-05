package com.afrivox.api.dto;

import java.util.List;

/**
 * Données agrégées pour le tableau de bord d'administration.
 */
public record StatsDto(
        long totalArticles,
        long totalVues,
        long totalCollaborateurs,
        long totalVedettes,
        long totalAbonnes,
        long totalCommentaires,
        List<RubriqueStat> parRubrique,
        List<TopArticle> topArticles
) {
    public record RubriqueStat(RubriqueDto rubrique, long nombreArticles, long nombreVues) {
    }

    public record TopArticle(String titre, String slug, String rubrique, long nombreVues) {
    }
}
