package com.afrivox.api.dto;

import com.afrivox.api.model.Article;

import java.time.LocalDateTime;

/**
 * Version résumée d'un article, sans le corps, pour les listes et les cartes.
 */
public record ArticleResume(
        Long id,
        String slug,
        String titre,
        String chapo,
        RubriqueDto rubrique,
        String auteur,
        String icone,
        String image,
        boolean vedette,
        String statut,
        LocalDateTime datePublication,
        long nombreVues
) {
    public static ArticleResume depuis(Article a) {
        return new ArticleResume(
                a.getId(),
                a.getSlug(),
                a.getTitre(),
                a.getChapo(),
                RubriqueDto.depuis(a.getRubrique()),
                a.getAuteur(),
                a.getIcone(),
                a.getImage(),
                a.isVedette(),
                a.getStatut().name(),
                a.getDatePublication(),
                a.getNombreVues()
        );
    }
}
