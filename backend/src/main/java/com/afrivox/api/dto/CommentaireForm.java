package com.afrivox.api.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record CommentaireForm(
        @NotBlank(message = "Le nom est obligatoire")
        @Size(max = 80, message = "Nom trop long")
        String auteur,

        @NotBlank(message = "Le commentaire ne peut pas être vide")
        @Size(max = 2000, message = "Commentaire trop long")
        String contenu
) {
}
