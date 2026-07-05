package com.afrivox.api.dto;

import com.afrivox.api.model.Rubrique;

/**
 * Représentation légère d'une rubrique pour le frontend.
 */
public record RubriqueDto(String code, String libelle, String slug, String couleur) {

    public static RubriqueDto depuis(Rubrique rubrique) {
        return new RubriqueDto(
                rubrique.name(),
                rubrique.getLibelle(),
                rubrique.getSlug(),
                rubrique.getCouleur()
        );
    }
}
