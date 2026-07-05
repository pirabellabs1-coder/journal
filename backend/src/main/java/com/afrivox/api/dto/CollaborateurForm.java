package com.afrivox.api.dto;

import jakarta.validation.constraints.NotBlank;

public record CollaborateurForm(
        @NotBlank(message = "Le nom est obligatoire") String nom,
        String role,
        String bio,
        String courriel,
        String rubrique,
        boolean actif
) {
}
