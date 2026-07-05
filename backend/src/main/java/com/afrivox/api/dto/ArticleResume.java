package com.afrivox.api.dto;

import com.afrivox.api.model.Article;

import java.time.LocalDateTime;
import java.util.Arrays;
import java.util.List;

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
        long nombreVues,
        long likes,
        List<String> etiquettes
) {
    public static List<String> parseEtiquettes(String brut) {
        if (brut == null || brut.isBlank()) {
            return List.of();
        }
        return Arrays.stream(brut.split(","))
                .map(String::trim).filter(s -> !s.isEmpty()).toList();
    }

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
                a.getNombreVues(),
                a.getLikes(),
                parseEtiquettes(a.getEtiquettes())
        );
    }
}
