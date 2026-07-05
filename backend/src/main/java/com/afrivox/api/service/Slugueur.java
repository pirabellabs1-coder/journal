package com.afrivox.api.service;

import java.text.Normalizer;
import java.util.Locale;

/**
 * Génère un identifiant d'URL (slug) propre à partir d'un titre :
 * minuscules, sans accent, mots séparés par des tirets.
 */
public final class Slugueur {

    private Slugueur() {
    }

    public static String generer(String texte) {
        if (texte == null || texte.isBlank()) {
            return "article";
        }
        String sansAccent = Normalizer.normalize(texte, Normalizer.Form.NFD)
                .replaceAll("\\p{InCombiningDiacriticalMarks}+", "");
        String slug = sansAccent
                .toLowerCase(Locale.FRENCH)
                .replaceAll("[^a-z0-9\\s-]", "")
                .trim()
                .replaceAll("[\\s-]+", "-");
        return slug.isBlank() ? "article" : slug;
    }
}
