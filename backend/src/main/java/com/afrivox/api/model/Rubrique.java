package com.afrivox.api.model;

/**
 * Les rubriques éditoriales du média.
 * Chaque rubrique porte son libellé affiché, son identifiant d'URL (slug)
 * et le code couleur utilisé par le frontend.
 */
public enum Rubrique {
    AFRIQUE("Afrique", "afrique", "#e8590c"),
    MONDE("Monde", "monde", "#1c7ed6"),
    ECONOMIE("Économie", "economie", "#2b8a3e"),
    SPORT("Sport", "sport", "#e03131"),
    CULTURE("Culture", "culture", "#9c36b5"),
    TECH("Tech", "tech", "#0c8599");

    private final String libelle;
    private final String slug;
    private final String couleur;

    Rubrique(String libelle, String slug, String couleur) {
        this.libelle = libelle;
        this.slug = slug;
        this.couleur = couleur;
    }

    public String getLibelle() {
        return libelle;
    }

    public String getSlug() {
        return slug;
    }

    public String getCouleur() {
        return couleur;
    }

    /**
     * Retrouve une rubrique à partir de son slug d'URL.
     */
    public static Rubrique parSlug(String slug) {
        for (Rubrique r : values()) {
            if (r.slug.equalsIgnoreCase(slug)) {
                return r;
            }
        }
        throw new IllegalArgumentException("Rubrique inconnue : " + slug);
    }
}
