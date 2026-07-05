package com.afrivox.api.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Lob;
import jakarta.persistence.Table;

import java.time.LocalDateTime;

/**
 * Un commentaire de lecteur, rattaché à un article par son slug.
 */
@Entity
@Table(name = "commentaires")
public class Commentaire {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String slugArticle;

    @Column(nullable = false)
    private String auteur;

    @Lob
    @Column(nullable = false)
    private String contenu;

    private LocalDateTime dateCreation;

    /** Visible publiquement lorsque true (modération possible depuis l'admin). */
    private boolean approuve = true;

    public Commentaire() {
    }

    public Long getId() {
        return id;
    }

    public String getSlugArticle() {
        return slugArticle;
    }

    public void setSlugArticle(String slugArticle) {
        this.slugArticle = slugArticle;
    }

    public String getAuteur() {
        return auteur;
    }

    public void setAuteur(String auteur) {
        this.auteur = auteur;
    }

    public String getContenu() {
        return contenu;
    }

    public void setContenu(String contenu) {
        this.contenu = contenu;
    }

    public LocalDateTime getDateCreation() {
        return dateCreation;
    }

    public void setDateCreation(LocalDateTime dateCreation) {
        this.dateCreation = dateCreation;
    }

    public boolean isApprouve() {
        return approuve;
    }

    public void setApprouve(boolean approuve) {
        this.approuve = approuve;
    }
}
