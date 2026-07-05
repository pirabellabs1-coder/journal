package com.afrivox.api.dto;

import com.afrivox.api.model.Commentaire;

import java.time.LocalDateTime;

/** Commentaire enrichi pour la modération (titre de l'article inclus). */
public record CommentaireAdminDto(
        Long id,
        String slugArticle,
        String titreArticle,
        String auteur,
        String contenu,
        LocalDateTime dateCreation,
        boolean approuve
) {
    public static CommentaireAdminDto depuis(Commentaire c, String titreArticle) {
        return new CommentaireAdminDto(
                c.getId(), c.getSlugArticle(), titreArticle, c.getAuteur(),
                c.getContenu(), c.getDateCreation(), c.isApprouve());
    }
}
