package com.afrivox.api.dto;

import com.afrivox.api.model.Abonne;

import java.time.LocalDateTime;

public record AbonneDto(Long id, String courriel, LocalDateTime dateInscription, boolean actif) {
    public static AbonneDto depuis(Abonne a) {
        return new AbonneDto(a.getId(), a.getCourriel(), a.getDateInscription(), a.isActif());
    }
}
