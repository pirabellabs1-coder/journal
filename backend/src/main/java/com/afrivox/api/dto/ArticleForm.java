package com.afrivox.api.dto;

import jakarta.validation.constraints.NotBlank;

/**
 * Données envoyées par l'interface d'administration pour créer ou modifier
 * un article. Le slug est facultatif : il est généré depuis le titre s'il
 * est laissé vide.
 */
public record ArticleForm(
        String slug,
        @NotBlank(message = "Le titre est obligatoire") String titre,
        String chapo,
        @NotBlank(message = "Le contenu est obligatoire") String contenu,
        @NotBlank(message = "La rubrique est obligatoire") String rubrique,
        String auteur,
        String icone,
        String image,
        boolean vedette,
        String statut,
        String etiquettes
) {
}
