package com.afrivox.api.repository;

import com.afrivox.api.model.Commentaire;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CommentaireRepository extends JpaRepository<Commentaire, Long> {

    List<Commentaire> findBySlugArticleAndApprouveTrueOrderByDateCreationDesc(String slugArticle);

    List<Commentaire> findAllByOrderByDateCreationDesc();

    long countBySlugArticleAndApprouveTrue(String slugArticle);
}
