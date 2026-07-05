package com.afrivox.api.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Lob;
import jakarta.persistence.Table;

import java.time.LocalDateTime;

/**
 * Un article publié sur le média.
 */
@Entity
@Table(name = "articles")
public class Article {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /** Identifiant lisible utilisé dans l'URL, ex. "zlecaf-marche-commun-africain". */
    @Column(unique = true, nullable = false)
    private String slug;

    @Column(nullable = false)
    private String titre;

    /** Chapô : résumé d'accroche affiché en tête d'article et sur les cartes. */
    @Column(length = 600)
    private String chapo;

    /** Corps de l'article, au format HTML. */
    @Lob
    @Column(nullable = false)
    private String contenu;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Rubrique rubrique;

    private String auteur;

    /** Nom d'icône Font Awesome affiché sur la vignette, ex. "fa-earth-africa". */
    private String icone;

    /** URL d'une image de couverture (facultatif). */
    private String image;

    /** Article mis en avant sur la page d'accueil (grande une). */
    private boolean vedette;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private StatutArticle statut = StatutArticle.PUBLIE;

    private LocalDateTime datePublication;

    private long nombreVues;

    private long likes;

    /** Étiquettes séparées par des virgules, ex. « Économie, Finance ». */
    private String etiquettes;

    public Article() {
    }

    // --- Accesseurs ---

    public Long getId() {
        return id;
    }

    public String getSlug() {
        return slug;
    }

    public void setSlug(String slug) {
        this.slug = slug;
    }

    public String getTitre() {
        return titre;
    }

    public void setTitre(String titre) {
        this.titre = titre;
    }

    public String getChapo() {
        return chapo;
    }

    public void setChapo(String chapo) {
        this.chapo = chapo;
    }

    public String getContenu() {
        return contenu;
    }

    public void setContenu(String contenu) {
        this.contenu = contenu;
    }

    public Rubrique getRubrique() {
        return rubrique;
    }

    public void setRubrique(Rubrique rubrique) {
        this.rubrique = rubrique;
    }

    public String getAuteur() {
        return auteur;
    }

    public void setAuteur(String auteur) {
        this.auteur = auteur;
    }

    public String getIcone() {
        return icone;
    }

    public void setIcone(String icone) {
        this.icone = icone;
    }

    public String getImage() {
        return image;
    }

    public void setImage(String image) {
        this.image = image;
    }

    public boolean isVedette() {
        return vedette;
    }

    public void setVedette(boolean vedette) {
        this.vedette = vedette;
    }

    public StatutArticle getStatut() {
        return statut;
    }

    public void setStatut(StatutArticle statut) {
        this.statut = statut;
    }

    public LocalDateTime getDatePublication() {
        return datePublication;
    }

    public void setDatePublication(LocalDateTime datePublication) {
        this.datePublication = datePublication;
    }

    public long getNombreVues() {
        return nombreVues;
    }

    public void setNombreVues(long nombreVues) {
        this.nombreVues = nombreVues;
    }

    public long getLikes() {
        return likes;
    }

    public void setLikes(long likes) {
        this.likes = likes;
    }

    public String getEtiquettes() {
        return etiquettes;
    }

    public void setEtiquettes(String etiquettes) {
        this.etiquettes = etiquettes;
    }
}
