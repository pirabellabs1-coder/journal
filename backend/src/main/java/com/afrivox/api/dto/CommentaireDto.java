package com.afrivox.api.dto;

import com.afrivox.api.model.Commentaire;

import java.time.LocalDateTime;

/** Commentaire tel que renvoyé publiquement. */
public record CommentaireDto(Long id, String auteur, String contenu, LocalDateTime dateCreation) {
    public static CommentaireDto depuis(Commentaire c) {
        return new CommentaireDto(c.getId(), c.getAuteur(), c.getContenu(), c.getDateCreation());
    }
}
