package com.afrivox.api.service;

import com.afrivox.api.dto.CommentaireAdminDto;
import com.afrivox.api.dto.CommentaireDto;
import com.afrivox.api.dto.CommentaireForm;
import com.afrivox.api.model.Commentaire;
import com.afrivox.api.repository.ArticleRepository;
import com.afrivox.api.repository.CommentaireRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class CommentaireService {

    private final CommentaireRepository repository;
    private final ArticleRepository articleRepository;

    public CommentaireService(CommentaireRepository repository, ArticleRepository articleRepository) {
        this.repository = repository;
        this.articleRepository = articleRepository;
    }

    /** Commentaires approuvés d'un article (public). */
    public List<CommentaireDto> lister(String slugArticle) {
        return repository.findBySlugArticleAndApprouveTrueOrderByDateCreationDesc(slugArticle)
                .stream().map(CommentaireDto::depuis).toList();
    }

    public long compter(String slugArticle) {
        return repository.countBySlugArticleAndApprouveTrue(slugArticle);
    }

    /** Publication d'un commentaire (approuvé par défaut, modérable ensuite). */
    public CommentaireDto poster(String slugArticle, CommentaireForm form) {
        Commentaire c = new Commentaire();
        c.setSlugArticle(slugArticle);
        c.setAuteur(form.auteur().trim());
        c.setContenu(form.contenu().trim());
        c.setDateCreation(LocalDateTime.now());
        c.setApprouve(true);
        return CommentaireDto.depuis(repository.save(c));
    }

    // ----- Administration -----

    public List<CommentaireAdminDto> listerAdmin() {
        return repository.findAllByOrderByDateCreationDesc().stream()
                .map(c -> CommentaireAdminDto.depuis(
                        c,
                        articleRepository.findBySlug(c.getSlugArticle())
                                .map(a -> a.getTitre()).orElse("(article supprimé)")))
                .toList();
    }

    public void basculerApprobation(Long id) {
        Commentaire c = repository.findById(id)
                .orElseThrow(() -> new ArticleIntrouvableException("commentaire id=" + id));
        c.setApprouve(!c.isApprouve());
        repository.save(c);
    }

    public void supprimer(Long id) {
        if (!repository.existsById(id)) {
            throw new ArticleIntrouvableException("commentaire id=" + id);
        }
        repository.deleteById(id);
    }

    public long compterTotal() {
        return repository.count();
    }
}
