package com.afrivox.api.dto;

import com.afrivox.api.model.Article;

import java.time.LocalDateTime;
import java.util.List;

/**
 * Version complète d'un article, avec le corps HTML, pour la page de lecture.
 */
public record ArticleDetail(
        Long id,
        String slug,
        String titre,
        String chapo,
        String contenu,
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
    public static ArticleDetail depuis(Article a) {
        return new ArticleDetail(
                a.getId(),
                a.getSlug(),
                a.getTitre(),
                a.getChapo(),
                a.getContenu(),
                RubriqueDto.depuis(a.getRubrique()),
                a.getAuteur(),
                a.getIcone(),
                a.getImage(),
                a.isVedette(),
                a.getStatut().name(),
                a.getDatePublication(),
                a.getNombreVues(),
                a.getLikes(),
                ArticleResume.parseEtiquettes(a.getEtiquettes())
        );
    }
}
