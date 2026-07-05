package com.afrivox.api.dto;

import com.afrivox.api.model.Collaborateur;

/**
 * Représentation d'un collaborateur pour l'administration,
 * enrichie du nombre d'articles signés.
 */
public record CollaborateurDto(
        Long id,
        String nom,
        String role,
        String bio,
        String courriel,
        String rubrique,
        boolean actif,
        long nombreArticles
) {
    public static CollaborateurDto depuis(Collaborateur c, long nombreArticles) {
        return new CollaborateurDto(
                c.getId(), c.getNom(), c.getRole(), c.getBio(),
                c.getCourriel(), c.getRubrique(), c.isActif(), nombreArticles);
    }
}
