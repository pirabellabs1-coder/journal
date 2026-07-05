package com.afrivox.api.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

/**
 * Formulaire public d'inscription à la lettre d'information.
 */
public record InscriptionForm(
        @NotBlank(message = "L'adresse e-mail est obligatoire")
        @Email(message = "Adresse e-mail invalide")
        String courriel
) {
}
